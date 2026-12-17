import { defineConfig } from 'vitepress'
import missingImagePlugin from './theme/missing-image-plugin'

const base = process.env.BASE || '/'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base,
  title: "前端黑板报",
  description: "前端开发工程师的技术博客，涵盖 JavaScript、Vue、React、CSS、工程化、理财投资等",
  lang: 'zh-CN',
  lastUpdated: true,
  srcExclude: ['**/_drafts/**'],
  vite: {
    plugins: [missingImagePlugin()]
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '全部文章', link: '/posts/' },
      { text: '前端技术', link: '/categories/frontend/' },
      { text: '理财投资', link: '/categories/finance/' },
      { text: '生活杂记', link: '/categories/life/' },
      { text: '工具效率', link: '/categories/tool/' },
      { text: '关于', link: '/pages/2019/10/2019-10-22-关于/' }
    ],

    sidebar: {
      '/posts/': [
        {
          text: '文章归档',
          items: [
            { text: '全部文章', link: '/posts/' },
            { text: '2026', link: '/posts/#2026' },
            { text: '2025', link: '/posts/#2025' },
            { text: '2024', link: '/posts/#2024' },
            { text: '2023', link: '/posts/#2023' },
            { text: '2022', link: '/posts/#2022' },
            { text: '2021', link: '/posts/#2021' },
            { text: '2020', link: '/posts/#2020' },
            { text: '2019', link: '/posts/#2019' },
            { text: '2017', link: '/posts/#2017' },
            { text: '2015', link: '/posts/#2015' },
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/' }
    ],

    search: {
      provider: 'local'
    },

    footer: {
      message: 'Powered by VitePress',
      copyright: 'Copyright © 2015-present 前端黑板报'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    outline: {
      label: '目录'
    },

    lastUpdated: {
      text: '最后更新'
    }
  }
})
