---
title: "Echart 实现圆形仪表盘"
date: 2022-02-15
categories: 
  - "frontend"
  - "tech"
tags: 
  - "echart"
---

# Echart 实现圆形仪表盘

Echart v4 默认情况下为非圆形：

![](images/16448849186949.jpg)

那如何实现一个圆形仪表盘呢？

![](images/16448860388643.jpg)

参数：

[https://echarts.apache.org/v4/en/option.html#series-gauge.startAngle](https://echarts.apache.org/v4/en/option.html#series-gauge.startAngle)

![](images/16448862772678.jpg)

角度的概念如下图：

![](images/16448864599150.jpg)

圆环代码：

```text
	tooltip: {
		formatter: '{a} <br/>{b} : {c}%'
	},
	series: [
		{
			name: '业务指标',
			type: 'gauge',
			detail: {formatter: '{value}%'},
			data: [{value: 45, name: '完成率'}],
			startAngle:0,
            endAngle:359.999,
		}
   ]
```
