---
layout: page
title: 全部文章
---

<script setup>
import { data as posts } from '../.vitepress/posts.data.ts'
</script>

<BlogList :posts="posts" />
