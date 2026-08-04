---
title: "webpack 识别 vue 项目别名"
date: 2022-01-19
categories: 
  - "all"
  - "frontend"
  - "tool"
  - "tech"
tags: 
  - "vue"
  - "webpack"
---

# webpack 识别 vue 项目别名

下面带波浪线的说明 webstorm 没有索引，无法跳转：  
![](images/16425719103470.jpg)

## 方法 1：

1. 项目根目录创建：`alias.config.js`:

![](images/16425718466211.jpg)

内容如下：

```text
/** * 由于 Vue CLI 不再使用传统的 webpack 配置文件，故 WebStorm 无法识别别名 * 本文件对项目无任何作用，仅作为 WebStorm 识别别名用 * 进入 WebStorm preferences -> Language & Framework -> JavaScript -> Webpack，选择这个文件即可 * */
const resolve = dir => require('path').join(__dirname, dir);
module.exports = {
  resolve: {
    alias: {
      '@': resolve('src')
    }
  }
};

```

2. 然后设置 webstorm 识别上面的文件：

![](images/16425717790423.jpg)

波浪线消失，可以点击跳转：

![](images/16425720041774.jpg)

## 方法 2：

![](images/16619927592544.jpg)

webstorm 设置里找到如下：

![](images/16619927364355.jpg)

随后右下角有一个提示：点击 `Trust project and run`:

![](images/16619927785429.jpg)

稍等一会：

![](images/16619928306758.jpg)

黄色波浪线没有了，很舒适！😁
