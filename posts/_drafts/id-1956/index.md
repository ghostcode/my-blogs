---
title: "Iterator 学习笔记"
categories: 
  - "frontend"
draft: true
---

# Iterator 学习笔记

能使用 for...of 的都是可迭代对象，可迭代对象必须实现 `Symbol.iterator` 方法 ，该方法返回的对象叫迭代器，迭代器必须包含 `next` 方法，next 返回 `{done:Boolean,value:any}`

实现迭代器的方式：

```js
const myIterable = {}

myIterable[Symbol.iterator] = function () {

  let i = 1

  return {

    next() {

      if (i < 4) {

        return {done:false,value:i++}

      } else {

        return {done:true}

      }

    }

  }

}

[...myIterable] // [1,2,3]
```

```js
const myIterable = {};
myIterable[Symbol.iterator] = function* () {
  yield 1;
  yield 2;
  yield 3;
};
[...myIterable]; // [1, 2, 3]
```

[Site Unreachable](https://javascript.info/iterable)

![](images/Pasted%20image%2020231214110316.png)
