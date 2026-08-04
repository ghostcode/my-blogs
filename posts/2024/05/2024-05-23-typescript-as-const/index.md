---
title: "TypeScript - as const"
date: 2024-05-23
categories: 
  - "frontend"
  - "tech"
tags: 
  - "typescript"
---

# TypeScript - as const

![1716476306](images/1716476306.png)

在 TypeScript 中，`as const` 是一种类型断言的用法，它用于告诉编译器将某个位置的类型视为一个常量（`const`）类型。这在 TypeScript 的类型守卫和类型细化中非常有用，尤其是在处理字面量类型或确保某个位置的值不会被修改时。

### 基本用法

当你使用 `as const` 时，你告诉 TypeScript 编译器，某个位置的值是常量，不应该被重新赋值。

```typescript
const config = {
  apiEndpoint: "https://api.example.com",
  timeout: 5000,
} as const;

// 下面的代码将导致 TypeScript 编译错误，因为根据 as const，config 被视为只读的
// config.apiEndpoint = "https://new-api.example.com";
```

在这个例子中，`config` 对象被断言为 `as const`，这意味着它的属性 `apiEndpoint` 和 `timeout` 被推断为只读属性。

### 在类型守卫中使用

`as const` 在类型守卫中特别有用，因为它可以帮助确保某个位置的值是字面量类型。

```typescript
function isStringLiteral(value: any): value is string {
  return typeof value === "string" && value !== __VUE_OPTIONS_API__;
}

function processValue(value: string | number | boolean) {
  if (isStringLiteral(value)) {
    // 在这个块内，TypeScript 知道 value 是一个字符串字面量
    value.toLowerCase(); // 没有错误
  }
}
```

### 在泛型中使用

`as const` 也可以与泛型结合使用，以确保泛型参数是常量类型。

```typescript
type Constify<T> = T extends object ? { [K in keyof T]: T[K] as const } : T;

const config = {
  apiEndpoint: "https://api.example.com",
  timeout: 5000,
} as Constify<typeof config>;

// 同上，这将导致编译错误
// config.apiEndpoint = "https://new-api.example.com";
```

在这个例子中，`Constify` 泛型确保了 `config` 对象的每个属性都被推断为常量。

### 使用 `as const` 的好处

- **类型安全性**：`as const` 增加了代码的类型安全性，因为它确保了值不会被意外修改。
- **类型推断**：它帮助 TypeScript 编译器更准确地推断类型，尤其是在处理对象和数组字面量时。
- **类型守卫**：在使用类型守卫时，`as const` 可以帮助编译器理解某个位置的值是不可变的。

`as const` 是 TypeScript 中一个相对较新的功能，它在 TypeScript 3.4 及更高版本中可用。通过使用 `as const`，你可以编写出更安全、更可预测的类型代码。

`as const` 是 TypeScript 中的一种类型断言语法，用于将表达式断言为只读（readonly）的字面量类型。它的主要作用是告诉 TypeScript 编译器，某个表达式应该被视为一个不可变的常量值，而不是可变的变量。

### 示例：

```typescript
const person = {
  name: 'Alice',
  age: 30,
} as const;

// person 变量被断言为只读的字面量类型
// 因此，尝试修改其属性会导致编译错误
// person.name = 'Bob'; // Error: Cannot assign to 'name' because it is a read-only property
// person.age = 31; // Error: Cannot assign to 'age' because it is a read-only property

console.log(person); // Output: { name: 'Alice', age: 30 }
```

在这个示例中，`person` 被断言为只读的字面量类型，所以我们无法修改它的属性。这个特性对于确保一些常量值在程序中不被意外修改非常有用。

### 用途：

1. **常量对象：** 将对象字面量断言为只读的字面量类型，以确保它们在后续代码中不被修改。
    
2. **常量数组：** 将数组字面量断言为只读的字面量类型，以确保数组元素不被修改。
    
3. **字符串字面量类型：** 将字符串字面量断言为只读的字面量类型，以确保它们的值在程序中不被修改。
    

### 注意事项：

- `as const` 断言只适用于字面量类型（例如对象字面量、数组字面量、字符串字面量等），对于其他表达式不起作用。
- 使用 `as const` 断言可能会导致代码更加严格，但也会降低灵活性。确保在必要的情况下使用它。

总的来说，`as const` 是一种在 TypeScript 中用于确保常量值不被修改的机制，特别适用于确保对象、数组和字符串字面量的不可变性。
