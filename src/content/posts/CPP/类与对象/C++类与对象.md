---
title: 类与对象
description: 文章摘要
date: 2026-12-21
category: "CPP"
tags: [类与对象]
draft: false
---
# 类与对象
数据抽象(数据成员)+行为抽象(函数成员)
类->一个对象
### 内存大小
```cpp
class Test{
int a;
int b;
void show();
};
```
sizeof(Test)为8
对象共同使用成员函数
因此，无论创建多少个对象，都不需要为每个对象重复存储一份普通成员函数代码。
## 访问控制
关键字public,private,protected
- 在类声明之内称为类内。
- 在类声明之外称为类外。
| 关键字 | 中文名称 | 基本含义 |
|---|---|---|
| public | 公有成员 | 类内、类外均可访问 |
| private | 私有成员 | 普通类外代码不能直接访问 |
| protected | 保护成员 | 普通类外代码不能直接访问，派生类可按规则访问 |
- 使用 class 定义类时默认访问权限为 private。
- 使用 struct 定义时默认访问权限为 public。
本类成员函数可以访问本类的私有成员。
## 成员函数
类内实现：直接写函数体,	类内定义通常隐式具有 inline 属性
类内声明：类外使用::定义
```
返回值类型 类名::成员函数名(形参列表)
{
    函数体
}
```
## 访问成员
```cpp
class T{
public:
    func();
    int x;
private:
    int a;
};
T*p =new T;
T->func();
T->x=1;
(*T).func();
```
