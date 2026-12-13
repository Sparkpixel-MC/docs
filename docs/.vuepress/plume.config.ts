/**
 * 查看以下文档了解主题配置
 * - @see https://theme-plume.vuejs.press/config/intro/ 配置说明
 * - @see https://theme-plume.vuejs.press/config/theme/ 主题配置项
 *
 * 请注意，对此文件的修改不会重启 vuepress 服务，而是通过热更新的方式生效
 * 但同时部分配置项不支持热更新，请查看文档说明
 * 对于不支持热更新的配置项，请在 `.vuepress/config.ts` 文件中配置
 *
 * 特别的，请不要在两个配置文件中重复配置相同的项，当前文件的配置项会覆盖 `.vuepress/config.ts` 文件中的配置
 */

import { defineThemeConfig } from 'vuepress-theme-plume'
import { defineCollection, defineCollections } from 'vuepress-theme-plume'
import { enNavbar, zhNavbar } from './navbar'

// Define collections inline
const zhBlog = defineCollection({
  type: 'post',
  dir: 'blog',
  title: 'Blog',
  link: '/blog/',
  postList: true,
  tags: true,
  archives: true,
  categories: true,
  pagination: 15,
})

const zhGuideDoc = defineCollection({
  type: 'doc',
  dir: 'guide',
  linkPrefix: '/guide',
  title: '指南',
  // 侧边栏统一为：概述 + 可折叠分组 + 页面
  sidebar: [
    { text: '前言', link: '/guide/' },
    {
      text: '服务器玩法',
      collapsed: false,
      items: [
        { text: 'Towny 插件使用指南', link: '/guide/preview/Towny/Guide-Detailed/' },
        { text: 'MCMMO 游玩说明', link: '/guide/preview/mcmmo/' },
      ],
    },
    {
      text: '其他',
      collapsed: true,
      items: [{ text: '干锅烤金鱼', link: '/guide/dry-goldfish/' }],
    },
  ],
  tags: true,
})

const zhOpenSourceDoc = defineCollection({
  type: 'doc',
  dir: 'opensource',
  linkPrefix: '/opensource',
  title: '开源项目',
  sidebar: [
    { text: '概述', link: '/opensource/' },
    {
      text: 'AugmentFont-Tool',
      collapsed: false,
      items: [{ text: '介绍与使用指南', link: '/opensource/augment-font-tool/' }],
    },
    {
      text: 'MCSM-Auto-Deployer',
      collapsed: false,
      items: [{ text: '介绍与使用指南', link: '/opensource/mcsm-auto-deployer/' }],
    },
  ],
  tags: true,
})

/**
 * “管理文档”板块已整体下线（页面不参与构建，部署站点不显示）。
 * 文件保留在 docs/admin/ 与 docs/en/admin/ 目录中；
 * 同时 config.ts 的 pagePatterns 排除了这两个目录。
 * 如需恢复上线：取消下方注释，并在 navbar.ts 中重新加入导航入口。
 *
 * const zhAdminDoc = defineCollection({
 *   type: 'doc',
 *   dir: 'admin',
 *   linkPrefix: '/admin',
 *   title: '管理文档',
 *   sidebar: [
 *     { text: '概述', link: '/admin/' },
 *     {
 *       text: '站点维护',
 *       collapsed: false,
 *       items: [
 *         { text: 'VuePress 快速开始', link: '/admin/getting-started/' },
 *         { text: 'Markdown 语法示例', link: '/admin/markdown/' },
 *         { text: 'Minecraft 合成表组件', link: '/admin/custom-component/' },
 *         { text: '前端开发实用技巧', link: '/admin/frontend-tips/' },
 *       ],
 *     },
 *     {
 *       text: '游戏资料',
 *       collapsed: false,
 *       items: [{ text: 'Minecraft 基础指南', link: '/admin/minecraft-basics/' }],
 *     },
 *   ],
 * })
 */

const zhCollections = defineCollections([
  zhBlog,
  zhGuideDoc,
  zhOpenSourceDoc,
  // zhAdminDoc 已下线，见上方注释
])

const enBlog = defineCollection({
  type: 'post',
  dir: 'blog',
  title: 'Blog',
  link: '/blog/',
  postList: true,
  tags: true,
  archives: true,
  categories: true,
  pagination: 15,
})

const enGuideDoc = defineCollection({
  type: 'doc',
  dir: 'guide',
  linkPrefix: '/guide',
  title: 'Guide',
  link: '/guide/',
  // One convention for every section: overview + collapsible groups + pages
  sidebar: [
    { text: 'Introduction', link: '/en/guide/' },
    {
      text: 'Gameplay',
      collapsed: false,
      items: [
        { text: 'Towny Plugin User Guide', link: '/en/guide/preview/Towny/Guide-Detailed/' },
        { text: 'MCMMO Gameplay Guide', link: '/en/guide/preview/mcmmo/' },
      ],
    },
    {
      text: 'Other',
      collapsed: true,
      items: [{ text: 'Dry Pot Roasted Goldfish', link: '/en/guide/dry-goldfish/' }],
    },
  ],
})

