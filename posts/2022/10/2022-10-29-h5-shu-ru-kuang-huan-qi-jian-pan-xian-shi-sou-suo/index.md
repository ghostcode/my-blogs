---
title: "H5 输入框唤起键盘显示搜索按钮"
date: 2022-10-29
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "h5"
  - "兼容"
  - "键盘"
---

设置 input\[type=search\]

### 安卓

```plain_text
<input class="input" type="search">
```

### iOS

iOS 必须放到 form 中且加 action 不为空才能显示搜索按钮：

```plain_text
<form class="form" @submit.prevent action="#">
  <input class="input" type="search">
</form>
```
