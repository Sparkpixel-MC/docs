---
title: MCSM-Auto-Deployer 使用指南
tags:
  - opensource
  - rust
  - minecraft
  - deployment
createTime: 2026/12/13 00:00:00
permalink: /opensource/mcsm-auto-deployer/
---

# MCSM-Auto-Deployer 使用指南

**MCSM-Auto-Deployer** 是一个面向 Minecraft 生态的**自动部署工具**：它定时检查 GitHub Releases、Modrinth、CurseForge 与 SpigotMC 上的更新，下载并校验文件，然后通过 **MCSManager 的两步上传协议**把文件直接送到实例目录，按需重启实例。

它把「看到核心、插件、模组出了新版本 → 手动下载 → 打开面板上传 → 重启」这一串重复操作，变成了一条可以随时查看进度的**更新通道**。

- 仓库地址：[Sparkpixel-MC/MCSM-Auto-Deployer](https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer)
- 当前版本：1.2.0
- 许可证：MIT

:::tip
为什么选择自动部署？手动更新不仅繁琐，还容易漏掉安全修复、传错文件或忘记重启。自动部署可以**固定检查节奏、校验文件完整性、把重启集中到指定时间**，特别适合同时维护多个实例的社区服务器。
:::

## 界面一览

控制台是一个嵌入在二进制里的单页应用，浅色与深色外观自动跟随系统。上方是部署总览，中间是每个任务的更新通道卡片，底部是可折叠的实时日志。

![控制台主界面（浅色）](/images/mcsm-auto-deployer/overview-light.png)

![控制台主界面（深色）](/images/mcsm-auto-deployer/overview-dark.png)

- **部署总览**：可更新通道数、正在执行的任务数、GitHub 剩余额度与下次自动检查的倒计时。
- **更新通道**：每张卡片对应一个任务，展示来源、目标实例、当前版本 → 最新版本、部署进度与可执行的操作。
- **实时日志**：通过 SSE 推送，刷新页面或关闭浏览器都不会中断正在进行的部署。

## 工作原理

### 更新通道

每个任务是一条独立的**更新通道**。调度器按 `poll_interval_secs` 轮询来源，发现新版本后依次完成下载、校验、清理、上传与重启：

```mermaid
flowchart TB
    SRC["来源<br/>GitHub Releases · Modrinth<br/>CurseForge · SpigotMC"] --> POLL["定时轮询 / 立即检查<br/>比较最新版本与已部署版本"]
    POLL -->|有新版本| DL["下载资产<br/>流式读取 · 边下边算 SHA-256"]
    POLL -->|已是最新| WAIT["等待下一轮检查"]
    DL --> VF{"SHA-256 校验通过？"}
    VF -->|否| ERR["标记异常 · 记录错误原因"]
    VF -->|是| CL["（可选）清理目录中的旧版文件"]
    CL --> PASS["向面板申请一次性上传凭证"]
    PASS --> UP["文件字节直传 Daemon<br/>不经过面板"]
    UP --> MV["文件目标：重命名为最终文件名"]
    MV --> RS["重启实例<br/>或登记统一重启"]
    RS --> OK["记录已部署版本"]
```

### MCSM 两步上传

MCSManager 的文件上传分为两步：面板只负责签发一个**一次性凭证**，真正的文件字节由程序直接传给节点上的 Daemon。面板 API Key 只会发给面板，不会随文件一起发往 Daemon。

```mermaid
sequenceDiagram
    participant D as MCSM-Auto-Deployer
    participant P as MCSM 面板
    participant N as MCSM Daemon
    D->>P: POST /api/files/upload（目标目录、节点、实例）
    P-->>D: 一次性凭证 password 与 Daemon 地址
    D->>N: POST /upload/{password}（multipart 文件字节）
    N-->>D: 上传结果
    D->>P: PUT /api/files/move（文件目标重命名）
    D->>P: 重启实例，或登记统一重启计划
```

### 目标路径的两种语义

