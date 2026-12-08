---
title: 管理文档
tags:
  - admin
createTime: 2026/01/01 10:00:00
permalink: /admin/
---

# 管理文档

本部分收录面向文档维护者与服务器管理员的资料，分为两组：

| 分组 | 页面 | 内容简介 |
| --- | --- | --- |
| 站点维护 | [VuePress 快速开始](/admin/getting-started/) | 本 Wiki 使用的静态站点生成器入门 |
| 站点维护 | [Markdown 语法示例](/admin/markdown/) | 本站支持的 Markdown 扩展语法速查 |
| 站点维护 | [Minecraft 合成表组件](/admin/custom-component/) | 在文档中嵌入合成配方的组件 |
| 站点维护 | [前端开发实用技巧](/admin/frontend-tips/) | 维护站点时用得到的前端技巧 |
| 游戏资料 | [Minecraft 基础指南](/admin/minecraft-basics/) | 新玩家入门 |

## 参与贡献

欢迎通过 Pull Request 为 Wiki 补充或修正内容：

1. 在 `docs/docs/`（中文）或 `docs/docs/en/`（英文）下新建或修改 Markdown 文件；
2. 为页面填写 `title` 与 `permalink`，并保持中英文页面的链接结构一致（英文页面的链接以 `/en/` 开头）；
3. 如果新增了页面，在 `docs/.vuepress/plume.config.ts` 对应分组的 `sidebar` 中登记，页面才会出现在左侧边栏里；
4. 推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 docs.sparkpixel.top。
