---
title: 虚函数
description: 文章摘要
date: 2026-12-22
category: "CPP"
tags: [继承与多态]
draft: false
---
普通成员函数根据编译时的类型选择调用版本。
这就是静态绑定。
```cpp
class Base {
public:
    void Print() {
        cout << "Base ";
    }
};

class Derived : public Base {
public:
    void Print() {
        cout << "Derived ";
    }
};
int main() {
    Base a;
    Derived b;

    Base* p;

    p = &a;
    p->Print();

    p = &b;
    p->Print();
}
```
两次都是Base，p始终是Base类指针
# 虚函数
```cpp
class Base {
public:
    virtual void Print() {
        cout << "Base ";
    }
};

class Derived : public Base {
public:
    void Print() override {
        cout << "Derived ";
    }
};
```
再次执行
Base Derived
这就是动态绑定
**普通函数看声明类型，虚函数看实际对象。**
```cpp

class A {
public:
    virtual void f() {
        cout << "A";
    }
};

class B : public A {
public:
    void f() override {
        cout << "B";
    }
};

int main() {
    B b;

    A a = b;
    A& r = b;
    A* p = &b;

    a.f();
    r.f();
    p->f();
}
```
| 语句 | 输出 | 原因 |
|---|---|---|
| `a.f()` | A | 发生对象切片 |
| `r.f()` | B | 引用绑定原来的 B 对象 |
| `p->f()` | B | 指针指向原来的 B 对象 |
# 重载、重写、影藏
参数列表，const不同，不能发生重写
```cpp
class A {
public:
    virtual void f() {
        cout << "A";
    }
};

class B : public A {
public:
    void f(int x) {
        cout << "B";
    }
};

int main() {
    B b;
    A* p = &b;

    p->f();
    b.f(1);
}
```
AB
```cpp
class A {
public:
    virtual void f() const {
        cout << "A";
    }
};

class B : public A {
public:
    void f() {
        cout << "B";
    }
};

int main() {
    B b;
    A& r = b;

    b.f();
    r.f();
}
```
BA
# 虚函数表与虚指针
| 名称 | 含义 |
|---|---|
| VTABLE | 虚函数表 |
| VPTR | 虚函数表指针 |

```cpp
class A {
public:
    virtual void f();
};

class B : public A {
public:
    void f() override;
};
```
A* p = new B;时
```
       p
       │
       ▼
┌──────────────┐
│    B 对象     │
│              │
│    VPTR ─────┼─────┐
│    数据成员   │     │
└──────────────┘     │
                     ▼
               ┌─────────────┐
               │  B的虚函数表 │
               ├─────────────┤
               │   B::f()    │
               └─────────────┘
```
执行 p->f() 时，可以通过对象中的虚表指针找到对应的虚函数实现。
# 构造函数和虚析构函数
| 函数类型 | 能否声明为虚函数 |
|---|:---:|
| 普通非静态成员函数 | ✅ |
| 析构函数 | ✅ |
| 构造函数 | ❌ |
| 静态成员函数 | ❌ |
| 全局函数 | ❌ |
| 普通非成员友元函数 | ❌ |
### 为什么析构函数需要是虚函数
```cpp
class A {
public:
    virtual ~A() {
        cout << "A";
    }
};

class B : public A {
public:
    ~B() override {
        cout << "B";
    }
};

int main() {
    A* p = new B;

    delete p;
}
```
BA
先调用派生类析构函数，再调用基类析构函数。
# 纯虚函数与抽象类
```cpp
class Shape {
public:
    virtual double area() const = 0;
};
```
### 存在尚未得到具体实现的纯虚函数的类称为抽象类。
抽象类不能直接创建对象。
```cpp
Shape s;       // 错误
Shape* p;      // 正确
```
```cpp
class Circle : public Shape {
private:
    double r;

public:
    Circle(double x) : r(x) {}

    double area() const override {
        return 3.14 * r * r;
    }
};
```
通过派生类实现纯虚函数
```cpp
class A {
public:
    virtual void f() = 0;
};

class B : public A {
};

class C : public B {
public:
    void f() override {
        cout << "C";
    }
};
A a;        // false
B b;        // false
C c;        // true
A* p;       // true
A* q = &c;  // true
```
- A 包含纯虚函数，是抽象类。
- B 没有实现纯虚函数，仍然是抽象类。
- C 实现了纯虚函数，可以创建对象。
```cpp
class A {
public:
    virtual void f() = 0;
    virtual void g() = 0;
};

class B : public A {
public:
    void f() override {
        cout << "B";
    }
};

int main() {
    B b;
}
```
不能编译，A仍是抽象类
