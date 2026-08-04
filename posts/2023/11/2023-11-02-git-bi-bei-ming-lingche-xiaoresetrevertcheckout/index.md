---
title: "Git必备命令-撤销-reset&revert&checkout"
date: 2023-11-02
categories: 
  - "all"
  - "tool"
  - "tech"
tags: 
  - "git"
---

平时写代码版本管理工具一般是 git ，有时候无法避免需要一些“回退”操作，git 给我们提供了：checkout 、restore、reset 、 revert 等命令。这次我们只讲 git checkout / git reset / git revert 三个。  
首先回顾一下 git 的组成：工作区、暂存区、本地仓库、远程仓库。

## Git checkout：

它真是一个多面手命令，可以让你在分支之间来回切换，还可以查看某个 commit 同时还可以回撤本地没有 commit 的内容。

切换分支：

```plain_text
git checkout [branch-name]
```

查看某个 commit :

```plain_text
git checkout [SHA]
```

使用数字来查看前面某个 commit :

```plain_text
git checkout HEAD~[num-of-commits-back]
```

注：

1. 在切换到不同分支或 commit 时，需要把当前分支的内容 commit 或者 stash 掉，以免丢失。
2. 在切换到某个 commit 后，最好只用来查阅代码而不要修改，这是因为当你切换分支的时候将会丢失修改的内容。若真想修改，建议从当前节点新建分支。

撤销工作区所有的修改：

```plain_text
git checkout .
```

撤销某个指定文件的修改：

```plain_text
git checkout -- [file-name]
```

## Git revert:

这是一个非常规且安全的“回退”操作。Git revert 是使用一个新的 commit 来覆盖之前的 commit 。这个命令安全体现在首先它不更改之前的提交历史，再次它会生成一个新的 commit 保证完整以及可追溯 。比如当你在查询一个 bug 产生的问题时，定位到是之前某次 commit 导致的。有两种做法：1.手动修改代码，2.使用 revert 自动“撤销” 那次 commit 。

撤销某个 commit :

```plain_text
git revert [SHA]
```

使用数字来撤销前面某个 commit :

```plain_text
git revert HEAD~[num-of-commits-back]
```

## Git reset:

这是一个强大的且稍微有点复杂的命令。其中有三个可选参数：  
**\--mixed**  
这是默认参数，它可以把 HEAD 指向特定的 commit 同时把 commit 之后的提交改为没有被索引状态也就是把文件放到工作区。

**\--soft**  
和 mixed 很像把 HEAD 指向特定的 commit ，不同的是之后的提交改为已经被索引状态也就是把文件放到暂存区。

**\--hard**  
这个参数要慎重使用，因为它会丢弃掉特定 commit 后的所有提交，也就是不会在工作区和暂存区留副本。

注：  
团队合作尽量避免使用 hard 模式。

参考：  
[https://querix.com/go/lycia/Content/05\_workbench/01\_ls/04\_how\_to/10\_repo/git/00\_intro.htm](https://querix.com/go/lycia/Content/05_workbench/01_ls/04_how_to/10_repo/git/00_intro.htm)  
[https://marklodato.github.io/visual-git-guide/index-en.html](https://marklodato.github.io/visual-git-guide/index-en.html)  
[https://dev.to/milu\_franz/git-explained-the-basics-igc](https://dev.to/milu_franz/git-explained-the-basics-igc)  
[https://www.pixelstech.net/article/1549115148-git-reset-vs-git-revert](https://www.pixelstech.net/article/1549115148-git-reset-vs-git-revert)  
[https://www.atlassian.com/git/tutorials/undoing-changes](https://www.atlassian.com/git/tutorials/undoing-changes)  
[https://stackoverflow.com/questions/8358035/whats-the-difference-between-git-revert-checkout-and-reset](https://stackoverflow.com/questions/8358035/whats-the-difference-between-git-revert-checkout-and-reset)  
[https://blog.csdn.net/yxlshk/article/details/79944535](https://blog.csdn.net/yxlshk/article/details/79944535)
