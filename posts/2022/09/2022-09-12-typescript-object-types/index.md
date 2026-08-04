---
title: "TypeScript - Object Types"
date: 2022-09-12
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "object-type"
  - "typescript"
---

![object-type](images/object-type.jpeg)

除了原始类型，遇到最多的就是 Object 类型，定义一个对象类型就是列出其属性和值：

```plain_text
function printPoint(point:{x:number, y:number}) {
  console.log(point.x, point.y);
}
```

对象还可以指定某些属性为可选：

```plain_text
function printName(person: { first: string, last?: string }) {
  //...
}

printName({first:'zhangsan'})
printName({first:'zhangsan',last:'lisi'})
```

这里有一点需要注意：**当对可选属性操作时，需要进行判断**。

```plain_text
function printName(person: { first: string, last?: string }) {
  if (person.last !== undefined) {
    console.log(person.last.toUpperCase());
  }
}
```

另一种方法：

```plain_text
function printName(person: { first: string, last?: string }){
  console.log(person.last?.toUpperCase())
}
```

还可以如下定义对象：

```plain_text
let p:{
    first:string,
    last?:string,
}

p = {
    first:'zhang',
    last:'lisi',
}
```

若此时我直接给 p 加一个不存在的属性：

```plain_text
p = {
    first:'zhang',
    last:'lisi',
    other:'ooo' // 报错：不存在 other 属性。
}
```

解决方法：

```plain_text
let p:{
    first:string,
    last?:string,
    [propName:string]:any,
}
```

这样再添加新属性就不会报错了！
