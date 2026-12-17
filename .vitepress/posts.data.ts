import { createContentLoader } from 'vitepress'

export interface Post {
  title: string
  url: string
  date: string
  categories: string[]
  tags: string[]
  groups: string[]
  topics: string[]
}

/** 4 大类与原始分类标签的映射，一篇文章可归入多个大类 */
export const CATEGORY_GROUPS: { id: string; title: string; matches: string[] }[] = [
  { id: 'frontend', title: '前端技术', matches: ['frontend', 'tech', 'javascript教程', '前端周报', 'backend', 'alg', 'database', '区块链'] },
  { id: 'finance', title: '理财投资', matches: ['理财'] },
  { id: 'life', title: '生活杂记', matches: ['life', '杂记'] },
  { id: 'tool', title: '工具效率', matches: ['tool'] },
]

function resolveGroups(categories: string[]): string[] {
  return CATEGORY_GROUPS
    .filter(group => group.matches.some(tag => categories.includes(tag)))
    .map(group => group.id)
}

/** 首页专题卡片与文章的匹配规则（tags / categories / 标题关键字，满足其一即命中） */
const TOPIC_RULES: { id: string; tags?: string[]; cats?: string[]; titleKw?: string[] }[] = [
  { id: 'source', tags: ['源码', 'ant-design-vue', 'ant-design', 'vuejs'], titleKw: ['源码', 'vuex', 'keep-alive'] },
  { id: 'js-tutorial', cats: ['javascript教程'] },
  { id: 'engineering', tags: ['git', 'webpack', 'vite', 'docker', 'npm', 'nginx', 'cdn', 'submodule', 'nodejs', 'vscode'] },
  { id: 'design-pattern', tags: ['设计模式', 'design-patterns', '策略模式', '适配器模式'], titleKw: ['设计模式'] },
]

function resolveTopics(title: string, tags: string[], categories: string[]): string[] {
  const lower = title.toLowerCase()
  return TOPIC_RULES
    .filter(rule =>
      (rule.tags || []).some(t => tags.includes(t)) ||
      (rule.cats || []).some(c => categories.includes(c)) ||
      (rule.titleKw || []).some(k => lower.includes(k.toLowerCase()))
    )
    .map(rule => rule.id)
}

declare const data: Post[]
export { data }

export default createContentLoader('/posts/**/*.md', {
  includeSrc: false,
  render: false,
  excerpt: false,
  transform(raw): Post[] {
    return raw
      .filter(page => !page.url.includes('/_drafts/') && page.url !== '/posts/')
      .map(page => {
        const categories = (page.frontmatter.categories as string[]) || []
        const tags = (page.frontmatter.tags as string[]) || []
        const title = (page.frontmatter.title as string) || ''
        return {
          title,
          url: page.url,
          date: page.frontmatter.date as string,
          categories,
          tags,
          groups: resolveGroups(categories),
          topics: resolveTopics(title, tags, categories),
        }
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }
})
