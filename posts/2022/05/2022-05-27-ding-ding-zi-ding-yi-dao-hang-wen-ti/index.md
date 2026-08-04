---
title: "钉钉自定义导航问题"
date: 2022-05-27
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "css"
  - "安全距离"
  - "钉钉"
---

![2022-05-27+23\_32\_55](images/2022-05-2723_32_55.png)

之前有个钉钉的 H5 应用使用的是原生导航，需要改为自定义导航。

1. 首先需要隐藏钉钉自带导航：

```plain_text
import * as dd from "dingtalk-jsapi";

dd.biz.navigation.hideBar({
  hidden:true, // true：隐藏，false：显示
});
```

2. 模拟导航

```plain_text
<div class="head-wrap">
    <div class="head-nav"></div>
</div>
```

这样发布后，产生了一些问题：

![](images/16536637456445.jpg)

导航直接顶到最上面了，就突然意识到是安全区域的问题：

```plain_text
safe-area-inset-left：安全区域距离左边边界距离
safe-area-inset-right：安全区域距离右边边界距离
safe-area-inset-top：安全区域距离顶部边界距离
safe-area-inset-bottom：安全区域距离底部边界距离
```

接着我就给 `.head-wrap` 添加如下代码：

```plain_text
margin-top: constant( safe-area-inset-bottom); /* 兼容 iOS < 11.2 */

margin-top: env( safe-area-inset-bottom); /* 兼容 iOS >= 11.2 */
```

可还是不行，之前有个项目是用 uni-app 开发的也是自定义了导航，然后我本地就把那个项目跑起来，然后看了它生成的源码是如何处理的：

![](images/16536651375886.jpg)

还要注意一个地方：占位元素。

![](images/16536651774815.jpg)

因为导航是 fixed ，若没有一个元素来补位的话下面的元素会跟着顶上来，所以需要一个占位元素且它的高度要和真实导航的高度一致。

参考：

1. [https://ask.dcloud.net.cn/article/35232](https://ask.dcloud.net.cn/article/35232)
2. [https://juejin.cn/post/7046269334259236901](https://juejin.cn/post/7046269334259236901)
3. [https://webkit.org/blog/7929/designing-websites-for-iphone-x/?hmsr=funteas.com&utm\_medium=funteas.com&utm\_source=funteas.com](https://webkit.org/blog/7929/designing-websites-for-iphone-x/?hmsr=funteas.com&utm_medium=funteas.com&utm_source=funteas.com)
