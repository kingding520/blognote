---
title: 文章标题
description: 文章摘要
date: 2026-12-22
category: "CPP"
tags: []
draft: true
---
```cpp
try {
    // 可能发生异常的代码

    throw 异常对象;
}
catch (异常类型 参数名) {
    // 处理异常的代码
}
```
1. 没有发生异常时，正常执行 try，跳过所有 catch。
2. 执行 throw 后，立即停止当前执行路径。
3. 寻找能够匹配异常类型的 catch。
4. 匹配成功后，执行对应的 catch。
5. 处理完成后，通常继续执行整个 try-catch 结构后面的语句。
6. 不会返回原来抛出异常的位置继续执行。
可以throw哪些异常值
```cpp
throw 10;                 // int

throw 3.14;               // double

throw 'A';                // char

throw "Error";            // const char*

throw string("Error");    // string

throw MyException();      // 自定义类对象

catch (int e)

catch (double e)

catch (char e)

catch (const char* e)

catch (const string& e)

catch (const MyException& e)
```
# 定义异常类
```cpp
class Error {
private:
    int code;

public:
    Error(int x) {
        code = x;
    }

    int getCode() const {
        return code;
    }
};
try{
    throw Error(404);
}catch(const Error &r){
    r.show();
}
```
const char* what() const noexcept override
| 部分 | 含义 |
|---|---|
| `const char*` | 返回错误信息字符串的指针 |
| `what()` | 标准异常类提供的虚函数 |
| `const` | 不修改当前对象的普通数据成员 |
| `noexcept` | 声明函数不会让异常向外传播 |
| `override` | 重写基类虚函数 |

常见异常类
| 异常类 | 含义 |
|---|---|
| `exception` | 标准异常体系的基类 |
| `runtime_error` | 运行时错误 |
| `logic_error` | 逻辑错误 |
| `invalid_argument` | 参数不合法 |
| `out_of_range` | 超出范围 |
| `bad_alloc` | 内存分配失败 |

# 多个catch匹配顺序与catch()
catch 不进行普通数值类型的自动转换
catch(...)万能异常处理器
无法提前缺异常值时使用，可以接受任何throw
```cpp
int main() {
    try {
        throw "Hello";
    }
    catch (int e) {
        cout << "A";
    }
    catch (double e) {
        cout << "B";
    }
    catch (...) {
        cout << "C";
    }
}
```
# 异常跨函数传递，栈展开
```cpp
void fun() {
    cout << "A";

    throw 10;

    cout << "B";
}

int main() {
    try {
        cout << "C";

        fun();

        cout << "D";
    }
    catch (int e) {
        cout << "E";
    }

    cout << "F";
}
```
异常在一个函数throw后被catch
main()
   ↓
fun1()
   ↓
fun2()
   ↓
fun3()
当fun3抛出异常，自己没有处理器，沿着调用关系往外找，在被接受结束生命周期后停止传播
fun3() 抛出异常
   ↑
fun2() 没有匹配的 catch
   ↑
fun1() 没有匹配的 catch
   ↑
main() 找到匹配的 catch
遇到异常后停止执行后半部分，处理成功后停止传播
# 异常处理与资源释放
```cpp
int main() {
    try {
        A a;

        throw 10;
    }
    catch (int e) {
        cout << "捕获异常";
    }
}
```
离开a的作用域自动析构a