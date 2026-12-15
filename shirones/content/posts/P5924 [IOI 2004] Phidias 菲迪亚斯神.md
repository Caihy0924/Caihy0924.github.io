---
title: "P5924 [IOI 2004] Phidias 菲迪亚斯神"
published: 2026-12-09
description: ""
image: "/covers/P5924--IOI-2004--Phidias-菲迪亚斯神.jpg"
tags: ["题目"]
category: "题解"
draft: false
lang: ""
pinned: false
---

# 题目大意

题目给出了 $n$ 种可切割的石砖样式，每种都提供了一个长和宽分别为 $w$ 和 $h$ 的矩形。

现在有一块更大的长和宽分别为 $W$ 和 $H$ 的石砖，你需要利用已经给出的 $n$ 种可切割的石砖样式，将这个大石砖切割成多块小石砖，但是在这其中，必然会有一些浪费的空间，所以需要做的就是让浪费的空间尽可能的小。
> 注：由于纹路的不同，对于一种石砖样式，**你不能将它旋转切割**。

数据范围：对于所有的测试点，满足 $1\le W \le 600$，$1\le H \le 600$。$0 \le n\le 200$，
提供的每一个 $w_i,h_i$ 都满足 $1\le w_i \le W$，$1\le h_i \le H$。

# 题目解法

对于任意一块 $w\times h$ 的石板：它要么整块恰好是所需尺寸，要么从中间切一刀分成两块，各自继续利用，空隙就是废料。

不妨先假设 $dp_{i,j}$ 是大小为 $i$ 和 $j$ 的石砖能利用的最大面积，如果此时刚好有一块大小和它一样的小石砖的选择，那么先记下它的面积 $i\times j$；然后不管怎样，都在石砖的长以及宽上各枚举一遍刀口的位置，寻找能利用的面积最大值即可：

$$
dp_{w,h}=\max\left(dp_{w,h},\ \max_{1\le k<w}\left(dp_{k,h}+dp_{w-k,h}\right),\ \max_{1\le k<h}\left(dp_{w,k}+dp_{w,h-k}\right)\right)
$$

> 注：为什么是长和宽各扫一遍？
>
> 因为题面规定每一刀都是贯穿到底的直线切割，一刀只能把当前石砖切成两块；所以转移的时候只用枚举它这一刀究竟劈在了哪，剩下的在两块子矩形里各自计算即可（不能粘合，废料按面积相加）。

填表顺序：$w$、$h$ 都从小到大，因为转移只用得到更小的宽或更小的高。复杂度 $O(W\cdot H\cdot(W+H))$，$W,H\le 600$ 时约 $2\times 10^8$，可以通过。

代码：
```cpp
#include<bits/stdc++.h>
#define int long long
using namespace std;
int W, H, n;     
int f[605][605];    
bool need[605][605];
signed main(){
    cin >> W >> H >> n;
    for(int i = 1; i <= n; i++){
        int w, h; cin >> w >> h;
        need[w][h] = true;
    }
    for(int w = 1; w <= W; w++){
        for(int h = 1; h <= H; h++){
            int best = need[w][h] ? w * h : 0;                                 
            for(int k = 1; k < w; k++) best = max(best, f[k][h] + f[w - k][h]);   
            for(int k = 1; k < h; k++) best = max(best, f[w][k] + f[w][h - k]);  
            f[w][h] = best;
        }
    }
    cout << W * H - f[W][H] << '\n';
    return 0;
}

```
