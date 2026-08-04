import { createContentLoader } from 'vitepress'

export interface Post {
  title: string
  url: string
  date: string
  categories: string[]
  tags: string[]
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
      .map(page => ({
        title: page.frontmatter.title as string,
        url: page.url,
        date: page.frontmatter.date as string,
        categories: (page.frontmatter.categories as string[]) || [],
        tags: (page.frontmatter.tags as string[]) || [],
      }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }
})
