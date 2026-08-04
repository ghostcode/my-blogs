---
title: "Ant-Design-Vue 日期相关的值"
categories: 
  - "frontend"
draft: true
---

# Ant-Design-Vue 日期相关的值

Ant-Design-Vue 中日期相关的值都是通过 moment.js 处理的，下面这个报错很常见：

```
warning.js?2149:7 Warning: [antdv: DatePicker] `value` provides invalidate moment time. If you want to set empty value, use `null` instead.
```

网上搜了，也是一大片：

![](images/Pasted%20image%2020230321141221.png)

场景再现：

点击日期，弹出一个日期选择框。

![](images/Pasted%20image%2020230321151448.png)

```vue
<div class="chart-date" @click="isShowDate = !isShowDate">  
  {{ dateTime }}  
  <div class="calendar-model" v-show="isShowDate">  
    <a-calendar v-model="dateTime" :fullscreen="false" @change="onPanelChange" />  
  </div>  
</div>
```

```js
 data(){
     return {
         dateTime: moment().format('YYYY-MM-DD'),
     }
 }
```

这样赋值就会报上面的警告，这里使用了 moment 为什么还是报错，那看下文档：

![](images/Pasted%20image%2020230321152253.png)

要求的数据类型是 moment，那到底什么是 moment 类型？先看报错堆栈：

![](images/Pasted%20image%2020230321154117.png)

从下至上，vue 相关的不要管，从 index.js 开始点进去：

![](images/Pasted%20image%2020230321154234.png)

调用了一个 `checkValidate` 方法：

```js
export function checkValidate(componentName, value, propName, valueFormat) {
  const values = Array.isArray(value) ? value : [value];
  values.forEach(val => {
    if (!val) return;
    valueFormat &&
      warning(
        interopDefault(moment)(val, valueFormat).isValid(),
        componentName,
        `When set \`valueFormat\`, \`${propName}\` should provides invalidate string time. `,
      );
    !valueFormat &&
      warning(
        interopDefault(moment).isMoment(val) && val.isValid(),
        componentName,
        `\`${propName}\` provides invalidate moment time. If you want to set empty value, use \`null\` instead.`,
      );
  });
```

之后有调用了 warning:

```js
export default (valid, component, message = '') => {
  warning(valid, `[antdv: ${component}] ${message}`);
};

export function warning(valid, message) {
  // Support uglify
  if (process.env.NODE_ENV !== 'production' && !valid && console !== undefined) {
    console.error(`Warning: ${message}`);
  }
}
```

根据环境和 `valid` 的结果来判断是否输出报错信息，valid 就是下面的结果：

```js
interopDefault(moment).isMoment(val) && val.isValid()
```

isMoment 源码：

```js
function isMoment(obj) {
    return (
        obj instanceof Moment || (obj != null && obj._isAMomentObject != null)
    );
}
```

obj 是 Moment 的实例或带有 `_isAMomentObject` 自定义属性：

![](images/Pasted%20image%2020230321161758.png)

`_isAMomentObject` 是实例化 moment 时传入的配置：

![](images/Pasted%20image%2020230321164333.png)

```js
moment().format('YYYY-MM-DD')
```

根据类型定义：

![](images/Pasted%20image%2020230322095619.png)

返回的是字符串，那 `isMoment` 校验肯定不会通过所以报错，正确的赋值方式：

```js
 data(){
     return {
         dateTime: moment(),
     }
 }
```

大家有没有发现一个问题，我们调用的是 moment 函数，而不是通过 `new Moment()` 的方式怎么就返回了一个 Moment 的实例？

下面我们就要探究一下 moment 的源码：

![](images/Pasted%20image%2020230322110915.png)

根据 `package.json` 中的 main 字段找到入口文件：moment.js。

整体代码结构：（UMD 格式）

```js
;(function (global, factory) {  
    typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() 
    typeof define === 'function' && define.amd ? define(factory) :  
    global.moment = factory()  
}(this, (function () { 'use strict';
    // 代码
});
```

核心代码：

```js
;(function (global, factory) {  
    typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() 
    typeof define === 'function' && define.amd ? define(factory) :  
    global.moment = factory()  
}(this, (function () { 'use strict
    var hookCallback;
    
    function hooks() {  
        return hookCallback.apply(null, arguments);  
    }

    // This is done to register the method called with moment()  
    // without creating circular dependencies.  
    function setHookCallback(callback) {  
        hookCallback = callback;  
    }
    
    function createLocalOrUTC(input, format, locale, strict, isUTC) {  
        var c = {};  
      
        if (format === true || format === false) {  
            strict = format;  
            format = undefined;  
        }  
      
        if (locale === true || locale === false) {  
            strict = locale;  
            locale = undefined;  
        }  
      
        if (  
            (isObject(input) && isObjectEmpty(input)) ||  
            (isArray(input) && input.length === 0)  
        ) {  
            input = undefined;  
        }  
        // object construction must be done this way.  
        // https://github.com/moment/moment/issues/1423    c._isAMomentObject = true;  
        c._useUTC = c._isUTC = isUTC;  
        c._l = locale;  
        c._i = input;  
        c._f = format;  
        c._strict = strict;  
      
        return createFromConfig(c);  
    }
    
    function createFromConfig(config) {  
        var res = new Moment(checkOverflow(prepareConfig(config)));  
        if (res._nextDay) {  
            // Adding is smart enough around DST  
            res.add(1, 'd');  
            res._nextDay = undefined;  
        }  
        // 从这里返回 Moment 实例
        return res;  
    }

    function Moment(config) {  
        copyConfig(this, config);  
        this._d = new Date(config._d != null ? config._d.getTime() : NaN);  
        if (!this.isValid()) {  
            this._d = new Date(NaN);  
        }  
        // Prevent infinite loop in case updateOffset creates new moment  
        // objects.    if (updateInProgress === false) {  
            updateInProgress = true;  
            hooks.updateOffset(this);  
            updateInProgress = false;  
        }  
    }					  
    
    function createLocal(input, format, locale, strict) {  
        return createLocalOrUTC(input, format, locale, strict, false);  
    }					  
    
    hooks.version = '2.29.1';

    setHookCallback(createLocal);					  
                          
    return hooks;
});
```

执行流程：

![](images/Pasted%20image%2020230322151429.png)

参考：

1. [\[antdv: DatePicker\] `value` provides invalidate moment time. If you want to set empty value, use `null` instead. - 紫诺花开 - 博客园](https://www.cnblogs.com/theblogs/p/14616572.html)
2. [antd表单 datepicker赋值 日期格式化\_给ant-d datepicker赋值\_储储随记的博客-CSDN博客](https://blog.csdn.net/m0_46251434/article/details/115393086)
