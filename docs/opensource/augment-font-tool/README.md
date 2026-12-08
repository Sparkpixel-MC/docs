---
title: AugmentFont-Tool 使用指南
tags:
  - opensource
  - java
  - font
writer: cdpyx
createTime: 2026/12/08 00:00:00
permalink: /opensource/augment-font-tool/
---

# AugmentFont-Tool 使用指南

**AugmentFont-Tool** 是一个小巧的命令行工具箱，用于构建与维护**位图字体图集**（bitmap font atlas）——一张 PNG 字形表，加一份 JSON 描述文件，其中每个字形都以**紧凑裁切**的方式紧密排布。

它最初为维护一个 Java 应用程序的 GUI 位图字体而开发（32px em、白色墨色、透明背景），但适用于任何采用相同图集布局的项目。

- 仓库地址：[Sparkpixel-MC/AugmentFont-Tool](https://github.com/Sparkpixel-MC/AugmentFont-Tool)
- 当前版本：1.1.0
- 许可证：MIT

:::tip
为什么需要位图字体图集？相比实时调用系统字体渲染，预先烘焙好的字形表具有**渲染速度快、跨平台显示一致、不依赖运行环境字体**的优点，特别适合游戏 GUI 与嵌入式界面。
:::

## 工作原理

### 图集格式

图集由两部分组成：一张横向排版的 PNG 字形表，以及一份记录每个字形位置的 JSON 描述文件：

```json
{
  "size": 32,
  "width": 512,
  "height": 8384,
  "characters": {
    "A": { "x": 0, "y": 0, "width": 21, "height": 23,
           "originX": 1, "originY": 19, "advance": 12 }
  }
}
```

约定如下：

- 每个字形都是**墨迹紧凑裁切**，四周留 1px 内边距；
- `originX` / `originY` 由渲染端以 `绘制位置 = 笔位置 − origin` 的方式应用，因此在 1px 内边距下 `originX = 1`，`originY` 是字形所在单元格内的基线行；
- `advance` 为字形 `TextLayout` 步进宽度四舍五入后的整数值；
- 所有字形均以**白色**栅格化——渲染时再行着色。

### 处理流程

工具提供两个核心命令：`regenerate` 全量重建整个图集，`augment` 在现有图集基础上增补缺失字形。整体流程如下：

```mermaid
flowchart TB
    IN["输入<br/>字体文件（TTF/OTF）<br/>源码目录 · 现有图集<br/>字符集文件"]

    subgraph REGEN["regenerate · 全量重建"]
        direction TB
        R1["汇总字符集<br/>ASCII + 全角标点 + 旧图集字符<br/>+ 源码扫描字符 + 字符集文件"] --> R2{"字体能否<br/>显示该字符？"}
        R2 -->|能| R3["Java2D 栅格化<br/>白色字形 · 抗锯齿"]
        R2 -->|不能| R4["从旧图集原样复制<br/>保留手工 / 特殊字形"]
        R3 --> R5["紧凑裁切 · 四周留 1px<br/>计算 advance / originX / originY"]
        R4 --> R6["按行排版 · 渲染 PNG<br/>写出 atlas.json"]
        R5 --> R6
        R6 --> CHECK["完整性校验<br/>A、空格、▯ 必须存在"]
    end

    subgraph AUG["augment · 增补缺失字形"]
        direction TB
        A1["扫描源码收集字符<br/>默认只收集非 ASCII 字符"] --> A2["与图集对比<br/>找出缺失字形"]
        A2 --> A3["选择字体<br/>--font 或自动匹配系统 CJK 字体"]
        A3 --> A4["栅格化并在图集下方追加新行<br/>原地扩展 PNG · 更新 JSON"]
    end

    IN --> R1
    CHECK -->|之后的日常迭代| A1
```

`regenerate` 的一个贴心设计：**当前字体无法显示的字符**（箭头、几何图形等符号）会从旧图集**原样复制**，因此手工绘制的字形与生僻符号在重建后依然保留。重建完成后还会进行完整性校验，确保 `A`、空格、替换字形 `▯` 等关键字形存在。

## 特性亮点

- **两种维护模式**：`regenerate` 适合字体更换或大规模调整；`augment` 适合日常迭代，只为新增字符追加字形
- **字符集来源丰富**：可打印 ASCII、全角标点（U+FF01–U+FF5E）、旧图集字符、源码扫描字符、内置 3500 常用汉字，还可通过 `--charset-file` 附加自定义字符集
- **智能字体回退**：`augment` 在未指定字体时，会按 HarmonyOS Sans SC、MiSans、Noto Sans SC、微软雅黑等常见 CJK 无衬线字体顺序自动挑选第一个能覆盖全部缺失字符的字体
- **稳定可版本化**：JSON 以固定格式美化输出，PNG 尺寸按需扩展，两者均可直接提交到 Git
- **CI 自动发布**：GitHub Actions 在每次推送时构建 fat JAR，并在 `main`/`master` 分支自动发布带 `v<版本号>` 标签的 Release

## 环境要求与安装

### 方式一：下载预构建 JAR（推荐）

前往 [Releases 页面](https://github.com/Sparkpixel-MC/AugmentFont-Tool/releases) 下载 `augmentfont-tool-<版本号>-all.jar`（自包含 fat JAR，无需额外依赖），只需本机安装 **JDK 17+**：

```bash
java -jar augmentfont-tool-1.1.0-all.jar --help
```

### 方式二：从源码构建

需要 JDK 17+（推荐 JDK 25），使用仓库自带的 Gradle Wrapper，无需单独安装 Gradle：

```bash
git clone https://github.com/Sparkpixel-MC/AugmentFont-Tool.git
cd AugmentFont-Tool
./gradlew build        # Windows 使用 gradlew.bat build
```

构建产物位于 `build/libs/augmentfont-tool-<版本号>-all.jar`。

## 快速上手

典型的维护流程分两步：首次全量重建，之后日常增补。

```bash
# 1. 首次：使用项目字体全量重建图集
java -jar augmentfont-tool-all.jar regenerate atlas.json atlas.png HarmonyOS_Sans_SC_Bold.ttf -w 1024 src/

# 2. 之后：UI 代码新增了中文文案后，增补缺失字形
java -jar augmentfont-tool-all.jar augment atlas.json atlas.png -f HarmonyOS_Sans_SC_Bold.ttf src/
```

- 第 1 步会生成覆盖所有已知字符的全新图集；
- 第 2 步只处理源码中出现而图集中缺失的字符，没有缺失时干净退出（`nothing to do`）。

:::warning
字形栅格化依赖**运行 JVM 所在平台的 Java2D 实现**，不同平台的字形形状与抗锯齿效果可能略有差异。请**固定在一台机器上重建并提交结果**，避免混用多台机器造成图集风格不一致。
:::

## 命令参考

### `regenerate` —— 全量重建

```text
augmentfont-tool regenerate [OPTIONS] ATLAS_JSON ATLAS_PNG FONT_FILE [SOURCE_DIR]...
```

从指定的 TTF/OTF 字体栅格化一张全新的字形表，覆盖范围包括：可打印 ASCII 与全角标点、旧图集已有字符、源码目录扫描到的字符、内置 3500 常用汉字（可用 `--charset-file` 覆盖、`--no-common-chars` 禁用），以及替换字形 `▯`。

| 选项 | 说明 |
| --- | --- |
| `-w, --sheet-width <px>` | 字形表宽度（默认 `1024`） |
| `-c, --charset-file <file>` | 附加字符集文件（默认使用内置常用 3500 字） |
| `--no-common-chars` | 完全跳过内置 / 附加字符集 |
| `-e, --ext <ext,...>` | 源码扫描的文件扩展名（默认 `java`） |

### `augment` —— 增补缺失字形

```text
augmentfont-tool augment [OPTIONS] ATLAS_JSON ATLAS_PNG [SOURCE_DIR]...
```

扫描源码目录收集字符，挑选图集中**缺失**的字形，用匹配的 CJK 无衬线字体栅格化，并在现有字形表下方以新行追加。PNG 原地扩展，JSON 重写。没有缺失字符时干净退出。

| 选项 | 说明 |
| --- | --- |
| `-f, --font <file>` | 图集字体的 TTF/OTF 文件（推荐指定）。省略时自动探测匹配的系统 CJK 无衬线字体 |
| `-e, --ext <ext,...>` | 源码扫描的文件扩展名（默认 `java`） |
| `--all-chars` | 收集全部字符，而不只收集非 ASCII 字符 |

### `list-fonts` —— 列出可用字体

```text
augmentfont-tool list-fonts [--all]
```

列出本机已安装、适合 CJK 栅格化的字体家族（`--all` 列出全部字体家族）。可用于确认 `augment` 的自动字体探测会选中哪个字体。

## 最佳实践

1. **固定构建机器**：字形渲染依赖 JVM 平台实现，始终在同一台机器上执行 `regenerate` / `augment`，并将结果提交到版本库。
2. **显式指定字体**：给 `augment` 加上 `-f` 参数指向图集字体文件，保证新字形与整表风格一致（系统字体回退可能导致笔画粗细差异）。
3. **扫描正确的文件类型**：如果 UI 文案不在 `.java` 文件里，用 `-e` 指定实际扩展名（如 `-e json,properties`）。
4. **私有字符集走文件**：游戏内昵称、自定义文案等出现的生僻字，整理成文本文件后通过 `--charset-file` 提供，一行一个字符或连续书写均可。
5. **让 CI 替你发布**：推送到 `main` 分支后，Actions 会自动构建并发布 Release，直接下载最新 fat JAR 即可。

## 常见问题

**Q：重建后部分符号字形变了？**
这些字形由当前字体重新栅格化。若它们是手工绘制或旧字体特有的字形，请确认新字体能否显示——不能显示的字符会自动从旧图集复制，能显示的则以新字体为准。

**Q：`augment` 提示选择的字体无法覆盖全部缺失字符？**
工具会输出 `WARNING: chosen font cannot cover all missing chars; partial coverage`。请用 `list-fonts` 检查本机可用字体，并通过 `-f` 显式指定一个覆盖范围更全的字体（如 HarmonyOS Sans SC / Noto Sans SC），或安装相应字体后重试。

**Q：扫描目录时出现 `WARN: skipping ...`？**
源码扫描仅读取 UTF-8 文本文件，非 UTF-8 文件会被跳过并警告，不影响其余文件的扫描。

**Q：如何查看工具版本？**
运行 `java -jar augmentfont-tool-<版本号>-all.jar --version`；CI 构建的 JAR 会自动注入 `build.gradle` 中的版本号。

## 参与贡献

欢迎提交 [Issue](https://github.com/Sparkpixel-MC/AugmentFont-Tool/issues) 反馈问题（请附上图集文件、命令行、字体与复现步骤），或通过 Pull Request 参与开发。

- 仓库地址：<https://github.com/Sparkpixel-MC/AugmentFont-Tool>
- 问题反馈：<https://github.com/Sparkpixel-MC/AugmentFont-Tool/issues>
- 版本下载：<https://github.com/Sparkpixel-MC/AugmentFont-Tool/releases>
