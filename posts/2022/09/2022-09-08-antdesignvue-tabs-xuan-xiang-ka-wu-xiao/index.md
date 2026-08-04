---
title: "Ant-Design-Vue Tabs 选项卡无效"
date: 2022-09-08
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "ant-design-vue"
  - "tabs"
---

# Ant-Design-Vue Tabs 选项卡无效

初始化添加的选项卡没有激活：

![](images/16625984899363.jpg)

查了资料又看了文档原来是数据类型的问题：

![](images/16625985625819.jpg)

activeKey 的类型必须为 **String**，而我的是一个时间戳:

![](images/16625987250864.jpg)

改为：

![](images/16625987546960.jpg)

效果如下：

![](images/16625988689613.jpg)
