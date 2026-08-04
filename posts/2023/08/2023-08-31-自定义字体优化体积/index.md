---
title: "<strong>自定义字体优化体积</strong>"
date: 2023-08-31
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "css"
  - "javascript"
  - "自定义字体"
---

# <strong>自定义字体优化体积</strong>

下面图的数字使用了特殊字体：

![](images/Pasted-image-20230830115526-1024x546.png)

所以需要用到 `@font-face` 来加载特殊字体。

```
@font-face {
  font-family: "Trickster";
  src:
    local("Trickster"),
    url("trickster-COLRv1.otf") format("opentype") tech(color-COLRv1),
    url("trickster-outline.otf") format("opentype"),
    url("trickster-outline.woff") format("woff");
}
```

设计师提供了字体后 xxx.ttf，上传 OSS 后得到一个链接，发现这个字体有 102kb。就为这几个数字增加了 102kb 的请求不是很划算。试想有没有可以抽取用到的字符的字体，因为一种字体包含很多种字符的类型：

![](images/Pasted-image-20230830174638-1024x493.png)

其实我们只需要数字部分就行了，经探索还真有可以抽离字体的工具：

![](images/Pasted-image-20230830174803-1024x497.png)

如上图选中需要的字符，下载就行：

使用前：  
![](images/Pasted%20image%2020230830175400.png)

![](images/Pasted-image-20230830175400-1024x38.png)

使用后：  
![](images/Pasted%20image%2020230830175303.png)

![](images/Pasted-image-20230830175303-1024x54.png)

体积缩小了97.5%。

**使用方法：**

App.vue 的 style 中添加：

```
@font-face {  
  font-family: "DIN Alternate";  
  src: url('https://xxxx.com/JwbMpCwE34.ttf');
}
```

需要使用的地方：

```
.number{
    font-family:'DIN Alternate',
    ...
}
```

参考：

1. [@font-face - CSS: Cascading Style Sheets | MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face)

3. [在线字体编辑器-JSON在线编辑器](https://font.qqe2.com/)
