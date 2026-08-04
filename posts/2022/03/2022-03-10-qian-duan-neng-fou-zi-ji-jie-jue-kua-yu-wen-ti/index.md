---
title: "前端能否自己解决跨域问题？"
date: 2022-03-10
categories: 
  - "all"
  - "frontend"
  - "tool"
  - "tech"
tags: 
  - "cors"
  - "跨域"
---

# 前端能否自己解决跨域问题？

[https://www.zhihu.com/question/302245173](https://www.zhihu.com/question/302245173)

跨域问题在前端很常见，也有很多解决办法。那前端自己能否解决呢？其实这是一个知乎上的问题，我看其中有一个答案很有意思：

![](images/16469574702243.jpg)

这个答案很有意思，跟着的评论也很好玩：

![](images/16469576083997.jpg)

其实想想前端也不可能自己解决，若真是那样还有啥安全性？但是浏览器用户自己倒是可关闭这个跨域的限制：

Window:

快捷方式后添加：`--args --disable-web-security`

![](images/16469579832582.jpg)

Mac:

```text
//chrome 浏览器
open -a "Google Chrome" --args --disable-web-security  --user-data-dir
//safari 浏览器 
open -a '/Applications/Safari.app' --args --disable-web-security --user-data-dir 
```

Linux:

```text
chromium-browser --disable-web-security
```
