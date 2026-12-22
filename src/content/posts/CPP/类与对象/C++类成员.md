---
title: 类成员
description: 文章摘要
date: 2026-12-21
category: "CPP"
tags: [类与对象]
draft: false
---
# 对象数组
```cpp
Student s[3];
Student s[1].func();
```
访问数组对象的成员
### 初始化
对象数组的初始化过程，就是依次调用构造函数，对每一个数组元素进行初始化的过程。
构造顺序：
a[0] → a[1] → a[2]
析构顺序：
a[2] → a[1] → a[0]
# 静态成员
```cpp
class Student{
private:
    int a;
    static int count;
    static void show();
};
int Studetnt::count=0;
void Student::show(){};
```
类外声明不要带static
静态数据：一个类无论多少个对象，只有一个
没有对象也能访问静态成员
Student::count,当其为公有成员
静态数据成员不计入单个对象的大小。
静态成员函数不能直接访问非静态数据成员，但可以通过具体对象、对象指针或对象引用进行访问。
因为静态成员不需要对象，可能没有对象使用来访问我成员数据。
调用拷贝函数时也要count++，析构count--
# 常对象与常成员
对于非静态成员函数，即使函数内部没有修改任何数据，只要没有声明 const，就不能通过常对象调用。
### 常数据怎么初始化
进入构造函数函数体之前，数据成员已经进入初始化阶段。
```cpp
class Student
{
private:
    const int id;

public:
    Student(int i) : id(i)
    {
    }
};
```
```cpp
class Student{
private: static const int  a;
};
const int Studetn::a=0;
```
外部定义时要去掉static保留const
使用初始化列表
### 常成员函数
返回类型 函数名(参数列表) const;
常成员函数不能修改普通数据成员，常成员函数可以修改普通静态数据成员
常对象调用普通成员函数是**错误的**
```cpp
class Date{
private:
    int Y, M, D;
public:
    int year() const;
    int month() const;
    int day() const {return D;};
    int day(){return D++;};
    int AddYear(int i)
        {return Y+i; };
};
```
```cpp
int Date::month(){ return M; }
//错误：常成员函数实现不能缺少const
/*
int Data::month()const{return M;}
*/
int Date::year()const{ return Y++; }
//错误：常成员函数不能更新类的数据成员
Date const d1;
int j= d1.year();
//正确

int j=d1.AddYear(10);
//错误：常对象不能调用非常成员函数

Date d2;
int i=d2.year();
//正确，非常对象可以调用常成员函数

d2.day();
//正确，非常对象可以调用非常成员函数
```
# 友元
```cpp
class Students{
private: 
    int score;
public:
    Student(int s)
    {
        score =s;
    }
    friend void display(Student){
        cout<<s.score;
    }
};
```
### 友元函数不是类的成员
friend声明的非友元函数后可以直接访问该类的私有与保护成员。但不能改变
体内声明
体外定义
### 友元类
```cpp
class X
{
private:
    int x;

    friend class Y;
};
class Y{

};
```
Y中的所有函数都能访问X

# 类的组合
一个类里有别的类的对象
```cpp
class A
{
private:
    int x;
};

class B
{
private:
    A a;

    int y;
};
```
### 子类对象的初始化
- 有默认构造函数
```cpp
class A
{
public:
    A()
    {
        cout << "A";
    }
};

class B
{
private:
    A a;

public:
    B()
    {
        cout << "B";
    }
};
```
B():a()
- 无默认构造函数，自定义了一个
```cpp
class A
{
public:
    A(int n)
    {
        cout << n;
    }
};
class B
{
private:
    A a;

public:
    B()
    {
        cout << "B";
    }
};
```
执行B b报错，创建B对象时需要先创建A类型的成员对象a
使用初始化列表
### 成员对象的析构
构造时先构造成员对象，再执行整体对象的构造函数体；析构时先执行整体对象的析构函数体，再逆序析构成员对象。