---
title: VuePress Quick Start
tags:
  - vuepress
  - tutorial
createTime: 2026/01/01 10:00:00
permalink: /en/admin/getting-started/
---

# VuePress Quick Start

VuePress is a Markdown-centered static site generator. You can use it to build documentation, blogs, personal websites, and more.

## Features

- 📝 **Markdown first**: write content in Markdown
- 🎨 **Vue powered**: use Vue components inside Markdown
- 🚀 **High performance**: generates static HTML with SPA support
- 💅 **Customizable**: a rich ecosystem of themes and plugins

## Quick Install

```bash
# using npm
npm init vuepress@latest my-blog

# using pnpm
pnpm init vuepress@latest my-blog

# using yarn
yarn init vuepress@latest my-blog
```

## Project Structure

```
my-blog/
├── .vuepress/       # configuration directory
│   └── config.ts    # configuration file
├── docs/            # documentation directory
│   ├── README.md    # home page
│   └── guide/       # guide documents
└── package.json
```

## Writing Content

Create Markdown files in the `docs` directory and VuePress converts them into web pages automatically.

```markdown
# My Article

This is the content of an article.

## Subheading

More content...
```

## Starting the Dev Server

```bash
npm run dev
```

Visit `http://localhost:8080` to see the result.

## Building for Production

```bash
npm run build
```

The built files land in the `docs/.vuepress/dist` directory.

## Next Steps

- Read the [official VuePress documentation](https://vuepress.vuejs.org/)
- Try the [vuepress-theme-plume](https://theme-plume.vuejs.press/) theme
- Explore more plugins and components