| `mcsm_target_path` | 含义 | 最终结果 |
| --- | --- | --- |
| `/server.jar` | 文件目标 | 上传资产后重命名为 `/server.jar` |
| `/plugins/`、`/mods/` | 目录目标 | 保留资产原文件名，放入对应目录 |

## 特性亮点

- **多来源**：GitHub Releases、Modrinth、CurseForge、SpigotMC（通过 Spiget 社区 API），每个任务可以单独选择来源平台。
- **完整性校验**：流式下载的同时计算 SHA-256；GitHub Release 提供 `digest` 时会交叉比对。
- **节省额度**：GitHub 支持 ETag 条件请求，版本没有变化时不会消耗 Rate Limit。
- **上传更稳**：遇到面板「此操作冷却中」会自动等待重试；遇到 Daemon 408/429/5xx 会重新申请凭证并重传。
- **大文件走 URL**：文件达到 `url_download_threshold_mb` 后，改由 Daemon 从来源公开 URL 直接下载，失败时自动回退为直传。
- **上传前清理旧版**：可按服务器上的**远程文件名**正则删除旧文件，即使旧文件被手动重命名过也能匹配。
- **批量部署与统一重启**：一次更新多个任务，全部完成后在指定时间对每个实例只重启一次。
- **过程可视化**：每个任务都可以打开「部署过程」，查看每个步骤的状态、耗时与重试次数。
- **单点登录**：支持 OAuth 2.0 / OIDC，没有本地账号体系；访问名单由 `authuser.json` 控制。
- **单一二进制**：前端资源全部嵌入可执行文件，不依赖 Node.js、数据库或第三方 CDN。

## 环境要求与安装

需要一台能同时访问 **MCSManager 面板端口**（默认 `23333`）与 **Daemon 端口**（默认 `24444`）的机器。

### 方式一：下载预构建二进制（推荐）

前往 [Releases 页面](https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer/releases) 下载 `mcsm-auto-deployer-linux-x86_64` 与 `SHA256SUMS`。这是不依赖 glibc 的静态二进制，可直接在任意 Linux x86_64 上运行：

```bash
sha256sum -c SHA256SUMS
chmod +x mcsm-auto-deployer-linux-x86_64
```

### 方式二：从源码构建

需要 Rust 1.80 及以上：

```bash
git clone https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer.git
cd MCSM-Auto-Deployer
cargo build --release
```

:::warning
在 Windows 上直接 `cargo build` 时，依赖 `ring` 的 C 代码需要由 MSVC 的 `cl.exe` 编译。如果遇到 `c1.dll ... D8050` 错误，请改用仓库自带的 `scripts\run-windows.cmd`，它会通过 Zig 与 GNU 目标绕开 MSVC。
:::

## 快速上手

### 1. 准备 MCSManager

1. 在面板的用户设置中生成 **API Key**。
2. 记下节点 UUID（Daemon ID）与实例 UUID。
3. 确认运行本程序的机器能访问面板端口与 Daemon 端口。

### 2. 编写配置

复制示例配置并填写面板地址、API Key，以及每个任务的节点与实例：

```bash
cp config.toml config.local.toml
chmod 600 config.local.toml
```

```toml
[server]
bind = "127.0.0.1:8080"          # 监听地址
poll_interval_secs = 600         # 轮询间隔，最小 30 秒

[mcsm]
base_url = "http://127.0.0.1:23333"
api_key = "YOUR_MCSM_API_KEY"

[[tasks]]
name = "Lophine 服务端核心"
source_type = "github"
source = "LophineLabs/Lophine"
asset_regex = '^lophine-.*\.jar$'
mcsm_daemon_id = "YOUR_DAEMON_UUID"
mcsm_instance_uuid = "YOUR_INSTANCE_UUID"
mcsm_target_path = "/server.jar"
restart = true
```

### 3. 启动

```bash
./mcsm-auto-deployer-linux-x86_64 --config config.local.toml
```

浏览器访问 `http://127.0.0.1:8080`。首次启动 4 秒后会执行一次全局检查，之后按设定的间隔轮询。

