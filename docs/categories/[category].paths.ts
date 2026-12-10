import type { DefaultTheme } from 'vitepress'
import { getCategories, hasCategoryIndex } from '../.vitepress/utils/sidebar'

function listArticles(items: DefaultTheme.SidebarItem[], indent = ''): string[] {
  const lines: string[] = []
  for (const { text, link, items: children } of items) {
    const label = (text ?? '').replace(/[\\[\]<>*_\x60]/g, '\\$&')
    lines.push(link ? `${indent}- [${label}](<${link}>)` : `${indent}- ${label}`)
    if (children) lines.push(...listArticles(children, indent + '  '))
  }
  return lines
}

export default {
  paths: () => getCategories()
    .filter(({ name }) => !hasCategoryIndex(name))
    .map(({ name, text, items }) => ({
      params: { category: name },
      content: [`# ${text}`, '', ...listArticles(items)].join('\n')
    }))
}
