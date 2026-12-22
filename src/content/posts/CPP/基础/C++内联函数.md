---
title: 内联函数
description: 文章摘要
date: 2026-12-20
category: "CPP"
tags: [C++基础]
draft: false
---
对于一些函数体非常简单、调用频率很高的函数，我们希望尽量减少函数调用开销.
# 宏
```c
#define Square (x*x)
int main(){
    Square(1+2);
    return 0;
}
```
实际上直接替换
1+2*1+2
而非
(1+2)*(1+2)
故使用   
SQUARE(x) ((x)*(x))
```c
#define abs(a) ((a)<0 ? -(a):(a))
int m = -2;
int ret = abs(++m);
```
展开宏
ret = ((++m)<0 ? -(++m) : (++m));
m加了两次，m=0，ret=0
# inline
在调用函数的位置展开
```cpp
inline int add(int x,int y){
    return x+y;
}

```
## 重载
```cpp
inline int add(int a, int b)
{
    return a + b;
}

inline double add(double a, double b)
{
    return a + b;
}
```
- 函数体较小。
- 函数被频繁调用。
- 不是所有inline声明都会展开