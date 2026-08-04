---
title: "Coder Runner 运行 TypeScript"
date: 2022-06-22
categories: 
  - "all"
  - "frontend"
  - "tool"
  - "tech"
tags: 
  - "coder-runner"
  - "ts-node"
  - "typescript"
---

# Coder Runner 运行 TypeScript

![默认标题\_公众号封面首图\_2022-06-22+15\_05\_02](images/默认标题_公众号封面首图_2022-06-2215_05_02.jpeg)

两种方法：

1. ts => js

全局安装：

```text
npm install -g typescript
```

然后在 vscode 的 settings.json 中添加：

```text
// 指定解释器
"code-runner.executorMap": {
    "typescript": "tsc $fileName && node $fileNameWithoutExt.js"
},
```

![](images/16558625488628.jpg)

它会编译出同名的 JS 文件，然后执行：

![](images/16558625692402.jpg)

2. 使用 ts-node

```text
npm install -g ts-node
```

当你运行的时候，会遇到如下错误：

![](images/16558618938207.jpg)

需要在执行的目录创建一个 tsconfig.json 文件且把 `dom` 添加到 lib 下：

```text
{
    "compilerOptions": {
        "rootDir": "src",
        "outDir": "bin",
        "module": "commonjs",
        "noImplicitAny": false,
        "removeComments": true,
        "preserveConstEnums": true,
        "sourceMap": true,
        "target": "es5",
        "lib": [
            "es6",
            "dom", // 添加 dom 选项
        ],
        "types": [
            "reflect-metadata"
        ],
        "moduleResolution": "node",
        "experimentalDecorators": true,
        "emitDecoratorMetadata": true
    }
}

```

运行成功：

![](images/16558652050775.jpg)
