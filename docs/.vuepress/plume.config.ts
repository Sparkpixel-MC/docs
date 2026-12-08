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
  sidebar: 'auto',
  tags: true,
})

const zhOpenSourceDoc = defineCollection({
  type: 'doc',
  dir: 'opensource',
  linkPrefix: '/opensource',
  title: '开源项目',
  sidebar: [
    { text: '项目列表', link: '/opensource/' },
    { text: 'AugmentFont-Tool', link: '/opensource/augment-font-tool/' },
  ],
  tags: true,
})

const zhAdminDoc = defineCollection({
  type: 'doc',
  dir: 'admin',
  linkPrefix: '/admin',
  title: '管理文档',
  sidebar: [
    { text: '概述', link: '/admin/' },
    { text: 'VuePress 快速开始', link: '/admin/getting-started/' },
    { text: 'Markdown 语法示例', link: '/admin/markdown/' },
    { text: 'Minecraft 合成表组件', link: '/admin/custom-component/' },
    { text: 'Minecraft 基础指南', link: '/admin/minecraft-basics/' },
    { text: '前端开发实用技巧', link: '/admin/frontend-tips/' },
  ],
})

const zhCollections = defineCollections([
  zhBlog,
  zhGuideDoc,
  zhOpenSourceDoc,
  zhAdminDoc,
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
  sidebar: 'auto',
})

const enOpenSourceDoc = defineCollection({
  type: 'doc',
  dir: 'opensource',
  linkPrefix: '/opensource',
  title: 'Open Source',
  link: '/opensource/',
  sidebar: [
    { text: 'Projects', link: '/en/opensource/' },
    { text: 'AugmentFont-Tool', link: '/en/opensource/augment-font-tool/' },
  ],
})

const enAdminDoc = defineCollection({
  type: 'doc',
  dir: 'admin',
  linkPrefix: '/admin',
  title: 'Admin Docs',
  sidebar: [
    { text: 'Overview', link: '/en/admin/' },
    { text: 'VuePress Quick Start', link: '/en/admin/getting-started/' },
    { text: 'Markdown Syntax Examples', link: '/en/admin/markdown/' },
    { text: 'Minecraft Crafting Table Component', link: '/en/admin/custom-component/' },
    { text: 'Minecraft Basics', link: '/en/admin/minecraft-basics/' },
    { text: 'Frontend Development Tips', link: '/en/admin/frontend-tips/' },
  ],
})

const enCollections = defineCollections([
  enBlog,
  enGuideDoc,
  enOpenSourceDoc,
  enAdminDoc,
])

/**
 * @see https://theme-plume.vuejs.press/config/theme/
 */
export default defineThemeConfig({
  logo: 'https://theme-plume.vuejs.press/plume.png',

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
        avatar: 'https://theme-plume.vuejs.press/plume.png',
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
        avatar: 'https://theme-plume.vuejs.press/plume.png',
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
