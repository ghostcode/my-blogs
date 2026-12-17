---
layout: page
title: 生活杂记
---

<script setup>
import { computed } from 'vue'
import { data as posts } from '../.vitepress/posts.data.ts'

const list = computed(() => posts.filter(p => p.groups.includes('life')))
</script>

<BlogList :posts="list" />
