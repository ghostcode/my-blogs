---
title: "CSS 设置背景"
date: 2022-05-23
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "background"
  - "css"
---

## 网格背景

![](images/16532957789521.jpg)

```plain_text
background: linear-gradient(90deg, rgba(200, 200, 200, 0.1) 3%, transparent 0),
  linear-gradient(rgba(200, 200, 200, 0.1) 3%, transparent 0);
background-size: 20px 20px;
```

## 马赛克背景

![](images/16532958501993.jpg)

```plain_text
display: inline-block;
padding: 300px;
background-color: #fff;
background-image: linear-gradient(45deg, #eee 25%, transparent 25%, transparent 75%, #eee 75%), linear-gradient(45deg, #eee 25%, transparent 25%, transparent 75%, #eee 75%);
background-size: 16px 16px;
background-position: 0 0, 8px 8px;
```
