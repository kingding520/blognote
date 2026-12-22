---
title: 类的构造
description: 文章摘要
date: 2026-12-21
category: "CPP"
tags: [类与对象]
draft: false
---
# this指针
对象共用一个成员函数
this指针指向正在被成员函数操作的对象
```cpp
class Counter
{
private:
    int value;

public:
    void setValue(int v)
    {
        value = v;
    }
};
Counter obj1;
Counter obj2；
obj1.setValue(1);//setValue的this指针指向obj1
```
相当于this->value=v
### 成员变量与形参同名
```cpp
class Counter
{
private:
    int value;

public:
    void setValue(int value)
    {
        value = value;
    }
};
```
形参=形参，成员变量没变，形参会隐藏同名的数据成员。
### 静态成员函数没有this指针
```cpp
class Test
{
private:
    int x;

public:
    static void fun()
    {
        this->x = 10;    // 错误
    }
};
```
因为静态成员函数属于类，可以不依赖具体对象进行调用。
this 指针不可以由程序员重新赋值。
# 构造函数
初始化变量
```cpp
class Student{
private:
    Student(){
        //无返回值
    }
}
```
- 赋值语句
```cpp
Student(int x,int y){
    a=x;
    b=y;
}
```
- 成员初始化列表
Student(int x,int y): a(x),b(y){

}
为什么要用初始化列表：
有些数据成员无法通过构造函数赋值完成初始化
const，引用成员，没有课用默认构造函数的对象成员
初始化列表顺序按声明顺序
- explicit构造
Clock clock2();是一个函数声明，函数名为clock2，返回类型为Clock
Clock clock2{};可以
### 构造函数的重载
带默认值的重载，二义性
### 默认构造函数的重载
缺省函数，无参数或都带默认值
```cpp
Student(int n);//自定义
Student();//默认构造函数
Student()=default;//显示要求生成默认构造函数
```
# 析构函数
销毁对象
```cpp
~Student()
```
同一作用域销毁顺序先进后出，栈
### 动态对象的析构
```cpp
int main()
{
    Test *p = new Test(1);

    delete p;

    return 0;
}
```
要主动delete，不然不会调用析构函数
```cpp
class Test
{
private:
    int *p;

public:
    Test()
    {
        p = new int[10];
    }
};
```
没有主动释放成员的动态内存
```cpp
~Test(){
    delete[] p;
}
```
```cpp
Test global(1);

void fun()
{
    static Test a(2);

    Test b(3);
}

int main()
{
    Test c(4);

    fun();

    {
        Test d(5);

        Test *p = new Test(6);

        delete p;
    }

    fun();

    Test e(7);

    return 0;
}
```
构造:1->4->2->3->5->6->3->7
销毁:3->6->5->3->7->2->2->4->1
构造时：global → 静态局部对象 a，故销毁时先静态局部变量再全局
