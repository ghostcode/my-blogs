<script setup lang="ts">
import { computed } from 'vue'
import type { Post } from '../posts.data'

const props = defineProps<{
  posts: Post[]
}>()

interface YearGroup {
  year: string
  posts: Post[]
}

const yearGroups = computed<YearGroup[]>(() => {
  const groups: Record<string, Post[]> = {}
  for (const post of props.posts) {
    const year = post.date ? post.date.slice(0, 4) : '未知'
    if (!groups[year]) groups[year] = []
    groups[year].push(post)
  }
  return Object.entries(groups)
    .sort(([a], [b]) => Number(b) - Number(a))
    .map(([year, posts]) => ({ year, posts }))
})

function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${month}-${day}`
}
</script>

<template>
  <div class="blog-list">
    <div
      v-for="group in yearGroups"
      :key="group.year"
      class="year-section"
    >
      <h2 :id="group.year" class="year-title">
        {{ group.year }}
        <span class="year-count">{{ group.posts.length }} 篇</span>
      </h2>
      <div class="post-items">
        <article
          v-for="post in group.posts"
          :key="post.url"
          class="post-item"
        >
          <span class="post-date">{{ formatDate(post.date) }}</span>
          <a :href="post.url" class="post-link">{{ post.title }}</a>
          <span
            v-for="cat in post.categories.filter(c => c !== 'all')"
            :key="cat"
            class="post-category"
          >{{ cat }}</span>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.blog-list {
  max-width: 800px;
  margin: 24px auto 0;
  padding: 0 24px;
  box-sizing: border-box;
}

.year-section {
  margin-bottom: 32px;
}

.year-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  border-bottom: 2px solid var(--vp-c-brand-1);
  padding-bottom: 8px;
  margin-bottom: 16px;
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.year-count {
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--vp-c-text-3);
}

.post-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.post-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid var(--vp-c-divider);
  flex-wrap: wrap;
}

.post-date {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
  min-width: 48px;
  font-family: var(--vp-font-family-mono);
}

.post-link {
  flex: 1;
  font-size: 1rem;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  transition: color 0.2s;
}

.post-link:hover {
  color: var(--vp-c-brand-2);
  text-decoration: underline;
}

.post-category {
  font-size: 0.75rem;
  padding: 2px 8px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .post-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  .post-date {
    min-width: auto;
  }
}
</style>
