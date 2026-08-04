---
title: "Emmet 支持 React"
date: 2022-02-26
categories: 
  - "all"
  - "tool"
  - "tech"
tags: 
  - "vscode"
---

# Emmet 支持 React

默认情况下 Emmet 在 React 是不生效的，也就是没有简写生成代码结构的能力：

html 中：

```text
ul>li.test*3
```

生成：

```text
<ul>
    <li class="test"></li>
    <li class="test"></li>
    <li class="test"></li>
</ul>
```

默认情况下 Emmet 的设置如下：

![](images/16458378123041.jpg)

此时在 React 项目中写代码，是没有提示的：

![](images/16458381025742.jpg)

添加如下配置：

![](images/16458381596760.jpg)

此时 React 项目中提示如下：

![](images/16458381867503.jpg)

回车就行了：

![](images/16458382044393.jpg)

当然也可以直接在 json 配置文件中添加：

![](images/16458382505690.jpg)
