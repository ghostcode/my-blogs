---
title: "async/await 实现并行和串行"
date: 2022-06-15
categories: 
  - "all"
  - "frontend"
  - "tech"
tags: 
  - "async"
  - "await"
  - "javascript"
  - "promise"
---

# async/await 实现并行和串行

```text
    function findByStatus(){
      return fetch('http://127.0.0.1:4523/mock/537901/pet/findByStatus').then(res => {
        return res.json();
      })     
    }

    async function getData(){
      let data1 = await findByStatus();
      let data2 = await findByStatus();

      console.log(data1,data2);
    }

    getData()
```

产生的请求瀑布图：（串行）

![](images/16552568697190.jpg)

```text
    function findByStatus(){
      return fetch('http://127.0.0.1:4523/mock/537901/pet/findByStatus').then(res => {
        return res.json();
      })     
    }

    async function getData() {
      let data1 = findByStatus();
      let data2 = findByStatus();

      const r1 = await data1
      const r2 = await data2

      console.log(r1, r2);
    }

    getData()
```

或者

```text
    function findByStatus(){
      return fetch('http://127.0.0.1:4523/mock/537901/pet/findByStatus').then(res => {
        return res.json();
      })     
    }

    async function getData() {
      const [r1,r2] = await Promise.allSettled([findByStatus(),findByStatus()]);

      console.log(r1,r2)
    }

    getData()
```

产生的瀑布请求图：（并行）

![](images/16552568184404.jpg)
