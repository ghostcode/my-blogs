---
title: "多行文本溢出处理方法"
date: 2021-08-25
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "css"
  - "微信小程序"
coverImage: "全能工具箱合集.jpg"
---

# 多行文本溢出处理方法

微信小程序内实现多行文本溢出显示省略号：

```
.box{
	display: -webkit-box;
	overflow: hidden;
	text-overflow: ellipsis;
	word-wrap: break-word;
	white-space: normal !important;
	-webkit-line-clamp: 3;	/*  行数*/
	-webkit-box-orient: vertical;
}

```

如下图：

![](images/image-7.png)

扫描下方小程序码，进入便签体验：

![全能工具箱合集](images/全能工具箱合集-300x300.jpg "全能工具箱合集")

![](images/image-8.png)

相关文章：

- [https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-line-clamp](https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-line-clamp)
- [https://css-tricks.com/multi-line-truncation-with-pure-css/](https://css-tricks.com/multi-line-truncation-with-pure-css/)
