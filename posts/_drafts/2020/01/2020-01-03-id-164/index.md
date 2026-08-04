---
title: "JavaScript中prototype、__proto__和Object.setPrototypeOf()"
date: 2020-01-03
categories: 
  - "all"
  - "frontend"
  - "tech"
draft: true
---

# JavaScript中prototype、__proto__和Object.setPrototypeOf()

JavaScript和典型的以 class 为基础的语言（Java和C++）有很大区别。虽然 ES2015 引入了关键字 class，但它仅仅是一个语法糖依旧保留了 prototype 继承的方式。

#### prototype

prototype 也就是原型对象，它的作用是方便实例之间共享属性和方法。
