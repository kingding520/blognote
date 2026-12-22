---
title: 新特性
description: 文章摘要
date: 2026-12-22
category: "CPP"
tags: []
draft: true
---
# auto
auto定义的变量一定要有初始值
auto 默认不推导出引用；要引用需写 auto& / auto&&。
```cpp
int i = 0;
const int* pc = &ci;  // 底层 const

auto p1 = pc;         // const int*：底层 const 保留
int* const cp = &i;   // 顶层 const

auto p2 = cp;         // int*：顶层 const 被忽略
auto* p3 = cp;        // int*
```
# for
for(:)