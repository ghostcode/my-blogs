---
title: "Echart 动态显隐折线"
date: 2022-10-25
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "echart"
  - "markline"
---

![](images/16666851414437.jpg)

选中的折线会被隐藏掉，可是无效果，但是配置项数据已经变成 3 条了：

![](images/16666853024472.jpg)

其实是 echart 配置项合并策略问题，我们经常只如下使用：

[https://echarts.apache.org/zh/api.html#echartsInstance.setOption](https://echarts.apache.org/zh/api.html#echartsInstance.setOption)

```plain_text
myEchart.setOption({
    ...
})
```

其实 `setOption` 还有很多参数，来辅助 echart 合并我们的参数：

```plain_text
(option: Object, notMerge?: boolean, lazyUpdate?: boolean)
or
(option: Object, opts?: {
    notMerge?: boolean;
    replaceMerge?: string | string[];
    lazyUpdate?: boolean;
})
```

调用方式举例：

```plain_text
chart.setOption(option, notMerge, lazyUpdate);
```

或：

```plain_text
chart.setOption(option, {
    notMerge: ...,
    lazyUpdate: ...,
    silent: ...
});
```

或：

```plain_text
chart.setOption(option, {
    replaceMerge: ['xAxis', 'yAxis', 'series']
});
```

![](images/16666856517174.jpg)

解决本次问题就可以使用 `replaceMerge`：

```plain_text
chart.setOption({...},{
    replaceMerge:['series']
});
```

效果：

![](images/16666858871961.jpg)

我这里使用 `clear()` 也可以：

[https://echarts.apache.org/zh/api.html#echartsInstance.clear](https://echarts.apache.org/zh/api.html#echartsInstance.clear)

```plain_text
chart.clear();
chart.setOption({})
```
