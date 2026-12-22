---
title: 字符串
description: 文章摘要
date: 2026-12-22
category: "CPP"
tags: []
draft: false
---
# 初始化
```cpp
string s1;

string s2 = "Hello";

string s3("World");

string s4(s2);

string s5(5, 'A');

string s6(s2, 1, 3);

```
| 定义方式 | 内容 | 含义 |
|---|---|---|
| `string s1;` | `""` | 空字符串 |
| `string s2 = "Hello";` | Hello | 直接初始化字符串内容 |
| `string s3("World");` | World | 使用构造函数 |
| `string s4(s2);` | Hello | 拷贝构造 |
| `string s5(5,'A');` | AAAAA | 5个相同字符 |
| `string s6(s2,1,3);` | ell | 从下标1开始取3个字符 |

使用getline读取整行字符串
getline(cin, s);
cin读完后会留下'\n'
getline指定换行符
getline(cin, s, ',');
# 成员函数
- size()
- length()
二者功能相同
- empty()
判断为空
- clear()
- at()
按位置访问
- front()
- back()
首尾字符
- for(char &c :s)范围for循环
- append()链接
- pushb_ack()增加一个字符
- pop_back()弹出
- 关系运算符比较
- compare()返回小于0 s1小于s2
- substr(pos,len),pos开始读取下标，len总读取长度
- find从前往后查第一次出现字符串的下标
- insert(pos,s)在pos前插入s
- erase(pos,len)删除字符串
- replace(pos,len,str)