const enOpenSourceDoc = defineCollection({
  type: 'doc',
  dir: 'opensource',
  linkPrefix: '/opensource',
  title: 'Open Source',
  link: '/opensource/',
  sidebar: [
    { text: 'Overview', link: '/en/opensource/' },
    {
      text: 'AugmentFont-Tool',
      collapsed: false,
      items: [{ text: 'Introduction & User Guide', link: '/en/opensource/augment-font-tool/' }],
    },
    {
      text: 'MCSM-Auto-Deployer',
      collapsed: false,
      items: [{ text: 'Introduction & User Guide', link: '/en/opensource/mcsm-auto-deployer/' }],
    },
  ],
})

/**
 * “Admin Docs”板块已整体下线，见 zhAdminDoc 处的注释。
 *
 * const enAdminDoc = defineCollection({
 *   type: 'doc',
 *   dir: 'admin',
 *   linkPrefix: '/admin',
 *   title: 'Admin Docs',
 *   sidebar: [
 *     { text: 'Overview', link: '/en/admin/' },
 *     {
 *       text: 'Site Maintenance',
 *       collapsed: false,
 *       items: [
 *         { text: 'VuePress Quick Start', link: '/en/admin/getting-started/' },
 *         { text: 'Markdown Syntax Examples', link: '/en/admin/markdown/' },
 *         { text: 'Minecraft Crafting Table Component', link: '/en/admin/custom-component/' },
 *         { text: 'Frontend Development Tips', link: '/en/admin/frontend-tips/' },
 *       ],
 *     },
 *     {
 *       text: 'Game Reference',
 *       collapsed: false,
 *       items: [{ text: 'Minecraft Basics', link: '/en/admin/minecraft-basics/' }],
 *     },
 *   ],
 * })
 */

const enCollections = defineCollections([
  enBlog,
  enGuideDoc,
  enOpenSourceDoc,
  // enAdminDoc 已下线，见上方注释
])

/**
 * @see https://theme-plume.vuejs.press/config/theme/
 */
export default defineThemeConfig({
  logo: '/logo.svg',

  appearance: true,  // 配置 深色模式

  social: [
    { icon: 'github', link: 'https://github.com/Sparkpixel-MC/docs/' },
  ],
  // navbarSocialInclude: ['github'], // 允许显示在导航栏的 social 社交链接
  // aside: true, // 页内侧边栏， 默认显示在右侧
  outline: [2, 3], // 页内大纲， 默认显示 h2, h3

  /**
   * 文章版权信息
   * @see https://theme-plume.vuejs.press/guide/features/copyright/
   */
  // copyright: true,

  // prevPage: true,   // 是否启用上一页链接
  // nextPage: true,   // 是否启用下一页链接
  // createTime: true, // 是否显示文章创建时间

  /* 站点页脚 */
  // footer: {
  //   message: 'Power by <a target="_blank" href="https://v2.vuepress.vuejs.org/">VuePress</a> & <a target="_blank" href="https://theme-plume.vuejs.press">vuepress-theme-plume</a>',
  //   copyright: '',
  // },

  /* 过渡动画 @see https://theme-plume.vuejs.press/config/theme/#transition */
  // transition: {
  //   page: true,        // 启用 页面间跳转过渡动画
  //   postList: true,    // 启用 博客文章列表过渡动画
  //   appearance: 'fade',  // 启用 深色模式切换过渡动画, 或配置过渡动画类型
  // },

  locales: {
    '/': {
      /**
       * @see https://theme-plume.vuejs.press/config/theme/#profile
       */
      profile: {
        avatar: '/logo.svg',
        name: 'Sparkpixel Server Wiki',
        description: 'Sparkpixel Server Helpful Docs',
        // circle: true,
        // location: '',
        // organization: '',
      },

      navbar: zhNavbar,
      collections: zhCollections,

      /**
       * 公告板
       * @see https://theme-plume.vuejs.press/guide/features/bulletin/
       */
       // bulletin: {
       //   layout: 'top-right',
       //   contentType: 'markdown',
       //   title: '',
       //   content: '',
       // },
    },
    '/en/': {
      /**
       * @see https://theme-plume.vuejs.press/config/theme/#profile
       */
      profile: {
        avatar: '/logo.svg',
        name: 'Sparkpixel Server Wiki',
        description: 'Sparkpixel Server Helpful Docs',
        // circle: true,
        // location: '',
        // organization: '',
      },

      navbar: enNavbar,
      collections: enCollections,

      /**
       * 公告板
       * @see https://theme-plume.vuejs.press/guide/features/bulletin/
       */
       // bulletin: {
       //   layout: 'top-right',
       //   contentType: 'markdown',
       //   title: '',
       //   content: '',
       // },
    },
  },
})
