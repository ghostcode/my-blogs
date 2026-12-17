---
layout: page
title: 理财投资
---

<script setup>
import { computed } from 'vue'
import { data as posts } from '../.vitepress/posts.data.ts'

const list = computed(() => posts.filter(p => p.groups.includes('finance')))
</script>

<BlogList :posts="list" />
