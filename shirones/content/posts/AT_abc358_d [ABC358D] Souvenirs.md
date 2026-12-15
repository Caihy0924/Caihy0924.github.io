---
title: "AT_abc358_d [ABC358D] Souvenirs"
published: 2024-06-16
description: ""
image: "/covers/AT_abc358_d--ABC358D--Souvenirs.jpg"
tags: ["题目"]
category: "题解"
draft: false
lang: ""
pinned: false
---

# 我被这套题给坑死了！！！
在讲AC代码前，先讲一下我场上时写的方法。

* 方法一：模拟(非AC)

对于第i个人至少需要$b_i$个糖果，我们从$A_1,A_2,...A_n$逐个元素判断，
如果找到那就将给了人的盒子编号表示的值删除。

**但是...**

删除元素需将它后面的所有元素都往前挪一位，
那么光挪位的时间复杂度就为惊人的$\sum_{k = 1}^n k$了，谈什么AC呢？

附上代码：
```cpp
#include<bits/stdc++.h>
using namespace std;
long long ans;
int a[200005],b[200005],vis[200005],n,m;
void erase_c(int cnt){//挪位
    for(int i = cnt;i < n;i++){
        a[i] = a[i + 1];
    }
    n--;
    return;
}
int main(){
    cin >> n>> m;
    for(int i = 0;i < n;i++)
        cin >> a[i];
    sort(a,a + n);
    for(int i = 0;i < m;i++)
        cin >> b[i];
    sort(b,b + m);
    for(int i = 0;i < m;i++){
        int cnt = lower_bound(a,a + n,b[i]) - a;
        //可以用二分查找优化
        ans += a[cnt];
        if(cnt == n){
            cout<<-1;
            return 0;
        }
        erase_c(cnt);
    }
    cout<<ans;
}
```
OKOK,当提交时，一看：

![logo](https://cdn.luogu.com.cn/upload/image_hosting/0092ghpm.png)
## 怎么才得一半分啊！！！
所以，这种解法是根本不能A的。(我哭死了/(ㄒoㄒ)/~~)

+ 解法二 模拟(AC)

对于一个有序的$b_1,b_2...b_m$,我们保证在给完一个人盒子后，不会再出现小于上一个人想要的糖果数量。

也就是：$b_{i+1} >= b_i$

所以，我们可以通过一个有序集合$A$,对于$b_i$,从最初始的下标一直+1直到糖果数量大于$b_i$。

同时，由于集合$A$是有序的，我们能保证:$A_{i+1} >= A_i$，所以除了输入外的部分的时间复杂度，在经过更改后最终降至$O(n)$这样的线性复杂度。

上代码!!:
```cpp
#include<bits/stdc++.h>
using namespace std;
int a[100005],b[100005];
long long ans;
int main(){
    int n,m;
    cin >> n >> m;
    for(int i = 0;i < n;i++)
        cin >> a[i];
    for(int i = 0;i < m;i++)
        cin >> b[i];
    sort(a,a + n);//保证a和b都是有序的
    sort(b,b + m);
    int c = 0;
    for(int i = 0;i < m;i++){
        while(a[c] < b[i]&&c != n){//找到最少需要给的糖果数的下标
            c++;
        }
        if(c == n){//如果没有任何一盒糖果能满足，输出-1
            cout<<-1;
            return 0;
        }else{
            ans += a[c];
            c++;
        }
    }
    cout<<ans;
    return 0;
}
```
看在我场上没拿下的份上，点个在安慰一下吧/(ㄒoㄒ)/~~

谢谢！o(*￣▽￣*)ブ
