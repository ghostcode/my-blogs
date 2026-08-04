---
title: "查看任意小程序的任意页面路径"
date: 2021-09-11
categories: 
  - "all"
tags: 
  - "微信小程序"
coverImage: "unnamed.png"
---

# 查看任意小程序的任意页面路径

首先点击小程序右上角三点：

![](images/IMG_7942-576x1024.png)

之后点击小程序的名字：

![](images/IMG_7943-576x1024.png)

接着点击**更多资料**：

![](images/IMG_7945-576x1024.png)

复制 AppID，打开微信开发者后台登录小程序：

![](images/1.png)

点击生成小程序码，之后输入刚才的 AppID:

![](images/2.png)

下一步：

![](images/image-5-1024x514.png)

点击 开启，则提示：

![](images/image-6.png)

之后再打开刚才的小程序，点击右上角三点：

![](images/IMG_7946-576x1024.png)

会看到**"复制页面路径"**，之后复制就是当前的页面路径：

```
pages/index/index.html
```

去掉 ".html" 就是小程序里面的路径，当然带参数的也可以：

```
pages/address/address.html?lonlat=121.54644012451172,31.040340423583984
```
