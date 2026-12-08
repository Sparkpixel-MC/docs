---
title: Admin Docs
tags:
  - admin
createTime: 2026/01/01 10:00:00
permalink: /en/admin/
---

# Admin Docs

This section is for documentation maintainers and server administrators. It has two groups:

| Group | Page | What it covers |
| --- | --- | --- |
| Site Maintenance | [VuePress Quick Start](/en/admin/getting-started/) | An introduction to the static site generator behind this wiki |
| Site Maintenance | [Markdown Syntax Examples](/en/admin/markdown/) | A reference for the Markdown extensions supported by this site |
| Site Maintenance | [Minecraft Crafting Table Component](/en/admin/custom-component/) | The component for embedding crafting recipes in docs |
| Site Maintenance | [Frontend Development Tips](/en/admin/frontend-tips/) | Frontend techniques that come in handy when maintaining the site |
| Game Reference | [Minecraft Basics](/en/admin/minecraft-basics/) | A primer for new players |

## Contributing

Pull requests to improve the wiki are always welcome:

1. Create or edit Markdown files under `docs/docs/` (Chinese) or `docs/docs/en/` (English).
2. Give every page a `title` and a `permalink`, and keep the link structure of the Chinese and English pages identical (English links start with `/en/`).
3. If you add a page, register it in the matching group's `sidebar` in `docs/.vuepress/plume.config.ts`; otherwise it will not appear in the left sidebar.
4. Once pushed to `main`, GitHub Actions builds the site and deploys it to docs.sparkpixel.top.
