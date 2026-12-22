---
title: 运算符重载
description: 文章摘要
date: 2026-12-22
category: "CPP"
tags: [继承与多态]
draft: false
---
# 成员函数重载运算符
```cpp
class Complex {
public:
    double re, im;

    Complex(double r = 0, double i = 0)
        : re(r), im(i) {}

    Complex operator+(const Complex& b) const {
        Complex temp;

        temp.re = re + b.re;
        temp.im = im + b.im;

        return temp;
    }
};
```
c = a + b;
c = a.operator+(b);
等价
# 使用友元函数重载运算符
```cpp
Complex(double r = 0, double i = 0);
Complex operator+(const Complex& b) const;
Complex a(1, 2);

a + 27;    // 正确
27 + a;    // 错误
```
使用友元函数
```cpp
class Complex {
private:
    double re, im;

public:
    Complex(double r = 0, double i = 0)
        : re(r), im(i) {}

    friend Complex operator+(
        const Complex& a,
        const Complex& b
    );
};

Complex operator+(
    const Complex& a,
    const Complex& b
) {
    return Complex(a.re + b.re,
                   a.im + b.im);
}
```
```cpp
| 对比 | 成员函数重载 | 非成员友元函数重载 |
|---|---|---|
| 单目运算符显式参数数量 | 0 | 1 |
| 双目运算符显式参数数量 | 1 | 2 |
| 是否有 this 指针 | 有 | 没有 |
| 能否访问类的私有成员 | 能 | 能 |
| `a+b` 的调用形式 | `a.operator+(b)` | `operator+(a,b)` |
| 左操作数能否进行上述隐式转换 | 不能 | 可以 |
```
## 输出运算符<<
```cpp
class Complex {
private:
    double re, im;

public:
    Complex(double r, double i)
        : re(r), im(i) {}

    friend ostream& operator<<(
        ostream& out,
        const Complex& obj
    ) {
        out << obj.re << "+"
            << obj.im << "i";

        return out;
    }
};
```
返回ostream& out为了连续输出
# 前置后置++
如何区分前置和后置
C++ 规定，后置自增的运算符重载函数需要增加一个 int 占位参数。
| 表达式 | 成员函数声明 |
|---|---|
| `++a` | `Counter& operator++()` |
| `a++` | `Counter operator++(int)` |
| `--a` | `Counter& operator--()` |
| `a--` | `Counter operator--(int)` |
### 前置自增
```cpp
Counter& operator++() {
    ++value;
    return *this;
}
```
先增加，再返回当前对象。
### 后置自增
```cpp
Counter operator++(int) {
    Counter temp = *this;
    ++value;
    return temp;
}
```

# 赋值运算符
A a;
A b = a;   // 拷贝构造
A c;
c = a;     // 赋值运算符
| 对比 | 拷贝构造函数 | 赋值运算符 |
|---|---|---|
| 对象是否已经存在 | 正在创建 | 已经存在 |
| 函数形式 | `A(const A& a)` | `A& operator=(const A& a)` |
| 典型语句 | `A b = a;` | `b = a;` |

深拷贝
```cpp
CString& operator=(const CString& obj) {
    if (this == &obj)
        return *this;

    char* temp = new char[obj.len];
    strcpy(temp, obj.buf);

    delete[] buf;

    buf = temp;
    len = obj.len;

    return *this;
}
```
