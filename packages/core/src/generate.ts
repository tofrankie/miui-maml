import type { ConverterConfig, MamlNode } from './types'

/** 将 MamlNode AST 序列化为格式化的 XML 字符串 */
export function generateXML(nodes: MamlNode[], _config?: ConverterConfig): string {
  const lines: string[] = ['<?xml version="1.0" encoding="utf-8"?>']
  for (const node of nodes) {
    renderNode(node, lines, 0)
  }
  return `${lines.join('\n')}\n`
}

function renderNode(node: MamlNode, lines: string[], indent: number) {
  const pad = '  '.repeat(indent)
  const hasChildren = node.children.length > 0
  const hasText = !!node.text

  const attrStr = formatAttributes(node.attributes)
  const openTag = attrStr ? `<${node.type} ${attrStr}` : `<${node.type}`

  if (hasText && !hasChildren) {
    lines.push(`${pad}${openTag}>${escapeXml(node.text ?? '')}</${node.type}>`)
    return
  }

  if (!hasChildren) {
    lines.push(`${pad}${openTag} />`)
    return
  }

  lines.push(`${pad}${openTag}>`)
  for (const child of node.children) {
    renderNode(child, lines, indent + 1)
  }
  lines.push(`${pad}</${node.type}>`)
}

function formatAttributes(attrs: Record<string, string>): string {
  return Object.entries(attrs)
    .map(([key, value]) => `${key}="${escapeAttr(value)}"`)
    .join(' ')
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeAttr(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}