### 4. 在网页上管理任务

点击「更新通道」右侧的**新建任务**，即可在网页上添加或修改任务，无需手动编辑 TOML：

![新建任务](/images/mcsm-auto-deployer/task-dialog.png)

- **来源平台**：GitHub / Modrinth / CurseForge / SpigotMC，来源标识的格式会随平台切换提示。
- **任务类型**：核心 / 插件 / 模组 / 其他；选择「自动识别」时会按目标路径推断。
- **目标路径**：以 `/` 结尾表示目录，否则视为文件路径。
- **旧版清理**：仅目录目标可用，可填写清理正则来匹配服务器上的旧文件名。

## 网页控制台

### 部署过程

每张卡片上的「过程」按钮会打开一条时间线，逐步显示检查、下载、校验、凭证、直传、重命名、重启的状态与耗时：

![部署过程](/images/mcsm-auto-deployer/process-dialog.png)

### 批量部署与统一重启

批量部署时任务**串行执行**，期间不会逐个重启实例。全部结束后，程序为每个受影响的实例登记一条重启计划，并在指定时间执行一次：

![批量部署](/images/mcsm-auto-deployer/batch-dialog.png)

同一个实例同一时间只保留一条待执行的计划，重复登记会自动合并；计划时间早于任务完成时间时会顺延。计划会被持久化，面板重启后依然有效。

### 设置

轮询间隔、MCSM 凭据、GitHub Token、CurseForge API Key 等都可以在设置面板中修改，保存后即时生效并写回 `config.toml`：

![系统设置](/images/mcsm-auto-deployer/settings-dialog.png)

:::tip
已保存的密钥**不会下发到浏览器**。密钥输入框留空表示保持原值不变。
:::

## 配置参考

| 字段 | 说明 |
| --- | --- |
| `server.poll_interval_secs` | 轮询间隔，30–86400 秒 |
| `mcsm.base_url` / `mcsm.api_key` | 面板地址与 API Key |
| `mcsm.restart_mode` | `restart`（直接重启）或 `stop_then_open`（停止 → 等待 → 启动） |
| `mcsm.api_min_interval_ms` | 面板 API 之间的最小间隔，默认 800 |
| `mcsm.api_retry_attempts` | 遇到冷却或 Daemon 5xx 时的重试次数，1–10 |
| `mcsm.url_download_threshold_mb` | 改用 Daemon URL 下载的文件大小阈值，`0` 表示关闭 |
| `mcsm.cleanup_max_files` | 单次清理最多删除的文件数 |
| `github.token` | 可选，配置后可提高 GitHub API 限额 |
| `providers.curseforge_api_key` | CurseForge 来源必填 |

每个 `[[tasks]]` 的常用字段：

| 字段 | 说明 |
| --- | --- |
| `source_type` / `source` | 来源平台与标识：`owner/repo`、Modrinth 项目 slug、CurseForge 数字项目 ID 或 Spigot 资源 ID |
| `asset_regex` | 匹配**资产文件名**的正则；GitHub 必填，Modrinth / CurseForge 可选，Spigot 忽略 |
| `game_versions` / `loaders` | Modrinth / CurseForge 的版本与加载器筛选，留空表示不筛选 |
| `mcsm_target_path` | 实例内的目标路径，目录或文件 |
| `restart` | 部署后是否重启实例 |
| `cleanup_old` / `cleanup_regex` | 上传前清理目录中的旧版文件及其匹配规则 |

## HTTP API

