---
title: "AT_abc358_c [ABC358C] Popcorn"
published: 2024-06-16
description: ""
image: "/covers/AT_abc358_c--ABC358C--Popcorn.jpg"
tags: ["题目"]
category: "题解"
draft: false
lang: ""
pinned: false
---

## 第一篇题解！！！
[传送门](https://www.luogu.com.cn/problem/AT_abc358_c)

这道题观察题目范围

*	$N <= 10,M <= 10$

于是...我们很容易想到暴力枚举的做法，枚举

每个摊位是买还是不买，就算N和M都是10，那么

也只需要枚举 $2^{10} = 1024$ 次，于是

我们就可以写出以下代码：

```cpp
#include<bits/stdc++.h>
#define MAXN 10000
using namespace std;
int n,m,c[15],minn = MAXN;
char a[15][15];
void et(int l){//选择这个摊位
    for(int i = 0;i < m;i++){
       if(a[l][i] == 'o') c[i]++;
    }
    return;
}
void lt(int l){//不选这个摊位
    for(int i = 0;i < m;i++){
        if(a[l][i] == 'o') c[i]--;
    }
    return;
}
bool pp(){//表示判断是否买到所有口味
    for(int i = 0;i < m;i++){
        if(!c[i]) return false;
    }
    return true;
}
void dfs(int l,int ans){
    if(pp()){
        if(ans < minn) minn = ans;//记录最少需要去的摊位数量
        return;
    }else{
        if(l == n){
            return;
        }
        et(l);dfs(l + 1,ans + 1);
        lt(l);dfs(l + 1,ans);
    }
    return;
}
int main(){
    cin >> n >> m;
    for(int i = 0;i < n;i++){
        for(int j = 0;j < m;j++){
            cin >> a[i][j];
        }
    }
    dfs(0,0);
    cout<<minn;//输出最小值
    return 0;
}
```
第一篇题解，还请多多关照o(*￣▽￣*)ブ
