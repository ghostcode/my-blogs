---
layout: page
title: 工具效率
---

<script setup>
import { computed } from 'vue'
import { data as posts } from '../.vitepress/posts.data.ts'

const list = computed(() => posts.filter(p => p.groups.includes('tool')))
</script>

<BlogList :posts="list" />
