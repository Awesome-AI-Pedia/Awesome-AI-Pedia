---
title: 快速开始
description: 了解如何快速上手使用本博客系统
---

# 快速开始指南

欢迎使用 Awesome AI Pedia！本指南将帮助你快速了解如何使用本博客系统。

## 系统要求

在开始之前，请确保你的系统已安装以下软件：

- Node.js >= 18.0.0
- npm >= 8.0.0 或 yarn >= 1.22.0
- Git

## 本地运行

### 1. 克隆仓库

```bash
git clone https://github.com/yourusername/awesome-ai-pedia.git
cd awesome-ai-pedia
```

### 2. 安装依赖

```bash
npm install
# 或
yarn install
```

### 3. 启动开发服务器

```bash
npm run dev
# 或
yarn dev
```

### 4. 访问网站

打开浏览器访问 `http://localhost:3000`

## 添加新文章

### 1. 创建文章文件

在`docs/blog/`目录下创建新的Markdown文件：

```bash
docs/blog/my-new-article/index.md
```

### 2. 编写文章

在文章顶部添加Front Matter元数据：

```markdown
---
title: 文章标题
date: 2024-01-26
author: 你的名字
readingTime: 5 分钟阅读
tags:
  - 标签1
  - 标签2
description: 文章描述
---

# 文章内容

在这里编写你的文章内容...
```

### 3. 更新导航栏（可选）

编辑`docs/.vitepress/config.ts`，在侧边栏配置中添加新文章：

```typescript
sidebar: {
  '/blog/': [
    {
      text: '📚 博客文章',
      collapsed: false,
      items: [
        { text: '我的新文章', link: '/blog/my-new-article/' }
      ]
    }
  ]
}
```

## 目录结构说明

```
awesome-ai-pedia/
├── docs/                          # 文档根目录
│   ├── .vitepress/                # VitePress配置
│   │   ├── config.ts              # 主配置文件
│   │   ├── theme.ts               # 主题配置
│   │   ├── custom.css            # 自定义样式
│   │   └── components/            # 自定义组件
│   │       └── BlogMeta.vue       # 博客元数据组件
│   ├── blog/                      # 博客文章目录
│   │   ├── ai-development/        # AI开发分类
│   │   ├── ai-assistant/          # AI助手分类
│   │   └── vitepress-guide/       # VitePress指南
│   ├── guide/                     # 使用指南
│   │   ├── getting-started/       # 快速开始
│   │   ├── directory/             # 目录结构
│   │   └── deployment/            # 部署指南
│   ├── public/                    # 静态资源
│   │   └── images/                # 图片资源
│   └── index.md                   # 首页
├── package.json                   # 项目配置
└── README.md                      # 项目说明
```

## Front Matter字段说明

| 字段 | 类型 | 说明 | 必需 |
|------|------|------|------|
| `title` | string | 文章标题 | ✅ |
| `date` | string | 发布日期（YYYY-MM-DD格式） | ✅ |
| `author` | string | 作者姓名 | ✅ |
| `readingTime` | string | 预计阅读时间 | ✅ |
| `tags` | array | 文章标签数组 | ❌ |
| `description` | string | 文章描述 | ✅ |
| `image` | string | 封面图片路径 | ❌ |

## Markdown语法支持

### 基本语法

```markdown
# 一级标题
## 二级标题
### 三级标题

**粗体**
*斜体*
~~删除线~~

[链接](https://example.com)
![图片](图片链接)
```

### 代码块

````markdown
```javascript
const message = 'Hello, World!'
console.log(message)
```
````

### 表格

```markdown
| 表头1 | 表头2 | 表头3 |
|-------|-------|-------|
| 内容1 | 内容2 | 内容3 |
| 内容4 | 内容5 | 内容6 |
```

### 列表

```markdown
- 无序列表项1
- 无序列表项2
  - 嵌套列表项

1. 有序列表项1
2. 有序列表项2
```

### 引用

```markdown
> 这是一个引用
>
> 可以包含多行内容
```

### 自定义容器

```markdown
::: tip
这是一个提示框
:::

::: warning
这是一个警告框
:::

::: danger
这是一个危险框
:::
```

## 常用命令

```bash
# 启动开发服务器
npm run dev

# 构建静态文件
npm run build

# 预览构建结果
npm run serve

# 清理缓存
rm -rf .vitepress/.cache
```

## 下一步

- 📖 阅读[目录结构说明](../directory/)
- 🚀 学习[部署指南](../deployment/)
- 💡 查看[配置参考](https://github.com/Awesome-AI-Pedia/Awesome-AI-Pedia/blob/master/docs/.vitepress/config.ts)

## 获取帮助

如果你遇到问题，可以：

1. 查看[常见问题](../deployment/)，寻找解决方案
2. 提交[Issue](https://github.com/yourusername/awesome-ai-pedia/issues)
3. 参与[讨论](https://github.com/yourusername/awesome-ai-pedia/discussions)
