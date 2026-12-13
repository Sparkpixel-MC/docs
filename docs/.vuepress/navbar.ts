/**
 * @see https://theme-plume.vuejs.press/config/navigation/ 查看文档了解配置详情
 *
 * Navbar 配置文件，它在 `.vuepress/plume.config.ts` 中被导入。
 */

import { defineNavbarConfig } from 'vuepress-theme-plume'

export const zhNavbar = defineNavbarConfig([
  { text: '首页', link: '/' },
  {
    text: '指南',
    items: [
      { text: 'Towny 插件使用指南', link: '/guide/preview/Towny/Guide-Detailed/' },
      { text: 'MCMMO 游玩说明', link: '/guide/preview/mcmmo/' },
    ],
  },
  {
    text: '开源项目',
    items: [
      { text: '项目列表', link: '/opensource/' },
      { text: 'AugmentFont-Tool', link: '/opensource/augment-font-tool/' },
      { text: 'MCSM-Auto-Deployer', link: '/opensource/mcsm-auto-deployer/' },
    ],
  },
])

export const enNavbar = defineNavbarConfig([
  { text: 'Home', link: '/en/' },
  {
    text: 'Guide',
    items: [
      { text: 'Towny Plugin User Guide', link: '/en/guide/preview/Towny/Guide-Detailed/' },
      { text: 'MCMMO Gameplay Guide', link: '/en/guide/preview/mcmmo/' },
    ],
  },
  {
    text: 'Open Source',
    items: [
      { text: 'Projects', link: '/en/opensource/' },
      { text: 'AugmentFont-Tool', link: '/en/opensource/augment-font-tool/' },
      { text: 'MCSM-Auto-Deployer', link: '/en/opensource/mcsm-auto-deployer/' },
    ],
  },
])

