# Caihy 的博客

个人博客，使用 [Astro 7](https://astro.build/) 和
[Shirone](https://github.com/LyraVoid/Shirone) 构建，托管在 GitHub Pages。

线上地址：https://caihy0924.github.io/

## 日常写作

文章放在 `shirones/content/posts/`，支持 Markdown 和 MDX。最小 frontmatter：

```yaml
---
title: 标题
published: 2026-11-03
description: "一句话简介"
image: "/covers/example.jpg"
tags: ["题目"]
category: "题解"
draft: false
---
```

`draft: true` 的文章不会出现在正式构建中。

动态放在 `shirones/content/moments/`，关于页在
`shirones/content/spec/about.md`。封面和文章内静态图片放在 `public/`。

## 本地预览

```bash
pnpm install
pnpm dev
```

打开 http://localhost:4321。

检查与构建：

```bash
pnpm check
pnpm build
```

最终静态文件输出到 `dist/`，搜索索引由 Pagefind 在构建后生成。

## 发布

确认主题改动已经合并到 `main` 后运行：

```bash
pnpm push
```

脚本会拒绝从其他分支直接发布。在 `main` 上，它会提交当前改动并推送，
GitHub Actions 随后构建并发布到 GitHub Pages。

## 站点配置

| 想改什么 | 位置 |
| --- | --- |
| 标题、副标题、站点地址、主题色、横幅、纹理 | `shirones/config/siteConfig.ts` |
| 头像、昵称、简介、GitHub 链接 | `shirones/config/profileConfig.ts` |
| 顶部导航 | `shirones/config/navBarConfig.ts` |
| 侧栏挂件与页面范围 | `shirones/config/sidebarConfig.ts` |
| 公告 | `shirones/config/announcementConfig.ts` |
| Giscus 评论 | `shirones/config/commentConfig.ts` |
| 友链 | `shirones/config/data/friends.ts` |

Shirone 以 npm 包模式运行。更新主题前先查看差异：

```bash
npx shirones init
```

随后按官方 README 的说明使用 `--update` 或 `--force`；执行 `--force`
前注意它会备份并替换 `shirones/` 与 `public/`。
