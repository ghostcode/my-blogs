---
title: "Mac 双开微信"
date: 2021-08-18
categories: 
  - "all"
  - "tool"
  - "tech"
tags: 
  - "技巧"
coverImage: "9534aeb7aa696e9ff8a5af00cdf6f8f9.jpeg"
---

# Mac 双开微信

最近需要在 Mac 双开微信，搜了一下有几个方案做个汇总：

## 1.复制微信

![](images/image-2.png)

这种方法在最新版的微信里已经不行了

## 2.用微信内的终端打开

![](images/image-3.png)

双击 WeChat

![](images/image-4.png)

此时会打开一个终端窗口，同时启动一个微信：

![](images/image-5.png)

![](images/image-6.png)

这样两个微信就启动了，

**注意：新开的终端不要关闭，最小化就行了。**

## 3.命令行打开

如果嫌麻烦可以在终端命令里运行如下命令：

```
open -n /Applications/WeChat.app/Contents/MacOS/WeChat
```
