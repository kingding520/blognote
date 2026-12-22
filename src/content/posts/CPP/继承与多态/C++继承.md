---
title: 继承
description: 文章摘要
date: 2026-12-22
category: "CPP"
tags: [继承与多态]
draft: false
---
# 基类与派生类
```cpp
class Animal{
public:
    void eat() {
        cout << "吃饭" << endl;
    }

    void sleep() {
        cout << "睡觉" << endl;
    }
};
class Dog : public Animal{
    void bark(){
        cout<<"叫叫叫"<<endl;
    }
}
Dog d;
d.eat();
d.bark();
```
| 名称 | 含义 | 对应例子 |
|---|---|---|
| 基类（父类） | 已经存在的类 | Animal |
| 派生类（子类） | 继承其他类的类 | Dog |
| 继承 | 获得基类已有的特性 | eat、sleep |
| 派生 | 在原有基础上扩充功能 | bark |

# 继承方式
| 访问权限 | 本类内部 | 派生类内部 | 普通类外代码 |
|---|:---:|:---:|:---:|
| public 公有 | ✅ | ✅ | ✅ |
| protected 保护 | ✅ | ✅ | ❌ |
| private 私有 | ✅ | ❌ | ❌ |

| 基类原来的成员权限 | public 继承 | protected 继承 | private 继承 |
|---|---|---|---|
| public | public | protected | private |
| protected | protected | protected | private |
| private | 不可直接访问 | 不可直接访问 | 不可直接访问 |

public:父子外
protected：父子
private：父
protected:派生类对象能访问，不能通过基类对象访问，类外不能直接访问基类成员
基类 private 成员：无论哪种继承，派生类都不能直接访问。
外部通过派生类对象访问：只有“基类 public 成员 + public 继承”这一种情况可以；其他情况外部都不可访问。
```cpp
class B {
public:
    int pub = 1;
protected:
    int prot = 2;
private:
    int priv = 3;
public:
    int getPriv() { return priv; }   // 间接访问 private 成员
};

class D_pub : public B {
public:
    void in() {
        pub = 10;        // ✅
        prot = 20;       // ✅
        // priv = 30;    // ❌ 基类 private 不能直接访问
        getPriv();       // ✅ 间接访问
    }
};

class D_prot : protected B {
public:
    void in() {
        pub = 10;        // ✅ 在 D_prot 中变成 protected
        prot = 20;       // ✅
        // priv = 30;    // ❌
        getPriv();       // ✅
    }
};

class D_priv : private B {
public:
    void in() {
        pub = 10;        // ✅ 在 D_priv 中变成 private
        prot = 20;       // ✅ 在 D_priv 中变成 private
        // priv = 30;    // ❌
        getPriv();       // ✅
    }
};

void outside() {
    D_pub a;
    a.pub = 1;           // ✅
    // a.prot = 1;       // ❌
    // a.priv = 1;       // ❌
    a.getPriv();         // ✅ public 继承后 getPriv 仍是 public

    D_prot b;
    // b.pub = 1;        // ❌ 已变 protected
    // b.prot = 1;       // ❌
    // b.getPriv();      // ❌ 已变 protected

    D_priv c;
    // c.pub = 1;        // ❌ 已变 private
    // c.prot = 1;       // ❌
    // c.getPriv();      // ❌ 已变 private
}
```
# 同名成员
基类与派生类存在同名成员
```cpp
class A{
public:
    int x=10;

};
class B:public A{
public:
    int x=20;
}
```
b.x为20，b.A::x为10
# 赋值兼容规则
所有的狗都是动物，但并非所有动物都是狗。
**所有的子类对象都是基类的对象**
```cpp
class Animal {};
class Dog : public Animal {};

Animal a;
Dog d;

a = d;             // 对象赋值

Animal &r = d;     // 基类引用

Animal *p = &d;    // 基类指针
```
| 写法 | 是否正确 |
|---|:---:|
| `a = d;` | ✅ |
| `d = a;` | ❌ |
| `Animal &r = d;` | ✅ |
| `Animal *p = &d;` | ✅ |
| `Dog *p = &a;` | ❌ |
### 对象切片
```cpp
class A {
public:
    int x = 10;
};

class B : public A {
public:
    int y = 20;
};
```
```
B b;
A a = b;

原来的 b             复制得到的 a
┌──────────┐         ┌──────────┐
│ x = 10   │ ──────→ │ x = 10   │
├──────────┤         └──────────┘
│ y = 20   │
└──────────┘
a 只获得了 b 中属于基类的部分。
```
### 同名调用哪个
```cpp
class Animal {
public:
    void eat() {
        cout << "Animal ";
    }
};

class Dog : public Animal {
public:
    void eat() {
        cout << "Dog ";
    }
};

int main() {
    Animal a;
    Dog d;

    d.eat();

    a = d;
    a.eat();

    Animal &r = d;
    r.eat();

    Animal *p = &d;
    p->eat();
}
```
Dog Animal Animal Animal
# 单继承的构造与析构
① 基类构造函数
        ↓
