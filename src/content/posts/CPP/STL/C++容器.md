---
title: 容器
description: 文章摘要
date: 2026-12-22
category: "CPP"
tags: []
draft: true
---
# map

insert
emplace
erase
# vector
```cpp
#include <vector>

std::vector<int> v = {1, 2, 3};

// 容量相关
v.size();        // 元素个数
v.capacity();    // 已分配容量
v.empty();       // 是否为空
v.reserve(100);  // 预留容量，不改变 size
v.shrink_to_fit(); // 请求释放多余容量（非强制）

// 访问
v[0];            // 不检查边界
v.at(0);         // 检查边界，越界抛 std::out_of_range
v.front(); v.back();

// 修改
v.push_back(4);
v.emplace_back(5);   // 原地构造，比 push_back 更高效
v.pop_back();
v.insert(v.begin() + 1, 99);
v.erase(v.begin() + 1);
v.clear();

// 扩容
v.resize(10);        // 新元素值初始化为 0
v.resize(10, -1);    // 新元素为 -1
```
# iterator
```cpp
v.begin();        // 指向首元素
v.end();          // 指向"尾后"（最后一个元素的下一个位置）
v.cbegin();       // const_iterator（只读）
v.cend();
v.rbegin();       // 反向迭代器，指向最后一个元素
v.rend();         // 反向尾后
v.crbegin(); v.crend();
for (auto it = v.rbegin(); it != v.rend(); ++it) {
    std::cout << *it << ' ';   // 从后往前
}
```
### 迭代器失效
vector 重新分配内存或移动元素后，原有的迭代器、指针、引用都可能失效。继续使用失效迭代器是未定义行为（UB）
```cpp
for (auto it = v.begin(); it != v.end(); ) {
    if (*it % 2 == 0)
        it = v.erase(it);     // erase 返回下一个有效迭代器
    else
        ++it;
}
```