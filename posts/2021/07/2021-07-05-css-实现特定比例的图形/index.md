---
title: "CSS 实现特定比例的图形"
date: 2021-07-05
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "css"
---

# CSS 实现特定比例的图形

之前写过一篇文章：[《纯css实现宽高等比》](http://zhuxinyong.com/?p=59)利用的就是 padding 的百分比值参考的是包含块的宽度：

![](images/image-1024x160.png)

规范地址：[w3](https://www.w3.org/TR/CSS2/box.html#padding-properties) ，知乎上也有对这个问题的[提问](https://www.zhihu.com/question/277241315)。

### **看下padding 的实例：**

<iframe id="cp_embed_PomZqXM" src="//codepen.io/anon/embed/PomZqXM?height=250&amp;theme-id=1&amp;slug-hash=PomZqXM&amp;default-tab=result" height="250" scrolling="no" frameborder="0" allowfullscreen allowpaymentrequest name="CodePen Embed PomZqXM" title="CodePen Embed PomZqXM" class="cp_embed_iframe" style="width:100%;overflow:hidden">CodePen Embed Fallback</iframe>

注意下：蓝色块的 56.52% 相对的是父级的 300px 所以最后值为 168.75px，而不是相对自身的160px。

在回答里面看到一个新属性：aspect-ratio，用法与定义：

![](images/image-1-1024x651.png)

看下效果：

<iframe id="cp_embed_LYyGppM" src="//codepen.io/anon/embed/LYyGppM?height=250&amp;theme-id=1&amp;slug-hash=LYyGppM&amp;default-tab=result" height="250" scrolling="no" frameborder="0" allowfullscreen allowpaymentrequest name="CodePen Embed LYyGppM" title="CodePen Embed LYyGppM" class="cp_embed_iframe" style="width:100%;overflow:hidden">CodePen Embed Fallback</iframe>

这里的比例就是相对于自身的尺寸，而不是父级包含块的宽度。
