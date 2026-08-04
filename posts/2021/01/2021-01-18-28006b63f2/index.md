---
title: "Git 给了你后悔药"
date: 2021-01-18
categories: 
  - "all"
  - "tool"
  - "tech"
tags: 
  - "git"
coverImage: "11610980325.jpg"
---

# Git 给了你后悔药

平时写代码版本管理工具一般是 git ，有时候无法避免需要一些“回退”操作，git 给我们提供了：checkout  、restore、reset 、 revert 等命令。这次我们只讲 git checkout / git reset / git revert 三个。

首先回顾一下 git 的组成：工作区、暂存区、本地仓库、远程仓库。

![](images/91610980326.jpg)

 

![](images/71610980326.png)

![](images/41610980327.png)

Git checkout

它真是一个多面手命令，可以让你在分支之间来回切换，还可以查看某个 commit 同时还可以回撤本地没有 commit 的内容。

切换分支：

```
git checkout [branch-name]
```

查看某个 commit :

```
git checkout [SHA]
```

使用数字来查看前面某个 commit :

```
git checkout HEAD~[num-of-commits-back]
```

![](images/61610980327.jpg)

注：

1\. 在切换到不同分支或 commit 时，需要把当前分支的内容 commit 或者 stash 掉，以免丢失。

2\. 在切换到某个 commit 后，最好只用来查阅代码而不要修改，这是因为当你切换分支的时候将会丢失修改的内容。若真想修改，建议从当前节点新建分支。

撤销工作区所有的修改：

```
git checkout .
```

撤销某个指定文件的修改：

```
git checkout -- [file-name]

```

![](images/71610980326.png)

![](images/41610980327.png)

Git revert

这是一个非常规且安全的“回退”操作。Git revert 是使用一个新的 commit 来覆盖之前的 commit 。这个命令安全体现在首先它不更改之前的提交历史，再次它会生成一个新的 commit 保证完整以及可追溯 。比如当你在查询一个 bug 产生的问题时，定位到是之前某次 commit 导致的。有两种做法：1.手动修改代码，2.使用 revert 自动“撤销” 那次 commit 。

撤销某个 commit :

```
git revert [SHA]
```

使用数字来撤销前面某个 commit :

```
git revert HEAD~[num-of-commits-back]
```

![](images/81610980328.jpg)

 

![](images/71610980326.png)

![](images/41610980327.png)

Git reset

这是一个强大的且稍微有点复杂的命令。其中有三个可选参数：

\--mixed

这是默认参数，它可以把 HEAD 指向特定的 commit 同时把 commit 之后的提交改为没有被索引状态也就是把文件放到工作区。

\--soft

和 mixed 很像把 HEAD 指向特定的 commit ，不同的是之后的提交改为已经被索引状态也就是把文件放到暂存区。

\--hard

这个参数要慎重使用，因为它会丢弃掉特定 commit 后的所有提交，也就是不会在工作区和暂存区留副本。

![](images/81610980329.png)

注：团队合作最好别使用 git reset。

目前10000+人已关注加入我们

![](images/71610980330.gif) ![](images/71610980330-1.gif) ![](images/41610980330.gif) ![](images/51610980331.gif) ![](images/91610980331.gif) ![](images/81610980331.gif) ![](images/71610980331.gif) ![](images/51610980332.gif)

![](images/11610980332.gif) ![](images/71610980332.gif) ![](images/51610980333.gif) ![](images/71610980333.gif) ![](images/61610980333.gif) ![](images/11610980334.gif) ![](images/21610980334.gif) ![](images/91610980331.gif)

![](images/31610980334.png)
