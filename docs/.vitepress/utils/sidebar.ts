import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const infrastructure = new Set(['docs', 'scripts', 'public', 'node_modules', 'dist', 'anime-video'])
export const excludedArticle = 'vibe design/claude design/claude design 提示词.md'

const labels: Record<string, string> = {
  antigravity: 'Antigravity',
  claudeCode: 'Claude Code',
  cursor: 'Cursor',
  mcp: 'MCP',
  prompt: 'Prompt',
  rules: 'Rules',
  skills: 'Skills',
  '不可不知的Ai知识': '不可不知的AI知识',
  '使用ai技巧': '使用AI技巧',
  '常用skills': '常用Skills',
  '好的rules': '好的Rules',
  '开发ai应用相关问题': '开发AI应用',
  '部署ai': '部署AI'
}
const priority: Record<string, number> = { openclaw: 1, '常用skills': 2, mcp: 3, claudeCode: 4, Agent: 999 }

function articleTree(dir: string): DefaultTheme.SidebarItem[] {
  const entries = fs.readdirSync(path.join(root, dir), { withFileTypes: true })
    .filter(entry => !entry.name.startsWith('.'))
    .sort((a, b) => Number(a.isDirectory()) - Number(b.isDirectory()) || a.name.localeCompare(b.name, 'zh-CN'))
  const items: DefaultTheme.SidebarItem[] = []
  for (const entry of entries) {
    const relative = `${dir}/${entry.name}`
    if (entry.isDirectory()) {
      const children = articleTree(relative)
      if (children.length) items.push({ text: entry.name, collapsed: true, items: children })
      continue
    }
    if (!entry.isFile() || !entry.name.endsWith('.md') || relative === excludedArticle) continue
    if (entry.name === 'index.md' && !dir.includes('/')) continue
    const articlePath = relative.slice(0, -3).split('/').map(encodeURIComponent).join('/')
    items.push({ text: entry.name.slice(0, -3), link: `/${articlePath}.html` })
  }
  return items
}

export function hasCategoryIndex(name: string) {
  return fs.existsSync(path.join(root, name, 'index.md'))
}

export function getCategories() {
  return fs.readdirSync(root, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && !entry.name.startsWith('.') && !infrastructure.has(entry.name))
    .map(({ name }) => ({
      name,
      text: labels[name] ?? name,
      link: '/' + encodeURIComponent(name) + '/',
      items: articleTree(name)
    }))
    .filter(category => category.items.length || hasCategoryIndex(category.name))
    .sort((a, b) => (priority[a.name] ?? 50) - (priority[b.name] ?? 50) || a.name.localeCompare(b.name, 'zh-CN'))
}

type Categories = ReturnType<typeof getCategories>

export function generateNav(categories: Categories): DefaultTheme.NavItem[] {
  const links = [{ text: '首页', link: '/' }, ...categories.map(({ text, link }) => ({ text, link }))]
  return links.length <= 10 ? links : [...links.slice(0, 10), { text: '更多', items: links.slice(10) }]
}

export function generateAllSidebars(categories: Categories): DefaultTheme.SidebarMulti {
  const sidebarConfig: DefaultTheme.SidebarMulti = {}
  for (const { name, text, items } of categories) {
    sidebarConfig[`/${name}/`] = [{ text, items, collapsed: false }]
  }

  sidebarConfig['/docs/blog/'] = [
    {
      text: '📚 博客文章',
      collapsed: false,
      items: [
        { text: 'AI开发实践', link: '/docs/blog/ai-development/' },
        { text: '智能助手配置', link: '/docs/blog/ai-assistant/' },
        { text: 'VitePress使用指南', link: '/docs/blog/vitepress-guide/' }
      ]
    }
  ]

  sidebarConfig['/docs/guide/'] = [
    {
      text: '📖 使用指南',
      collapsed: false,
      items: [
        { text: '快速开始', link: '/docs/guide/getting-started/' },
        { text: '目录结构说明', link: '/docs/guide/directory/' },
        { text: '部署指南', link: '/docs/guide/deployment/' }
      ]
    }
  ]
  return sidebarConfig
}