所有 `/api/*` 路由都需要有效的登录会话；写请求还必须携带 CSRF Token。

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/health` | 健康检查 |
| GET | `/api/status` | 系统信息与所有任务的运行时状态 |
| GET / POST | `/api/config` | 读取配置 / 热更新配置并写回 TOML |
| POST | `/api/check-all` | 全局检查 |
| POST | `/api/batch/update` | 批量部署，需提供 `task_ids` 与 `restart_at` |
| GET / POST / DELETE | `/api/restarts` | 查看、登记或取消统一重启计划 |
| POST | `/api/tasks/{id}/check` | 立即检查单个任务 |
| POST | `/api/tasks/{id}/update` | 立即完整部署单个任务 |
| GET | `/api/logs/stream` | SSE 日志流 |

耗时接口会立即返回「已受理」，实际进度通过状态接口或 SSE 查看，因此关闭浏览器不会取消部署。

## 单点登录与访问控制

本项目没有本地账号、密码表单或注册入口，认证全部交给外部的 OAuth 2.0 / OIDC 提供方。

1. 在 `config.toml` 的 `[sso]` 段填写 `authorize_url`、`token_url`、`userinfo_url`、`client_id`、`client_secret` 与 `redirect_uri`，并把 `enabled` 设为 `true`。
2. 在与配置文件**同一目录**下创建 `authuser.json`，列出允许访问的用户标识：

```json
{
  "users": [
    "user-sub-1",
    { "sub": "user-sub-2", "name": "Viewer", "role": "viewer" }
  ]
}
```

- `sub` 必须与 UserInfo 返回的值完全一致，区分大小写。
- `role` 为 `viewer` 的用户只读，不能修改配置、部署或重启；其余默认可写。
- 文件缺失、JSON 无效或没有有效 `sub` 时，所有用户都会被拒绝，不会降级放行。
- 文件在每次请求时重新读取，修改后无需重启。

## 安全建议

- 生产环境请启用 SSO，只监听 `127.0.0.1`，并通过 Nginx / Caddy 暴露，同时用防火墙限制端口。
- 真实配置放在 `config.local.toml`（已被 `.gitignore` 忽略），并保持 `chmod 600`；`authuser.json` 同样不要提交。
- 使用**最小权限**的 MCSM API Key，只授予目标实例所需的文件与实例权限。
- 通过 Nginx 反向代理时，需要为 `/api/logs/stream` 关闭缓冲，否则实时日志会被延迟：

```nginx
location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 3600s;
}
```

## 已知边界

- 每个版本只取第一个匹配的资产，不支持一次安装多个文件。
- 清理发生在新版上传**之前**：如果随后上传失败，旧文件不会自动恢复。请先在测试实例上验证清理正则。
- 文件任务会直接覆盖目标文件，不提供回滚或备份，重要实例请配合定期备份。
- CurseForge 中作者禁用第三方分发的文件无法自动下载。
- SpigotMC 仅能保证 Spigot 托管的文件可下载，外部托管的资源会给出明确错误。
- 轮询间隔的硬下限为 30 秒。

## 常见问题

**Q：任务显示「异常」，日志里是 `此操作冷却中`？**
这是 MCSManager 面板对文件操作的限速。程序会解析剩余秒数并自动重试，重试次数可在设置面板的「冷却 / 上传重试次数」中调整。

**Q：上传时出现 `piece at ... failed on all targets`？**
这是 Daemon 返回的 502。程序会按指数退避重新申请上传凭证并重传；如果持续失败，请检查本机到 Daemon 端口（默认 `24444`）的连通性。

**Q：实时日志不滚动？**
如果使用了反向代理，请确认已为日志流关闭缓冲，并把读取超时调大，参见上面的 Nginx 配置。

**Q：修改了配置需要重启吗？**
通过网页设置面板或 `POST /api/config` 修改的配置会即时生效。只有 `server.bind`（监听地址）与 `[sso]` 段需要重启进程。

**Q：GitHub 额度不够用？**
在设置面板填写 GitHub Token，并把轮询间隔调大一些。程序已使用 ETag 条件请求，版本未变化时不会重复解析 Release。

## 参与贡献

欢迎提交 [Issue](https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer/issues) 反馈问题（请附上任务配置、相关日志与复现步骤），或通过 Pull Request 参与开发。

- 仓库地址：<https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer>
- 问题反馈：<https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer/issues>
- 版本下载：<https://github.com/Sparkpixel-MC/MCSM-Auto-Deployer/releases>
