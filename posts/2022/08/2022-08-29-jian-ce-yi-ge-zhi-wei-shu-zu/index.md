---
title: "检测一个值为数组"
date: 2022-08-29
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "array"
  - "isarray"
---

![卡通插画喊你回来上班公众号封面首图\_\_2022-08-29+12\_45\_21](images/卡通插画喊你回来上班公众号封面首图__2022-08-2912_45_21.jpeg)

检测一个值是否为数组有几种方法？今天我们就来聊聊，在 JavaScript 中检测数据类型的一般有 typeof 和 instanceof 两个运算符。但是 typeof 在检测数组时：

```plain_text
typeof []
typeof Array(3)
typeof new Array(3)
```

返回的全是："object"，所以使用 typeof 是不能检测的。当然 instanceof 是可以检测的，但它是有局限性的后面会说明，那除了 instanceof 还有别的方法吗？这次我总结了4种方法：

```plain_text
Array.isArray(value)
value instanceof Array （ Object.getPrototypeOf(value) == Array.prototype ）
value.constructor == Array
Object.prototype.toString.call(value) == "[object Array]"
```

下面我们依次来说下：

```plain_text
Array.isArray:
```

语法：

```plain_text
Array.isArray(value)
```

实例：

```plain_text
// all following calls return true
Array.isArray([]);
Array.isArray([1]);
Array.isArray(new Array());
Array.isArray(new Array('a', 'b', 'c', 'd'));
Array.isArray(new Array(3));
// Little known fact: Array.prototype itself is an array:
Array.isArray(Array.prototype); 

// all following calls return false
Array.isArray();
Array.isArray({});
Array.isArray(null);
Array.isArray(undefined);
Array.isArray(17);
Array.isArray('Array');
Array.isArray(true);
Array.isArray(false);
Array.isArray(new Uint8Array(32));
Array.isArray({ __proto__: Array.prototype });
```

兼容性：

![](images/16617479579093.jpg)

这也是现在推荐的检测值为数组的方法。

```plain_text
instanceof:
```

语法：

```plain_text
object instanceof constructor
```

实例：

```plain_text
const array = [1, 2, 3];
const object = { message: 'Hello!' };
const string = 'Hello!';
const empty = null;

array  instanceof Array; // => true object instanceof Array; // => false
string instanceof Array; // => false
empty  instanceof Array; // => false
```

兼容性：

![](images/16617479798229.jpg)

instanceof 的原理其实就是寻找构造函数的原型是否出现在被检测值的原型链上，可以使用 Object.getPrototypeOf 获取原型：

```plain_text
function C() {}
function D() {}

let o = new C()

o instanceof C // true
Object.getPrototypeOf(o) == C.prototype // true
```

但 instanceof 有个弊端，在多上下文也就是存在 frames 或 windows 时：

```plain_text
let iframeEl = document.createElement('iframe')
document.body.appendChild(iframeEl)
iframeArray = window.frames[window.frames.length - 1].Array

let arr1 = new iframeArray(1,2,3,4)
let arr2 = new Array(1,2,3,4)

arr1 instanceof Array   // false
arr2 instanceof Array  // true
```

究其原因是：

```plain_text
Array.prototype != iframeArray.prototype
```

**constructor**:

语法：

```plain_text
value.constructor
```

实例：

```plain_text
value.constructor == Array
```

同样和 instanceof 有类似的问题：

```plain_text
let iframeEl = document.createElement('iframe')
document.body.appendChild(iframeEl)
iframeArray = window.frames[window.frames.length - 1].Array

let arr1 = new iframeArray(1,2,3,4)
let arr2 = new Array(1,2,3,4)

arr1.constructor == Array // false

Object.prototype.toString
```

语法：

```plain_text
Object.prototype.toString.call(value)
```

实例：

```plain_text
Object.prototype.toString.call(value) == "[object Array]"
```

此方法还是比较老牌的没有多上下文问题，在 Array.isArray 没有的情况下建议选择该方法：

```plain_text
if (!Array.isArray) {
  Array.isArray = function(arg) {
    return Object.prototype.toString.call(arg) === '[object Array]';
  };
}
```

另外多说一下其它库是如何检测的：

**underscore.js** 经历了如下几种方法：

1. 特征检测，带有 concat 和 unshift 方法的为数组类型

```plain_text
var nativeIsArray = Array.isArray,

_.isArray = nativeIsArray || function(obj) {
  return !!(obj && obj.concat && obj.unshift);
};
```

2. toString

```plain_text
var nativeIsArray = Array.isArray

function tagTester(name) {
  var tag = '[object ' + name + ']';
  return function(obj) {
    return toString.call(obj) === tag;
  };
}
var isArray = nativeIsArray || tagTester('Array');
```

**jquery**：

```plain_text
jQuery.each("Boolean Number String Function Array Date RegExp Object Error".split(" "), function(i, name) {
  class2type[ "[object " + name + "]" ] = name.toLowerCase();
});
 
$.type = function( obj ) {
  ...
  return typeof obj === "object" || typeof obj === "function" ?
    class2type[ core_toString.call(obj) ] || "object" :
    typeof obj;
}

// 判断数组
isArray: Array.isArray || function( obj ) {
  return jQuery.type(obj) === "array";
},
```
