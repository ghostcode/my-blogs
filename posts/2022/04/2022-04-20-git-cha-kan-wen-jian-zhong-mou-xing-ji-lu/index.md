---
title: "Git 查看文件中某行记录"
date: 2022-04-20
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "blame"
  - "git"
---

# Git 查看文件中某行记录

![默认标题\_公众号封面首图\_2022-04-20+17\_28\_23](images/默认标题_公众号封面首图_2022-04-2017_28_23.jpeg)

今天有个同事问我：怎么看某行代码是谁写的呢？

我以为他是要找他算账呢，毕竟找记录一般都是出问题的时候看看到底是谁引入了以及怎么引入的。他的目的是：因为代码太多看不懂逻辑，想问问写的那个人的思路。

不失为一个好的想法，那我们如何实现呢？git 有个命令：[**blame**](https://git-scm.com/docs/git-blame)。

> git-blame - Show what revision and author last modified each line of a file

blame 的中文就是：**责怪**，可以看出此命令的用处了吧。

```text
git blame [-c] [-b] [-l] [--root] [-t] [-f] [-n] [-s] [-e] [-p] [-w] [--incremental]
	    [-L <range>] [-S <revs-file>] [-M] [-C] [-C] [-C] [--since=<date>]
	    [--ignore-rev <rev>] [--ignore-revs-file <file>]
	    [--color-lines] [--color-by-age] [--progress] [--abbrev=<n>]
	    [<rev> | --contents <file> | --reverse <rev>..<rev>] [--] <file>
```

使用：

1. 命令模式

```text
git blame ./path/to/your/file
```

![](images/16504455470476.jpg)

![](images/16504457077618.jpg)

一目了然，非常清楚。

2. 插件：可能你不太喜欢用命令行，vscode 里安装 **Gitlens** 插件。

![](images/16504458909744.jpg)

光标在哪行后面就会有记录，鼠标放到上面还有详细信息：

![](images/16504459619799.jpg)

官方的图:

![](images/16504460371808.jpg)
