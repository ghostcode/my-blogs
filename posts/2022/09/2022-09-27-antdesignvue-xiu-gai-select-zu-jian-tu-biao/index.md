---
title: "Ant-Design-Vue 修改 select 组件图标"
date: 2022-09-27
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "ant-design-vue"
  - "select"
---

# Ant-Design-Vue 修改 select 组件图标

Ant-Design 加后缀图标：

![](images/16642441807693.jpg)

但是使用不显示：

![](images/16642442634811.jpg)

![](images/16642442983192.jpg)

我以为不显示箭头要改为 `false`，谁知道影响了自定义图标的显示，把 showArrow 改为 true 或去掉就行了。
