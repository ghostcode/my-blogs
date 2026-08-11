# 前端黑板报

> 前端开发工程师的技术博客，记录 JavaScript、Vue、React、CSS、工程化与理财投资的思考与实践。

基于 [VitePress](https://vitepress.dev/) 构建的静态博客站点。

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器（热更新）
npm run docs:dev

# 构建生产版本
npm run docs:build

# 预览构建产物
npm run docs:preview
```

## 项目结构

```
my-blogs/
├── .vitepress/
│   ├── config.mts              # VitePress 站点配置
│   ├── posts.data.ts           # 文章元数据加载器
│   └── theme/
│       ├── index.ts            # 主题入口
│       ├── BlogList.vue        # 博客列表组件
│       └── missing-image-plugin.ts  # 缺失图片占位插件
├── .github/workflows/
│   └── deploy.yml              # GitHub Pages 自动部署
├── index.md                    # 首页 Landing Page
├── posts/                      # 博客文章（按年份组织）
│   ├── index.md                # 文章列表页
│   ├── 2022/                   # 156 篇
│   ├── 2023/                   # 24 篇
│   └── ...                     # 2015-2026 共 247+ 篇
├── pages/                      # 独立页面
│   └── 2019/10/
│       ├── 关于/               # 关于我
│       └── 博客/               # 博客入口
└── package.json
```

## 文章统计

| 年份 | 文章数 |
|------|--------|
| 2015 | 3 |
| 2017 | 1 |
| 2019 | 3 |
| 2020 | 5 |
| 2021 | 20 |
| 2022 | 156 |
| 2023 | 24 |
| 2024 | 24 |
| 2025 | 8 |
| 2026 | 3 |

## 功能特性

- **本地搜索**：基于 VitePress 内置搜索，支持中文全文检索
- **文章归档**：按年份分组浏览所有文章
- **语法高亮**：Shiki 代码高亮
- **响应式布局**：适配桌面端与移动端
- **草稿管理**：`posts/_drafts/` 目录不会出现在生产构建中

## 文章格式

所有文章使用统一的 YAML frontmatter：

```yaml
---
title: "文章标题"
date: YYYY-MM-DD
categories:
  - "all"
  - "frontend"
tags:
  - "vuejs"
  - "javascript"
---
```

文章图片放置在 `<文章目录>/images/` 下，使用相对路径引用。

## 部署到 GitHub Pages

### 自动部署（推荐）

推送代码到 `main` 分支即可触发 GitHub Actions 自动部署：

```bash
git add .
git commit -m "更新文章"
git push origin main
```

### 首次配置

在 GitHub 仓库的 **Settings → Pages** 中：
- **Source** 选择 `GitHub Actions`

### 手动部署

```bash
npm run docs:deploy
```

构建产出在 `.vitepress/dist/`，可部署到任意静态服务器。

## 许可

MIT License
