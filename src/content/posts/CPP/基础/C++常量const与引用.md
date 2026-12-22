---
title: 常量const、引用
description: 文章摘要
date: 2026-12-20
category: "CPP"
tags: [C++基础]
draft: false
---
# 常量
运行中值不能改变的量
const定义变量要初始化
```cpp
int n;
cin >> n;
const int N = n;
int a[N];
```
数组大小要在编译时确定
### 用“define”和用“const” 定义符号常量的本质区别：
用“＃define”定义的符号常量只在编译时完成宏替换（简单的字符串替换），在程序运行期间不占内存空间。
用“const”定义的符号常量在程序运行期间占据内存空间，只是用const来指明该内存空间的只读约束。
### 指针
const int *p:const修饰int，*p不能作为左值
int const *p:const修饰int，*p不能作为左值
int *const p:const修饰int*，p指针修饰
const int *const p:都不行
| 原对象 | 指针类型 | 是否允许 |
|---|---|---|
| `int a` | `int *p` | ✅ |
| `int a` | `const int *p` | ✅ |
| `const int a` | `int *p` | ❌ |
| `const int a` | `const int *p` | ✅ |
const int*p=&a
a本身可以修改，*p不能修改
### 重载
```cpp
void fun(int a);
void fun(const int a);
```
const不参与函数类型区分
```cpp
void fun(int *p);
void fun(const int *p);
```
因为一个参数指向普通整数，另一个参数指向只读整数，两种参数类型不同。可以构成重载
| 函数参数对比 | 能否构成重载 |const修饰对象|
|---|---|---|
| `int` 与 `const int` | ❌ |int|
| `int*` 与 `const int*` | ✅ |int|
| `int*` 与 `int* const` | ❌ |int*|
| `int&` 与 `const int&` | ✅ |int|
看const修饰的是否为相同

# 引用
引用必须先初始化
```cpp
int *P;
int a;
p=&a;

int b=10;
int &c=b;
```
### 常引用
```cpp
int a=10
const int&r=a;//不能修改r，可以修改a
```
常引用可以绑定常量
```cpp
const int &b=1;
```
生成临时对象，再将常引用绑定到这个临时对象。
```cpp
int a = 3;
int b = 5;
const int &r = a + b;
cout << r;
```
临时变量的生命周期会延长到该引用的生命周期结束
### 引用作为函数参数
- 值传递
形参的生命周期在调用的函数结束后结束，修改形参不会改变原变量
- 指针传递
传入地址，通过地址间接修改原变量，要修改指针则传入二级指针
- 引用传递
```cpp
void func(int &pnum)
{
    pnum++;
}
int main()
{
    int value = 5;

    func(value);

    cout << value;

    return 0;
}
```
在函数内可以修改外部的实参
### 常引用作为函数参数
fun(const int &a);
a作为只读引用，不能改变原对象的值
临时值可以绑定常引用
### 引用作为函数返回值
```cpp
int &fun(int &x){
    return x;
}
//返回类型是int &
int a=10;
fun(a)=50;
//a变为50，fun(a)返回的是a的引用，返回左值
```
```cpp
int &f(int *pint)
{
    return *pint;
}
//返回一个左值(*print)的int引用
int main()
{
    int a = 10, b;

    b = f(&a) * 5;//int *pint = &a;f(&a)就是a的别名

    f(&a) = 88;

    cout << b << " " << a;

    return 0;
}
```
b = f(&a) * 5;
f(&a) = 88;
相当于
b = a * 5;
a = 88;
返回后，被引用的变量生命周期不能结束否则引用失效
```cpp
int &fun()
{
    int a = 10;

    return a;
}//返回局部变量的引用
int &fun(int x)
{
    return x;
}//返回形参的引用
```
正解：返回绑定对象、全局变量、静态局部变量
```cpp
int &fun(int &x)
{
    return x;
}

int a = 10;
int &fun()
{
    return a;
}

int &fun()
{
    static int a = 10;

    return a;
}
```
### 指针和引用的区别
保存地址的对象	已有对象的别名
### 引用和函数重载结合
- 普通引用和常引用可以构成重载
```cpp
void fun(int &x)
{
    cout << "A";
}

void fun(const int &x)
{
    cout << "B";
}
```
- 二义性
```cpp
void fun(int x)
{
    cout << "A";
}

void fun(int &x)
{
    cout << "B";
}
```
## 练习题
```cpp
int &fun(int &x)
{
    return x;
}

int main()
{
    int a = 5;

    int &b = fun(a);

    fun(a) = 20;

    cout << a << " " << b;

    return 0;
}
```
fun(a)即a，b是a的引用
```cpp
int &f1()
{
    int a = 10;

    return a;
}

int &f2()
{
    static int a = 10;

    return a;
}

int &f3(int a)
{
    return a;
}

int &f4(int &a)
{
    return a;
}
```
返回值为引用时引用的对象不能在离开函数后生命周期结束
```cpp
int &func(int &x, int &y)
{
    if (x > y)
        return x;
    else
        return y;
}

int main()
{
    int a = 10;
    int b = 20;

    func(a, b) = 100;

    cout << a << " " << b << endl;

    func(a, b)++;

    cout << a << " " << b << endl;

    return 0;
}
```
```cpp
void show(int &x)
{
    cout << "A";
}

void show(const int &x)
{
    cout << "B";
}

int main()
{
    int a = 10;
    const int b = 20;

    show(a);//无二义性，a不是常变量
    show(b);//B，常引用绑定常变量
    show(30);//B常引用绑定临时变量
    show(a+b);//B

    return 0;
}
```
# 前置后置++
fun(++a)
先自增，重载传递修改后的a，传的是左值
fun(a++)
先传递a的值，是右值，a再自增
左值可以取地址