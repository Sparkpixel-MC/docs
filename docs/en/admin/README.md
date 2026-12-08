---
title: Admin Docs
tags:
  - admin
createTime: 2026/01/01 10:00:00
permalink: /en/admin/
---

# Admin Docs

This section collects material for documentation maintainers and server administrators: how this wiki is built and maintained, a Markdown syntax reference, and Minecraft-related content.

## Contents

- [VuePress Quick Start](./getting-started.md) — building and running this wiki locally
- [Markdown Syntax Examples](./markdown.md) — quick reference for the Markdown extensions supported by this site
- [Minecraft Crafting Table Component](./custom-component.md) — embedding crafting recipes in docs
- [Minecraft Basics](./minecraft-basics.md) — a primer for new players
- [Frontend Development Tips](./frontend-tips.md) — handy frontend notes for site maintenance

## Contributing

Pull requests to improve the wiki are always welcome:

1. Create or edit Markdown files under `docs/docs/` (Chinese) or `docs/docs/en/` (English);
2. Give every page a `title` and a `permalink`, keeping the Chinese and English link structures identical (English pages get the `/en/` prefix);
3. Once pushed, GitHub Actions builds and deploys the site to docs.sparkpixel.top automatically.
