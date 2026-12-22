---
title: 拷贝构造
description: 文章摘要
date: 2026-12-21
category: "CPP"
tags: [类与对象]
draft: false
---
# 拷贝构造函数
复制信息，申请新空间，复制数据
拷贝构造函数可以有多个重载版本；但隐式生成的拷贝构造函数至多一个。实际拷贝对象时由重载决议选择一个
```cpp
Student(const Student &s){
    age=s.age;
    score=s.score;
}

```
拷贝构造函数是公有
参数要是引用
Test b = a;
      ↓
调用拷贝构造函数
      ↓
需要创建形参对象 obj
      ↓
创建 obj 需要调用拷贝构造函数
      ↓
又需要创建新的形参对象
      ↓
再次调用拷贝构造函数
      ↓
……
拷贝构造缺省函数：它按照成员逐个复制对应的数据。
### 深、浅拷贝
浅拷贝是直接复制对应的数据
- 修改数据相互影响
对于一个char*，只复制存储地址，没有创造一个新的数组空间
a=b则修改b的char*也会修改a的
- 重复释放
### 调用拷贝构造
```cpp
Student(const Student &s){

}
Student a;
Student b=a;
Student c(a);
```
### 函数参数为对象
此时会创建形参副本，调用拷贝构造，离开函数析构

### 函数返回对象
```c
Test fun(Test obj){
    return obj;
}
Test a;
Test b=fun(a);
```
① 调用 func(a)
      ↓
使用 a 初始化形参 obj

② 执行 return obj
      ↓
使用 obj 初始化返回的临时对象

③ Counter b = func(a)
      ↓
使用返回的临时对象初始化 a
共3次拷贝构造，销毁一次形参
如果传入引用，则会修改a
**看到 Student s 想到对象副本，看到 Student *s 想到对象地址，看到 Student &s 想到对象别名。**