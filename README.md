# sparkpixel-server-wiki

Documentation site of the Sparkpixel Minecraft server, built with [VuePress](https://vuepress.vuejs.org/) and [vuepress-theme-plume](https://github.com/pengzhanbo/vuepress-theme-plume). Deployed to **https://docs.sparkpixel.top**.

中文说明见 [README.zh-CN.md](./README.zh-CN.md)。

## Install

```sh
pnpm i
```

## Usage

```sh
# start the dev server
pnpm docs:dev
# build for production
pnpm docs:build
# preview the production build locally
pnpm docs:preview
# update vuepress and the theme
pnpm vp-update
```

## Contributing

- Content lives in `docs/docs/` (Chinese) and `docs/docs/en/` (English). Every Chinese page should have a matching English page with the same permalink prefixed by `/en/`.
- Each page needs frontmatter with a `title` and a `permalink` (e.g. `permalink: /guide/preview/mcmmo/`, English: `permalink: /en/guide/preview/mcmmo/`).
- Navigation is configured in `docs/docs/.vuepress/navbar.ts`, document collections in `docs/docs/.vuepress/plume.config.ts`.

## Links

- [VuePress](https://vuepress.vuejs.org/)
- [vuepress-theme-plume](https://theme-plume.vuejs.press/)
