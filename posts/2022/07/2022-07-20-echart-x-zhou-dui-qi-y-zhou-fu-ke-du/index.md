---
title: "Echart  x 轴对齐 y 轴负刻度"
date: 2022-07-20
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "echart"
---

# Echart  x 轴对齐 y 轴负刻度

当图表的数据有负值时，产生效果如下：

![](images/16582813552445.jpg)

刻度还是在 0 的位置，并没有在最底部。那如何实现在最底部？

其实在 X，Y 的轴线有个配置项：`onZero`。

```text
xAxis.axisLine. onZero = true

boolean

X 轴或者 Y 轴的轴线是否在另一个轴的 0 刻度上，只有在另一个轴为数值轴且包含 0 刻度时有效。
```

```text
    xAxis: {
        axisLine:{
          onZero:false, // 添加
        },
        type: 'category',
        data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
```

效果如下：

![](images/16582823415395.jpg)
