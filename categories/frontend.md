---
layout: page
title: 前端技术
---

<script setup>
import { computed } from 'vue'
import { data as posts } from '../.vitepress/posts.data.ts'

const list = computed(() => posts.filter(p => p.groups.includes('frontend')))
</script>

<BlogList :posts="list" />
