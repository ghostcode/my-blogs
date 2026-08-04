---
title: "图说 Event-Loop"
date: 2021-01-18
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "javascript"
coverImage: "11610980305.jpg"
draft: true
---

# 图说 Event-Loop

![](images/21610980306.gif)点击上方蓝色字体，关注我们

JavaScript 是单线程的，但是开发者又可以写异步代码！这是怎么做到的呢？

 

这就需要引入我们今天要讲解的：Event-Loop。

在我们开始之前，先假设要讲解的 Event-loop 是运行在浏览器中的，不是在 Node 或者其它环境里。

我们来介绍一下这篇文章的主角们：

The call stack

![](images/71610980306.png)

Call Stack 是在内存中，用来追踪函数的执行顺序。一个函数会叠加在另一个函数之上，最先添加的函数会最后执行（先进后出）。

The web API

![](images/31610980306.png)

Web API 不是 JS 的一部分，它只是一些可以被 JS 程序使用的方法，例如：setTimeout 、alert 等。

The message queue

![](images/91610980307.png)

message queue 是一个消息的列表，等待与它们相关的函数一起执行。每当被监听的事件触发时，一个新的消息就会被添加到这个列表里。

The event loop

![](images/91610980307-1.png)

event loop 是一个一直在检测 call stack 是否为空的进程。若 call stack  为空，它就会从 message queue 中取出第一个然后推入 call stack 中执行。

下图是简易浏览器环境：

![](images/41610980308.png)

一个 JS 的故事

让我们看一下，下面的代码以及运行结果：

```
function foo() {
```

调用 foo 函数，看下结果：

```
> One
```

现在我们来看看主角们如何执行上面的代码。

首先，浏览器向 call stack 发送 foo() 函数：

![](images/71610980308.png)

console.log('One') 语句被推送到 call stack 的顶部：

![](images/71610980309.png)

同时，event loop 也会检查 call stack 是否为空：

![](images/41610980309.png)

JS 的运行时会执行栈顶的代码然后移除它：

![](images/41610980310.png)

继续向下执行，浏览器向 call stack 推送了 setTimeout() 语句：

![](images/11610980310.png)

event loop 再次检查：

![](images/41610980311.png)

浏览器会设置一个 timer 用来触发 setTimeout 里面的 callback :

![](images/21610980311.png)

接着后面的语句会被推送到 call stack:

![](images/11610980312.png)

event loop 又来了：

![](images/91610980312.png)

event loop 发现 call stack 并没有空所以它什么也不会干，继续向下执行直到 foo() 函数的结尾：

![](images/31610980313.png)

我们来看看 web API 那里为 setTimeout 设置的 timer，现在 timer 结束了。浏览器把对应的 callback 推送到 message queue。

![](images/41610980313.png)

伴随着最后一条语句的执行然后被清除，foo() 函数里面没有可执行的代码了，它也会被 call stack 移出。

现在，event loop 是个幸运儿：

![](images/41610980313-1.png)

接下来，event loop 会检测 message queue 里是否有消息：

![](images/21610980314.png)

之后会发送消息相关的函数到 call stack:

![](images/71610980314.png)

最后，JS 运行时执行最后的语句，之后从 call stack 里面移出：

![](images/81610980316.png)

目前10000+人已关注加入我们

![](images/01610980317.gif) ![](images/31610980317.gif) ![](images/91610980317.gif) ![](images/41610980318.gif) ![](images/41610980318-1.gif) ![](images/11610980318.gif) ![](images/101610980319.gif) ![](images/81610980319.gif)

![](images/51610980319.gif) ![](images/41610980320.gif) ![](images/31610980320.gif) ![](images/101610980321.gif) ![](images/101610980321-1.gif) ![](images/81610980321.gif) ![](images/91610980321.gif) ![](images/41610980318-1.gif)

![](images/81610980322.png)
