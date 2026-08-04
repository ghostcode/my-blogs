import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import BlogList from './BlogList.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('BlogList', BlogList)
  }
} satisfies Theme
