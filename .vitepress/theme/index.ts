import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import BlogList from './BlogList.vue'
import ShareFloat from './ShareFloat.vue'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'layout-bottom': () => h(ShareFloat)
  }),
  enhanceApp({ app }) {
    app.component('BlogList', BlogList)
  }
} satisfies Theme
