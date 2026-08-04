---
title: "Echart 设置 y 轴最大值max/最小值min"
date: 2022-04-21
categories: 
  - "all"
  - "frontend"
  - "tool"
  - "tech"
tags: 
  - "echart"
---

# Echart 设置 y 轴最大值max/最小值min

为何要设置最大最小值呢？

当数值都比较大时，图表下面会留有大片的空白：

![](images/16505049593141.jpg)

y 轴可以设置 min、max 选项：

[https://echarts.apache.org/zh/option.html#yAxis.min](https://echarts.apache.org/zh/option.html#yAxis.min)

```text
min: function (value) {
    return value.min - 20;
}

max: function (value) {
    return value.max - 20;
}
```

![](images/16505051775511.jpg)

以数据的最大、最小值作为界限，效果如下：

![](images/16505052518097.jpg)

注意：看到有人遇到下面问题，但是我没有测出来。

![](images/16505054979737.jpg)
