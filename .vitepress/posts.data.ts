import { createContentLoader } from 'vitepress'

export interface Post {
  title: string
  url: string
  date: string
  categories: string[]
  tags: string[]
  groups: string[]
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
        return {
          title: page.frontmatter.title as string,
          url: page.url,
          date: page.frontmatter.date as string,
          categories,
          tags: (page.frontmatter.tags as string[]) || [],
          groups: resolveGroups(categories),
        }
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }
})
