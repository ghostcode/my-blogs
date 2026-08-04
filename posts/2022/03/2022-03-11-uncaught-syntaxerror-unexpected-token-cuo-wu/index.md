---
title: "Uncaught SyntaxError: Unexpected token < 错误"
date: 2022-03-11
categories: 
  - "frontend"
  - "tech"
tags: 
  - "报错"
  - "调试"
---

# Uncaught SyntaxError: Unexpected token < 错误

这个问题还是蛮常见的：

![](images/16469659096558.jpg)

## 主要问题是：

请求的是 js 文件，返回的却是 html 文件：

![](images/16469660683614.jpg)

接着浏览器去执行 js 文件时无法解析：

![](images/16469661559807.jpg)
