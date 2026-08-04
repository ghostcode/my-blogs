---
title: "react-router和react-router-dom的区别"
date: 2019-11-11
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "javascript"
---

# react-router和react-router-dom的区别

`react-router` v4，我称之为“第四代react-router”，`react-router`和`react-router-dom`的区别是什么呢？

为什么有时候我们看到如下的写法：

写法1:

```
<code data-enlighter-language="generic" class="EnlighterJSRAW">import {Switch, Route, Router, HashHistory, Link} from 'react-router-dom';</code>
```

写法2:

```
<code data-enlighter-language="js" class="EnlighterJSRAW">import {Switch, Route, Router} from 'react-router';
import {HashHistory, Link} from 'react-router-dom';</code>
```

先简单说下各自的功能：

`react-router`: 实现了路由的核心功能

  
`react-router-dom`: 基于`react-router`，加入了在浏览器运行环境下的一些功能，例如：`Link`组件，会渲染一个`a`标签，[Link组件源码`a`标签行](https://github.com/ReactTraining/react-router/blob/master/packages/react-router-dom/modules/Link.js#L63); 

`BrowserRouter`和`HashRouter` 组件，前者使用`pushState`和`popState`事件构建路由，后者使用`window.location.hash`和`hashchange`事件构建路由。

`react-router-native`: 基于`react-router`，类似`react-router-dom`，加入了`react-native`运行环境下的一些功能。

从源码层面来说明：

首先看`react-router-dom`中的`Switch`组件的[源码](https://github.com/ReactTraining/react-router/blob/master/packages/react-router/Switch.js)

```
"use strict";
require("./warnAboutDeprecatedCJSRequire")("Switch");
module.exports = require("./index.js").Switch;
```

只是从`react-router`中导入`Switch`组件，然后重新导出而已。

查看其他模块的源码：`Route`组件的[源码](https://github.com/ReactTraining/react-router/blob/master/packages/react-router/Route.js)，`Router`组件的[源码](https://github.com/ReactTraining/react-router/blob/master/packages/react-router/Router.js)

和`Switch`一样，都是从`react-router`中导入了相应的组件，重新导出而已，并没有对实现做什么特殊处理。

结论：

1. `react-router-dom`依赖`react-router`，所以我们使用`npm`安装依赖的时候，只需要安装相应环境下的库即可，不用再显式安装`react-router`。基于浏览器环境的开发，只需要安装`react-router-dom`；基于`react-native`环境的开发，只需要安装`react-router-native`。`npm`会自动解析`react-router-dom`包中`package.json`的依赖并安装。

`react-router-dom`中`package.json`依赖:

```
"dependencies": {
    "history": "^4.7.2",
    "invariant": "^2.2.2",
    "loose-envify": "^1.3.1",
    "prop-types": "^15.5.4",
    "react-router": "^4.2.0",
    "warning": "^3.0.0"
  }
```

安装了`react-router-dom`，`npm`会解析并安装上述依赖包。可以看到，其中包括`react-router`。

1. 所以，回到最开始的写法。基于浏览器环境的开发，**写法1**就可以了。

参考链接:

[ReactTraining/react-router#4648](https://github.com/ReactTraining/react-router/issues/4648)  
[https://github.com/ReactTraining/react-router/blob/master/packages/react-router/README.md](https://github.com/ReactTraining/react-router/blob/master/packages/react-router/README.md)
