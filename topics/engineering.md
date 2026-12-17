---
layout: page
title: 工程化实践
description: Vite、Webpack、Docker、Git 等工程化工具的最佳实践
---

<script setup>
import { computed } from 'vue'
import { data as posts } from '../.vitepress/posts.data.ts'

const list = computed(() => posts.filter(p => p.topics.includes('engineering')))
</script>

<BlogList :posts="list" />
