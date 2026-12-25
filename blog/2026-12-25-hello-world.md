---
slug: hello-world
title: 你好，欢迎来到 Jrui Blog
authors: [jrui]
tags: [blog, docusaurus, cloudflare]
---

这里是基于 **Docusaurus + GitHub + Cloudflare Workers** 搭建的个人博客与知识库，域名为 `blog.jrui.fun`。

{/* truncate */}

## 站点架构

- **源码托管**：GitHub（[jrui0920/blog](https://github.com/jrui0920/blog)）
- **静态构建与边缘托管**：Cloudflare Workers（Static Assets）
- **域名解析与 HTTPS**：Cloudflare DNS + 自动 TLS 证书

## 如何发布新文章

1. 在仓库的 `blog/` 目录下新建 Markdown 文件，例如 `2026-12-26-my-note.md`。
2. 编写 Frontmatter 和正文内容（使用 `{/* truncate */}` 控制首页摘要长度）。
3. 提交并推送到 GitHub `main` 分支，即可触发自动构建并更新到 `https://blog.jrui.fun`。

## 知识库文档

除了按时间线整理的博客文章，站点的 [文档笔记](/docs/intro) 栏目也支持多级目录结构，适合长期沉淀教程、配置手册和踩坑记录。
