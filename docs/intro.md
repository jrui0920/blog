---
sidebar_position: 1
---

# 文档笔记首页

欢迎来到文档笔记区！这里用来按主题长期沉淀技术文档、配置手册、工具清单和踩坑记录。

## 目录组织方式

Docusaurus 会根据 `docs/` 目录下的文件夹与 Markdown 文件自动生成左侧导航栏：

- **直接新增笔记**：在 `docs/` 下新建任意 `.md` 或 `.mdx` 文件。
- **创建分类目录**：新建子文件夹（例如 `docs/linux/`、`docs/docker/`、`docs/ai/`），在文件夹里放 `_category_.json` 即可自定义中文分类名和排序。

## 常用写作语法

支持标准 Markdown、代码块高亮、提示块（Admonitions）以及自定义 React/MDX 组件：

```bash
# 本地预览
npm start

# 构建静态站点
npm run build
```

:::tip 小贴士
你可以复用已有的 GitHub 图床仓库 `jrui0920/picx-images-hosting`，或者把图片直接放到本仓库的 `static/img/` 目录下，通过 `/img/xxx.png` 引用。
:::
