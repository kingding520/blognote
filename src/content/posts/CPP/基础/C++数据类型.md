---
title: 数据类型
description: 基础
date: 2026-11-18
category: "CPP"
tags: [C++基础]
draft: false
---
# 输入输出流
### cin
cin输入一个存储数据的对象
cin读取数据自动跳过空白字符
```cpp
char str[20];
cin>>str;
```
输入Hello World只会读入Hello
```
cin.getline(str,32);
```
遇到空格仍会读取，遇到换行结束并取走换行符
```cpp
int a;
char b;
char c[20];
cin>>a>>b>>c;
```
输入12345hello world
a读取12345
b是字符读取h
c读取ello到空格停止
```cpp
for(int i=0;i<n;++i)
{
    for(int j=0;i<n-i;++j)
    {
        if(a[j]>a[j+1])
        {
            int temp=a[j];
            a[j]=a[j+1];
            a[j+1]=temp;
        }
    }
}
```
# 数据类型
## 基本类型
| 数据类型 | 关键字 | 常见字节数 | 用途 |
|---|---|---:|---|
| 字符型 | `char` | 1 | 存储字符 |
| 短整型 | `short` | 2 | 存储较小整数 |
| 整型 | `int` | 4 | 存储整数 |
| 长整型 | `long` | 4 | 存储整数 |
| 长长整型 | `long long` | 8 | 存储较大整数 |
| 单精度浮点型 | `float` | 4 | 存储小数 |
| 双精度浮点型 | `double` | 8 | 存储精度较高的小数 |
| 逻辑型 | `bool` | 1 | 存储真假 |
### 无符号
cpp没有
unsigned float
unsigned double
| 类型 | 取值范围 |
|---|---|
| `signed char` | -128～127 |
| `unsigned char` | 0～255 |
模256，一个字节8个比特
### bool
bool：零为假，其余为真，'0',0,'\n'
使用关系运算符
```cpp
bool result =a>b;
cout<<(a>b);
//<<运算优先级高于<
```
```cpp
int a = 0;
int b = 5;
bool c = a && ++b;
cout << a << " " << b << " " << c;
```
&&运算符两个条件都要成立，左边为假就++b没有执行
| 表达式 | 右边是否执行 |
|---|---|
| `0 && ++b` | 不执行 |
| `1 && ++b` | 执行 |
| `0 \|\| ++b` | 执行 |
| `1 \|\| ++b` | 不执行 |
## 类型转换
隐式类型转换与显示（强制）转换
### 隐式转换
          long double
               ↑
            double
               ↑
             float
               ↑
          long long
               ↑
             long
               ↑
              int
            ↗  ↑  ↖
         char short bool

计算过程、赋值，向高级转换
```cpp
int a = 5, b = 2;
double c = a / b;
cout << c;
```
输出2，第一步整除就得到2了
### 强制类型转换
```cpp
double c = (double)a / b;
double c = static_cast<double>(a) / b;
double c =a * 1.0 / b;
```
想要保留除法产生的小数，就必须在除法执行之前完成转换。

'0' = 48
'A' = 65
'a' = 97
## 构造类型
### 枚举
```cpp
enum food{
    apple=0,
    rice=1,
    buffer=2
}
```
### 数组
```cpp
sizeof(a)/sizeof(a[0]);
```
### 结构体
```cpp
struct students{
    char name[16];
    int age;
    double scores;
};
students s={"wangjing",20,100};
```
### 联合
```cpp
union value{
    int i;
    int *p
};
```
### 引用
```cpp
int &b=a;
```
别称
必须初始化，不能空引用
### 类
```cpp
class clock{
private:
    int hour;
    int minute;
    int second;
public:
    void show(){
        cout<<hour<<":"<<minute<<":"<<second;
    }
};
```