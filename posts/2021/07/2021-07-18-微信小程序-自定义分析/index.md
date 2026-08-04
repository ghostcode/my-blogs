---
title: "微信小程序--自定义分析"
date: 2021-07-18
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "微信小程序"
---

# 微信小程序--自定义分析

微信小程序自身带的数据分析已经分丰富了，大类分为：

- 使用分析：行为分析、来源分析、留存分析、页面分析
- 实时统计
- 用户画像

微信为了满足更细致的数据分析有给所有者提供了：自定义分析。

比如：想统计某个按钮被点击的情况，这种就需要自定义分析。

## 添加事件

<figure>

![](images/image-2-1024x406.png)

<figcaption>

新建事件

</figcaption>

</figure>

<figure>

![](images/123-1024x826.png)

<figcaption>

填写信息

</figcaption>

</figure>

<figure>

![](images/image-3-1024x693.png)

<figcaption>

填写信息，之后点击检查字段

</figcaption>

</figure>

<figure>

![](images/image-5-1024x403.png)

<figcaption>

保存测试

</figcaption>

</figure>

<figure>

![](images/image-6.png)

<figcaption>

选择一个测试用户

</figcaption>

</figure>

<figure>

![](images/image-7.png)

<figcaption>

在测试用户的手机上操作对应的动作，来收集数据

</figcaption>

</figure>

<figure>

![](images/image-8.png)

<figcaption>

会有延迟

</figcaption>

</figure>

**如何快速验证，添加的事件成功了呢？**

使用测试手机打开**开发版本**的微信小程序，之后还要进行一些设置：

<figure>

![](images/IMG_6843-576x1024.jpg)

<figcaption>

打开调试，重启小程序

</figcaption>

</figure>

<figure>

![](images/IMG_6844-576x1024.png)

<figcaption>

右下角有个：vConsole

</figcaption>

</figure>

<figure>

![](images/IMG_6845-576x1024.png)

<figcaption>

进行相应的动作，就会看到如上的提示

</figcaption>

</figure>

至此，自定义事件就添加完成了！

## 数据分析

![](images/image-9-1024x677.png)

更详细的参考官方文档：

[https://developers.weixin.qq.com/miniprogram/analysis/custom/](https://developers.weixin.qq.com/miniprogram/analysis/custom/)