② 成员对象构造函数
        ↓
③ 派生类构造函数体
```cpp
class A {
public:
    A()  { cout << "A"; }
    ~A() { cout << "a"; }
};

class B : public A {
public:
    B()  { cout << "B"; }
    ~B() { cout << "b"; }
};

int main() {
    B obj;
}
```
ABba
```cpp
class A {
public:
    A()  { cout << "A"; }
    ~A() { cout << "a"; }
};

class B {
public:
    B()  { cout << "B"; }
    ~B() { cout << "b"; }
};

class C : public A {
    B obj;
public:
    C()  { cout << "C"; }
    ~C() { cout << "c"; }
};

int main() {
    C c;
}
```
ABCcba
```cpp
class A {
public:
    A(int x) {}
};

class B : public A {
public:
    B(int y) {
        cout << y;
    }
};
```
错误，A无参数构造函数
# 多继承
一个派生类有多个继承
```
    A       B
     \     /
      \   /
        C
```
```cpp
class A {};
class B {};
class C : public B, public A {};
```
class C : public B, public A
因为 B 写在前面，所以首先构造 B。即使初始化列表先A也不会改变顺序
### 二义性
```cpp
class A {
public:
    int x = 10;
};

class B {
public:
    int x = 20;
};

class C : public A, public B {};

int main() {
    C c;

    cout << c.x;       // ①
    cout << c.A::x;    // ②
    cout << c.B::x;    // ③
}
```
①编译错误，②输出10，③输出20。
# 菱形继承与虚继承
```
          A
        /   \
       B     C
        \   /
          D
```
```cpp
class A {
public:
    int x;
};

class B : public A {};

class C : public A {};

class D : public B, public C {};
```
d.B::x = 10;
d.C::x = 20;
直接写
d.x = 10;
d.A::x = 10;
会产生二义性
# 虚继承
```cpp
class A {
public:
    int x;
};

class B : virtual public A {};
class C : virtual public A {};
class D : public B, public C {};
```
```
D 对象
├── B ──┐
│       ├── 共享的 A（只有一个 x）
└── C ──┘
```
现在 B 和 C 共享同一份 A。
d.B::x = 10;
d.C::x = 20;
x现在是20
### 虚继承的构造析构
- 虚基类的构造函数在非虚基类之前调用
- 若同一层有多个虚基类则按次序构造
- 虚基类由非虚基类派生，则先调用基类，再调用派生类
- 中间派生类不再重复构造虚基类；最后才构造自身。
```cpp
class base{…};
class base2{…};
class level1 : public base2, vitrual public base{…};
class level2 : public base2, vitrual public base{…};
class toplevel : public level1, vitrual public level2{…};
```
当声明toplevel类的对象时，构造函数的调用次序为：
base base2 level2 base2 level1 toplevel
- 先构造虚基类
从左到右扫描，先经 level1 找到虚基类 base → 构造 base
level2 本身也是 toplevel 的虚基类 → 构造 level2
level2 有一个普通基类 base2 → 先构造 base2，再构造 level2
此时顺序：base → base2 → level2

- 再构造非虚基类 level1
level1 的虚基类 base 已构造，跳过
构造它的普通基类 base2，再构造 level1
顺序追加：base2 → level1

- 最后构造 toplevel 自身