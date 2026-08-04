---
title: "父组件主动获取子组件的数据"
date: 2022-05-21
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "props"
  - "ref"
  - "sync"
  - "v-model"
---

![2022-05-21+17\_20\_35](images/2022-05-2117_20_35.jpeg)

父子间数据传递的方式大家已经很熟悉：

**父->子：**

1. props
2. provide/inject (非常规)

**子->父：**

1. $emit

还有 v-model 和 .sync 语法，参考我之前的一篇文章：[v-model 与 .sync 的异同](http://zhuxinyong.com/?p=929)。

最近遇到一个场景：拖拉拽的业务。

![](images/16531244022332.jpg)

父组件有一个按钮，点击的时候提交子组件的数据，$emit 是子组件主动抛事件。看来 v-model 和 .sync 比较适合，但这个场景父组件并不需要实时的获取子组件的数据只有在提交时用到，所以我这里选择是通过 $ref 获取子组件实例主动的去拿子组件的数据：

父组件：  
![](images/16531247515727.jpg)

子组件：  
![](images/16531247959376.jpg)
