import type { ComputedStyles, DomElement } from './types'

// CSSStyleDeclaration 中 MAML 转换所需的属性名
const STYLE_PROPS: (keyof ComputedStyles)[] = [
  'position',
  'left',
  'top',
  'width',
  'height',
  'color',
  'backgroundColor',
  'opacity',
  'borderRadius',
  'textAlign',
  'fontSize',
  'fontWeight',
  'fontFamily',
  'lineHeight',
  'letterSpacing',
  'display',
  'zIndex',
]

/** 从浏览器 DOM 或 JSDOM Element 提取 DomElement 数据 */
export function extractFromDOM(root: Element): DomElement[] {
  return extractChildren(root)
}

function extractChildren(el: Element): DomElement[] {
  const result: DomElement[] = []
  for (const child of Array.from(el.children)) {
    const tag = child.tagName.toLowerCase()
    if (tag === 'script' || tag === 'style' || tag === 'head' || tag === 'meta' || tag === 'link')
      continue

    const extracted = extractElement(child)
    if (extracted) result.push(extracted)
  }
  return result
}

function extractElement(el: Element): DomElement | null {
  const tag = el.tagName.toLowerCase()

  const attributes: Record<string, string> = {}
  for (const attr of Array.from(el.attributes)) {
    attributes[attr.name] = attr.value
  }

  // 提取 computed style（兼容浏览器和 JSDOM）
  const win = el.ownerDocument?.defaultView
  const computed = win?.getComputedStyle(el)
  const styles: ComputedStyles = {}
  if (computed) {
    for (const prop of STYLE_PROPS) {
      const val = (computed as unknown as Record<string, string>)[prop]
      if (val !== undefined) {
        styles[prop] = val
      }
    }
  }

  // JSDOM 回退：computed style 中 left/top 可能返回 auto，
  // 从内联 style 属性补充提取
  const inlineStyle = el.getAttribute('style')
  if (inlineStyle) {
    const INLINE_OVERRIDES: (keyof ComputedStyles)[] = [
      'left',
      'top',
      'width',
      'height',
      'position',
    ]
    for (const prop of INLINE_OVERRIDES) {
      if (!styles[prop] || styles[prop] === 'auto') {
        const cssProp = prop.replace(/([A-Z])/g, '-$1').toLowerCase()
        const match = inlineStyle.match(new RegExp(`${cssProp}\\s*:\\s*([^;]+)`))
        if (match) {
          styles[prop] = match[1].trim()
        }
      }
    }
  }

  let text: string | undefined
  if (el.children.length === 0) {
    const t = el.textContent?.trim()
    if (t) text = t
  }

  return {
    tag,
    attributes,
    styles,
    text,
    children: extractChildren(el),
  }
}
