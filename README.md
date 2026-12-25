# Jrui Blog

> 基于 **Docusaurus 3** 构建、通过 **GitHub + Cloudflare Workers（Static Assets）** 零成本托管的个人博客与知识库，线上地址：[https://blog.jrui.fun](https://blog.jrui.fun)。

![Docusaurus](https://img.shields.io/badge/Docusaurus-3.x-2e8555)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020)
![TypeScript](https://img.shields.io/badge/TypeScript-5%2F6-3178C6)

## ✨ 核心特性

- **博客优先首页**：访问根路径 `/` 直接进入文章列表，同时保留 `/docs` 作为结构化文档与知识库。
- **全中文界面与代码高亮**：默认 `zh-Hans` 语言环境，内置 `bash`、`json`、`yaml`、`docker`、`go`、`python` 等语法高亮与深浅色模式切换。
- **边缘极速托管**：构建产物部署在 **Cloudflare Workers Static Assets**，绑定自定义域名 `blog.jrui.fun`，自动 HTTPS 且免服务器维护。
- **原生 Markdown / MDX**：直接编写 `.md` / `.mdx` 即可发文，支持 RSS/Atom 订阅与文章归档。

## 📁 目录结构

```text
blog/
├── blog/                   # 博客文章（按日期命名，如 2026-12-25-hello-world.md）
│   ├── authors.yml         # 作者信息配置
│   └── tags.yml            # 文章标签配置
├── docs/                   # 文档与知识库（自动生成侧边栏）
├── src/                    # 自定义样式与页面组件
├── static/                 # 静态资源（图标、图片等）
├── docusaurus.config.ts    # Docusaurus 站点配置
├── sidebars.ts             # 文档侧边栏配置
└── wrangler.jsonc          # Cloudflare Workers 静态资源部署配置
```

## 🚀 快速开始

### 环境要求

- Node.js `>= 20.0`
- npm `>= 10`

### 本地安装与预览

```bash
npm install
npm start
```

启动后浏览器打开 `http://localhost:3000` 即可实时预览。

### 构建静态产物

```bash
npm run build
```

构建后的静态文件位于 `./build` 目录。

## ✍️ 日常写作指南

1. **发布新博客**：在 `blog/` 目录下新建 `YYYY-MM-DD-你的标题.md`，加上 Frontmatter：
   ```markdown
   ---
   slug: my-post
   title: 我的新文章
   authors: [jrui]
   tags: [notes]
   ---

   文章摘要...

   {/* truncate */}

   正文内容...
   ```
2. **新增知识库文档**：在 `docs/` 目录下直接新建 `.md` 文件或子文件夹，侧边栏会自动收录。
3. **提交并自动上线**：提交并推送到 `main` 分支后，通过 Cloudflare Workers Builds 自动触发构建与发布。

## ☁️ 部署配置（Cloudflare Workers）

| 配置项 | 值 | 说明 |
| :--- | :--- | :--- |
| Worker 名称 | `jrui-blog` | 对应 `wrangler.jsonc` 中的 `name` |
| 构建命令 | `npm run build` | 生成静态站点到 `./build` |
| 部署命令 | `npx wrangler deploy` | 上传静态资源到 Workers Static Assets |
| 绑定域名 | `blog.jrui.fun` | Cloudflare Workers Custom Domain |
