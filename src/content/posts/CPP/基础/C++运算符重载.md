---
title: 运算符重载
description: 文章摘要
date: 2026-12-20
category: "CPP"
tags: [C++基础]
draft: false
---
# 运算符重载
## 参数列表不同，函数名想通
在同一作用域中，允许定义多个**函数名**相同、**形参列表**不同的函数，这种现象称为函数重载。调用时，编译器根据实参进行最佳匹配。
```cpp
int add(int x,int y);
double add(int x,double y);
double add(double x,int x);
```
不可以
- 仅形参名、返回值类型、函数体内容不同
- 传递参数的顶层const不同
- 二义性，(1,1.5)实参到底是(double,double)还是(int,double)
```cpp
void fun(int a);
void fun(const int a);
```
## 二义性
```cpp
void show(int x);
void show(float x);
```
double 到 int 和 double 到 float 都属于标准转换，重载决议无法判断哪个更优，因此二义。
show(10.0);	二义性，编译错误

## 如何选择优先级高

① 精确匹配
      ↓
② 类型提升（bool->int）
      ↓
③ 一般类型转换（3.99->3）
## 带默认形参的函数
```cpp
int add(int x=6, int y=5){ return x+y;}
```
默认形参值必须按照从右向左的顺序声明。在有默认值的形参右边，不能出现无默认值的形参。
```cpp
int add(int x=5, int y=6,int z=7){…}//正确
int add(int x, int y=6,int z=7){…}//正确
int add(int x=5, int y=6,int z){…}//不正确
int add(int x=5, int y,int z=7){ …}//不正确
```
```cpp
void fun(int a, int b, int c = 3, int d = 4);
fun(1);           // 错误
fun(1,2);         // 正确
fun(1,2,3);       // 正确
fun(1,2,3,4);     // 正确
```
- 最少需要提供 2 个实参。
- 最多可以提供 4 个实参。
### 声明和定义重复提供默认值是不行的
在声明处提供
```cpp
int add(int x = 5, int y = 6);
int add(int x = 5, int y = 6)
{
    return x + y;
}
```
### 虽然在后面的函数定义中提供了默认值，但是对于前面的调用已经太晚了。
```cpp
int add(int x, int y);

int main()
{
    cout << add();

    return 0;
}
int add(int x = 5, int y = 6)
{
    return x + y;
}
```
## 重载与默认值
```cpp
int add(int x, int y)
{
    return x + y;
}

int add(int x, int y, int z = 2)
{
    return x + y + z;
}

int main()
{
    int ret;

    ret = add(10, 20);

    return 0;
}
```
出现两种都符号的就不能编译成功
```cpp
void fun(int a)
{
    cout << "A";
}

void fun(double a, int b = 10)
{
    cout << "B";
}
```
精确匹配int，可以
