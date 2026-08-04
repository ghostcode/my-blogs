---
title: "reduce 求对象数组的和"
date: 2022-02-23
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "reduce"
---

reduce 计算数字数组之和很方便：

```plain_text
let sum = [0, 1, 2, 3].reduce(function (previousValue, currentValue) {
  return previousValue + currentValue
})
// sum is 6
```

但若是对象数组：

```plain_text
    var data = [
        {
            "label": "碱工段",
            "value": 0
        },
        {
            "label": "氯工区",
            "value": 0
        },
        {
            "label": "乙炔工段",
            "value": 0
        },
        {
            "label": "氯乙烯工段",
            "value": 0
        },
        {
            "label": "聚合工区",
            "value": 0
        },
        {
            "label": "公用工段",
            "value": 0
        },
        {
            "label": "设备管理工段",
            "value": 0
        },
        {
            "label": "成品工段",
            "value": 0
        }
    ]
```

若此时还用上面直接写会得到：null。正确做法需要稍微处理一下：

```plain_text
var total = data.reduce((prevValue,currentValue)=>{
    return prevValue + currentValue.value
},0)
```

关键是：

1. 初始值0，
2. 写成 preValue，而非 preValue.value

官方文档已经指出：

[https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global\_Objects/Array/reduce#sum\_of\_values\_in\_an\_object\_array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce#sum_of_values_in_an_object_array)

StackOverflow 上也有一个相关的提问：

[https://stackoverflow.com/questions/5732043/how-to-call-reduce-on-an-array-of-objects-to-sum-their-properties](https://stackoverflow.com/questions/5732043/how-to-call-reduce-on-an-array-of-objects-to-sum-their-properties)

其中两个方法很有意思：

![](images/16455870251616.jpg)

![](images/16455870353162.jpg)

可以看出，需要构造成和原单个数组里的对象相同的结构就成。
