---
title: "Webpack - loader 移除注释代码"
categories: 
  - "frontend"
draft: true
---

# Webpack - loader 移除注释代码

### 编写准则

- 保持 **简单** 。
- 使用 **链式** 传递。
- **模块化** 的输出。
- 确保 **无状态** 。
- 使用 **loader utilities** 。
- 记录 **loader 的依赖** 。
- 解析 **模块依赖关系** 。
- 提取 **通用代码** 。
- 避免 **绝对路径** 。
- 使用 **peer dependencies**。

### 本次测试 loader

1. path.resolve

```js
const path = require('path');

module.exports = {
  //...
  module: {
    rules: [
      {
        test: /\.js$/,
        use: [
          {
            loader: path.resolve('path/to/loader.js'),
            options: {
              /* ... */
            },
          },
        ],
      },
    ],
  },
};
```

2. resolveLoader.modules

```js
const path = require('path');

module.exports = {
  //...
  resolveLoader: {
    modules: ['node_modules', path.resolve(__dirname, 'loaders')],
  },
};
```

3. link

`npm link` 是一个用于在本地开发中调试和测试 Node.js 模块的工具。它允许你在项目中使用本地文件系统中的另一个模块，而不是通过 npm registry 安装。下面是一个简单的示例来演示如何使用 `npm link`。

假设你有两个项目：一个是你的模块库（`my-module`），另一个是使用该模块库的项目（`my-app`）。

1. 首先，进入 `my-module` 项目的目录，执行以下命令，将该模块链接到全局 npm 空间：

```bash
cd path/to/my-module
npm link
```

2. 然后，进入 `my-app` 项目的目录，执行以下命令，将 `my-module` 模块链接到你的项目中：

```bash
cd path/to/my-app
npm link my-module
```

这将在 `my-app` 项目中创建一个符号链接，将 `my-module` 模块关联到本地文件系统中的 `my-module`。

3. 现在，你可以在 `my-app` 项目中使用 `my-module` 模块，就像它是通过 npm 安装的一样。例如：

```javascript
const myModule = require('my-module');
```

4. 在 `my-module` 项目中进行修改后，你可以立即在 `my-app` 项目中看到这些变化，因为它们链接到了同一份代码。
    
5. 如果你想解除链接，可以在 `my-app` 项目中执行以下命令：
    

```bash
npm unlink my-module
```

在 `my-module` 项目中执行以下命令来取消全局链接：

```bash
npm unlink
```

这是一个简单的示例，演示了如何使用 `npm link` 在本地开发中共享和测试模块。这对于开发和调试自定义 Node.js 模块非常有用。

[docs.npmjs.com/cli/link/](https://docs.npmjs.com/cli/link)

### 动态拼接正则

```js
const str = "1223344111fjdjsfsafas"

str.replace(/^\D*(\d*(?:\.\d{0,4})?).*$/g, '$1') // 限制字符串只能为4位小数的数字

// 改写拼接变量为

const num = 4

const res = new RegExp(`^\\D*(\\d*(?:\\.\\d{0,${num}})?).*$`, 'g') 

str.replace(res,'')
```

![](images/Pasted%20image%2020231026192630.png)

![](images/Pasted%20image%2020231026192753.png)

![](images/Pasted%20image%2020231027090434.png)

参考：

1. [Writing a Loader | webpack](https://webpack.js.org/contribute/writing-a-loader/)
2. [segmentfault.com/q/1010000022985570](https://segmentfault.com/q/1010000022985570)
3. [JS拼接正则表达式 用RegExp动态拼接正则 - 掘金](https://juejin.cn/post/7185457676959580215)
4. [GitHub - kudashevs/webpack-remove-code-blocks: A webpack plugin that removes blocks of code by specific patterns from any code to be processed with webpack.](https://github.com/kudashevs/webpack-remove-code-blocks)
5. [GitHub - jballant/webpack-strip-block: Webpack plugin to strip blocks of code marked by special comment tags](https://github.com/jballant/webpack-strip-block)
