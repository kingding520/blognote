---
title: 模板
description: 文章摘要
date: 2026-12-22
category: "CPP"
tags: []
draft: false
---
# 模板定义与实例化
```cpp
template<typename T>
T Max(T a,T b){
    return a>b?a:b;
}
```
# 类模板与多模板参数
```cpp
template <class T>
class Box{
    T value;
public:
    Box(T v):value(v){

    }
    T get();
};
template <class T>
T Box<T>::get(){
    //类外定义
}
Box<int> a(10);
```
| 部分 | 含义 |
|---|---|
| `Box` | 类模板名称 |
| `<int>` | 指定模板参数 T 为 int |
| `Box<int>` | 实例化得到的具体类类型 |
| `a` | 对象名称 |
| `(10)` | 传递给构造函数的参数 |
### 多模板
```cpp
template <class T1, class T2>
class Student {
private:
    T1 name;
    T2 score;

public:
    Student(T1 n, T2 s=int) {
        name = n;
        score = s;
    }

    void show() {
        cout << name << " " << score;
    }
};
```
### 非类型模板参数
```cpp
template <class T, int N>
class Array {
private:
    T data[N];

public:
    int size() {
        return N;
    }
};
```
n 的值在程序运行时才能确定，而这里的非类型模板实参需要在编译时确定。
### 显式指定模板实参
Add<double>(3, 4.5);
告诉编译器3是double
```cpp
template <class T>
T Add(T a, T b) {
    return a + b;
}

int main() {
    double result = Add(3, 4.5);
    //编译器无法知道用哪个类型，推导失败
    cout << result;
}
```
使用多个模板解决推导问题
```cpp
template <class T1,class T2>
T Add(T1 a, T2 b) {
    return a + b;
}
```
### 显式实例化
```cpp
template <class T>
T fun(T a) {
    cout << "A";
    return a;
}

template int fun<int>(int);
template double fun<double>(double);

int main() {
    fun(10);
}
```
```cpp
template <class T>
T getValue() {
    return 10;
}

int main() {
    int a = getValue<int>();

    cout << a;
}
```
### 普通函数与模板函数优先度
精确匹配用普通函数
需要类型转换才能使用普通函数时转向模板，模板不需要类型装换
