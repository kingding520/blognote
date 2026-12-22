---
title: 类型转换
description: 文章摘要
date: 2026-12-22
category: "CPP"
tags: []
draft: false
---
# static_cast <new_type> (expression)
# dynamic_cast <new_type> (expression)
多态类型之间的安全向下转型（downcast）和交叉转型（crosscast），在运行时进行类型检查。
Derived* d = dynamic_cast<Derived*>(basePtr);
成功 → 返回指向 Derived 的指针
失败 → 返回 nullptr
### 向下转型
```cpp
class Base {
public:
    virtual ~Base() = default;   // 必须有虚函数
};

class Derived : public Base {
public:
    void foo() { std::cout << "Derived::foo\n"; }
};

void process(Base* b) {
    if (auto* d = dynamic_cast<Derived*>(b)) {
        d->foo();        // 安全调用
    } else {
        // b 实际不是 Derived
    }
}

```
### 交叉转型
```cpp
class A { virtual ~A() = default; };
class B { virtual ~B() = default; };
class C : public A, public B {};

B* b = new C;
A* a = dynamic_cast<A*>(b);   // 从 B* 转到 A*，合法
```
# reinterpret_cast <new_type> (expression)
听天由命
# const_cast <new_type> (expression)
去除const
