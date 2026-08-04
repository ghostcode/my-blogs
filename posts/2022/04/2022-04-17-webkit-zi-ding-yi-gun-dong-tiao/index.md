---
title: "webkit 自定义滚动条"
date: 2022-04-17
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "scrollbar"
  - "webkit"
---

# webkit 自定义滚动条

浏览器自带的滚动条有点丑，有时候需要自定义来达到整体的美观效果。

这里主要介绍 webkit 的自定义：

```text
::-webkit-scrollbar              { /* 1 */ }
::-webkit-scrollbar-button       { /* 2 */ }
::-webkit-scrollbar-track        { /* 3 */ }
::-webkit-scrollbar-track-piece  { /* 4 */ }
::-webkit-scrollbar-thumb        { /* 5 */ }
::-webkit-scrollbar-corner       { /* 6 */ }
::-webkit-resizer                { /* 7 */ }
```

![](images/16501653405391.jpg)

![](images/16501655059354.jpg)

![](images/16501659084913.jpg)

相关文章：

1. [https://developer.mozilla.org/en-US/docs/Web/CSS/::-webkit-scrollbar](https://developer.mozilla.org/en-US/docs/Web/CSS/::-webkit-scrollbar)
2. [https://css-tricks.com/custom-scrollbars-in-webkit/](https://css-tricks.com/custom-scrollbars-in-webkit/)
3. [https://webkit.org/blog/363/styling-scrollbars/](https://webkit.org/blog/363/styling-scrollbars/)
