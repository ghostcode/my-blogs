---
title: "关于远程分支你需要知道的"
date: 2022-05-26
categories: 
  - "all"
  - "tool"
  - "tech"
tags: 
  - "branch"
  - "git"
  - "remote"
---

![2022-05-27+00\_07\_25](images/2022-05-2700_07_25.jpeg)

## 1\. clone 时

```plain_text
git clone xxx.git
```

自动创建一个跟踪 origin/master 的 master 分支。若 clone 的时候想跟踪别的分支：

```plain_text
git clone -b yyy xxx.git
```

![](images/16536191506823.jpg)

若分支远程不存在，则会报错：

![](images/16536191756662.jpg)

## 2.创建新分支时

直接创建一个本地分支跟踪远程分支：

```plain_text
git checkout -b xxx origin/xxx
```

设置不同的分支名：

```plain_text
git checkout -b yyy origin/xxx
```

[https://www.freecodecamp.org/news/git-checkout-remote-branch-tutorial/](https://www.freecodecamp.org/news/git-checkout-remote-branch-tutorial/)

由于此命令太常用，所以有个快捷方式：

```plain_text
git checkout --track origin/xxx
```

则会自动创建一个本地 xxx 分支跟踪 origin/xxx，还有更进的捷径：比如你本地检出了一个本地不存在的分支 test 且远程刚好有一个与之对应的远程分支 origin/test，则会自动创建关联。

```plain_text
git checkout test
```

![](images/16536192634013.jpg)

这里有一个前提是使用 git fetch 来同步远程仓库有的数据而本地没有的，不然则会出现下面的错误：

![](images/16536192823565.jpg)

使用 fetch 更新：

![](images/16536192972193.jpg)

本地已经切出一个新分支，推送到远程：

![](images/16536193128457.jpg)

## 3\. 设置已有分支时

查看分支跟踪情况：

```plain_text
git branch -vv
```

![](images/16536193373796.jpg)

现在把 feature 的上游分支改为 test:

```plain_text
git branch -u origin/test
//or
git branch --set-upstream-to origin/test
```

![](images/16536193523764.jpg)

git branch -vv 再次查看下：

![](images/16536193719513.jpg)
