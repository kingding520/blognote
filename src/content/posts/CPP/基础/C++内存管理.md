---
title: 内存管理
description: 文章摘要
date: 2026-11-18
category: "CPP"
tags: [C++基础]
draft: false
---
# new、delete
## 单独内存
### 初始化
```cpp
int *p=new int(100);
//初始化值为100
int a=10;
int *p=new int(a);
delete p;
p=nullptr;
```
### 释放空间
```cpp
int *p,value;
p=&value;
delete p;
//delete要释放new分配空间
int *p;
delete p;

int *p= new int(10);
delete p;
delete p;
//双重释放
int *p=nullptrl
delete p;
//安全，对空指针释放是安全的
```
```cpp
int *p=new int(10);
delete p;
p=new int(10);
delete p;
//正确
```
### p 和 q 指向同一个 int 对象，不是两个独立对象。
```cpp
int *p = new int(10);
int *q = p;
*q = 20;
cout << *p << endl;
cout << *q << endl;
delete p;
```
pq两个指针指向同一个*p变量，只释放一次内存
## 连续空间
```cpp
int *p = new int[10];       // 常量
int *q = new int[n];        // 变量
int *r = new int[n+5];      // 表达式

delete[] p;
delete[] q;
delete[] r;
```
### 初始化
```cpp
int *p= new int[5]{1,2};//[1,2,0,0,0]
```
```cpp
int a[10];
int *p = new int[10];
cout << sizeof(a) << endl;//40
cout << sizeof(p) << endl;//8
cout << sizeof(*p) << endl;//4
cout << sizeof(p[0]) << endl;//4
```

### 释放
```cpp
int *p = new int[5];
p++;
delete[] p;
```
必须从首地址释放

```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main()
{
    int n;
    cin >> n;
    // 第一步：动态申请空间
    int *p = new int[n];
    // 设置随机数种子
    srand(static_cast<unsigned int>(time(nullptr)));
    // 第二步：随机初始化数组
    for (int i = 0; i < n; i++)
    {
        p[i] = rand() % n;
        cout << p[i] << " ";
    }
    cout << endl;
    // 第三步：寻找最大值和最小值
    int maxValue = p[0];
    int minValue = p[0];
    for (int i = 1; i < n; i++)
    {
        if (p[i] > maxValue)
        {
            maxValue = p[i];
        }

        if (p[i] < minValue)
        {
            minValue = p[i];
        }
    }
    // 输出结果
    cout << "最大值：" << maxValue << endl;
    cout << "最小值：" << minValue << endl;
    // 第四步：释放空间
    delete[] p;
    p = nullptr;
    return 0;
}
```
### 其它
取余
| 目标范围 | 写法 |
|---|---|
| `[0,9]` | `rand()%10` |
| `[0,99]` | `rand()%100` |
| `[1,10]` | `rand()%10+1` |
| `[1,100]` | `rand()%100+1` |
| `[10,20]` | `rand()%11+10` |
| `[0,n-1]` | `rand()%n` |
| `[1,n]` | `rand()%n+1` |
++高于*