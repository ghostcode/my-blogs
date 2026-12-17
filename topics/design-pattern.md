---
layout: page
title: 设计模式
description: 策略模式、单例模式等经典设计模式的 JavaScript 实现
---

<script setup>
import { computed } from 'vue'
import { data as posts } from '../.vitepress/posts.data.ts'

const list = computed(() => posts.filter(p => p.topics.includes('design-pattern')))
</script>

<BlogList :posts="list" />
