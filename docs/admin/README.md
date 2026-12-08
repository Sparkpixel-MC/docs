---
title: 管理文档
tags:
  - admin
createTime: 2026/01/01 10:00:00
permalink: /admin/
---

# 管理文档

本目录收录面向文档维护者与服务器管理员的资料，包括 Wiki 的建站与维护教程、Markdown 语法参考，以及服务器相关的游戏内容整理。

## 目录

- [VuePress 快速开始](./getting-started.md) —— 搭建与本地运行本 Wiki
- [Markdown 语法示例](./markdown.md) —— 本站支持的 Markdown 扩展语法速查
- [Minecraft 合成表组件](./custom-component.md) —— 在文档中嵌入合成表配方
- [Minecraft 基础指南](./minecraft-basics.md) —— 新玩家入门
- [前端开发实用技巧](./frontend-tips.md) —— 维护站点时的前端小抄

## 参与贡献

欢迎通过 Pull Request 为 Wiki 补充或修正内容：

1. 在 `docs/docs/`（中文）或 `docs/docs/en/`（英文）下新建或修改 Markdown 文件；
2. 为页面补充 `title` 与 `permalink`，中英文页面保持相同的链接结构（英文页面加 `/en/` 前缀）；
3. 提交后由 GitHub Actions 自动构建并部署到 docs.sparkpixel.top。
