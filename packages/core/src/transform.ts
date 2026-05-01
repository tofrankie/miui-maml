import type { ComputedStyles, ConverterConfig, DomElement, MamlNode } from './types'
import { ELEMENT_MAP, normalizeColor } from './mappings'

/** 将 DomElement[]（浏览器 DOM 数据）转换为 MamlNode AST */
export function transform(elements: DomElement[], config?: ConverterConfig): MamlNode[] {
  const rootType = config?.rootElement ?? 'Lockscreen'
  const rootAttrs: Record<string, string> = {
    version: config?.version ?? '1',
    frameRate: String(config?.frameRate ?? 60),
  }
  if (rootType === 'Lockscreen' || rootType === 'MiWallpaper') {
    rootAttrs.screenWidth = String(config?.screenWidth ?? 1080)
  }

  const vars: MamlNode[] = []
  const children = transformElements(elements, vars)

  const root: MamlNode = {
    type: rootType as MamlNode['type'],
    attributes: rootAttrs,
    children: [...vars, ...children],
  }

  return [root]
}

function transformElements(elements: DomElement[], vars: MamlNode[]): MamlNode[] {
  const result: MamlNode[] = []
  for (const el of elements) {
    const maml = transformElement(el, vars)
    if (maml) result.push(...(Array.isArray(maml) ? maml : [maml]))
  }
  return result
}

function transformElement(el: DomElement, vars: MamlNode[]): MamlNode | MamlNode[] | null {
  // data-maml-var 全局变量声明
  if (el.attributes['data-maml-var']) {
    const varNode: MamlNode = {
      type: 'Var',
      attributes: {
        name: el.attributes['data-maml-var'],
        expression: el.attributes['data-maml-expression'] ?? '',
      },
      children: [],
    }
    if (el.attributes['data-maml-const']) {
      varNode.attributes.const = el.attributes['data-maml-const']
    }
    vars.push(varNode)
    return null
  }

  const mamlType = ELEMENT_MAP[el.tag]
  if (!mamlType) return null

  const attrs = convertAttributes(el, mamlType)
  const children = transformElements(el.children, vars)

  // 处理 data-maml-animation
  if (el.attributes['data-maml-animation']) {
    const animation = buildAnimation(el, children)
    if (animation) {
      return {
        type: 'Group',
        attributes: attrs,
        children: [animation],
      }
    }
  }

  // 处理 data-maml-trigger
  if (el.attributes['data-maml-trigger']) {
    const triggers = buildTriggers(el)
    return {
      type: mamlType as MamlNode['type'],
      attributes: attrs,
      children: triggers ? [triggers] : children,
    }
  }

  return {
    type: mamlType as MamlNode['type'],
    attributes: attrs,
    children,
    text: el.text,
  }
}

function convertAttributes(el: DomElement, mamlType: string): Record<string, string> {
  const attrs: Record<string, string> = {}

  // HTML 属性直接映射
  if (el.attributes.id) attrs.name = el.attributes.id

  // data-maml-* 直接透传（排除特殊用途的 key）
  const RESERVED_DATA_KEYS = new Set([
    'data-maml-var',
    'data-maml-expression',
    'data-maml-const',
    'data-maml-animation',
    'data-maml-loop',
    'data-maml-init-pause',
    'data-maml-trigger',
    'data-maml-frame',
  ])
  for (const [key, value] of Object.entries(el.attributes)) {
    if (key.startsWith('data-maml-') && !RESERVED_DATA_KEYS.has(key)) {
      attrs[key.replace('data-maml-', '')] = value
    }
  }

  // computed style → MAML 属性
  convertComputedStyles(el.styles, attrs, mamlType)

  // img src
  if (el.tag === 'img' && el.attributes.src) {
    attrs.src = el.attributes.src
  }

  // visibility
  if (el.attributes['data-maml-visibility']) {
    attrs.visibility = el.attributes['data-maml-visibility']
  }

  return attrs
}

function convertComputedStyles(
  styles: ComputedStyles,
  attrs: Record<string, string>,
  _mamlType: string
) {
  // 位置
  if (styles.position === 'absolute' || styles.position === 'relative') {
    const left = pxToNumber(styles.left ?? '')
    const top = pxToNumber(styles.top ?? '')
    if (left && left !== 'auto') attrs.x = left
    if (top && top !== 'auto') attrs.y = top
  }

  // 尺寸
  if (styles.width && styles.width !== 'auto') attrs.w = pxToNumber(styles.width)
  if (styles.height && styles.height !== 'auto') attrs.h = pxToNumber(styles.height)

  // 颜色
  if (styles.color) {
    const color = normalizeColor(styles.color)
    if (color) attrs.color = color
  }
  if (styles.backgroundColor && styles.backgroundColor !== 'rgba(0, 0, 0, 0)') {
    const fillColor = normalizeColor(styles.backgroundColor)
    if (fillColor) attrs.fillColor = fillColor
  }

  // 透明度 (0-1 → 0-255)
  if (styles.opacity && styles.opacity !== '1') {
    attrs.alpha = String(Math.round(Number.parseFloat(styles.opacity) * 255))
  }

  // 圆角
  if (styles.borderRadius && styles.borderRadius !== '0px') {
    attrs.cornerRadius = pxToNumber(styles.borderRadius)
  }

  // 文本样式
  if (styles.textAlign && styles.textAlign !== 'start') {
    attrs.align = styles.textAlign
  }
  if (styles.fontSize) {
    attrs.size = pxToNumber(styles.fontSize)
  }
  if (styles.fontWeight && styles.fontWeight !== '400' && styles.fontWeight !== 'normal') {
    if (styles.fontWeight === '700' || styles.fontWeight === 'bold') {
      attrs.textStyle = 'bold'
    } else {
      attrs.textStyle = styles.fontWeight
    }
  }
  if (styles.fontFamily) {
    attrs.fontFamily = styles.fontFamily.split(',')[0].trim().replace(/['"]/g, '')
  }
  if (styles.zIndex && styles.zIndex !== 'auto') {
    attrs.z = styles.zIndex
  }
}

/** px 值转纯数字 */
function pxToNumber(val: string): string {
  return val.replace(/px/g, '').trim()
}

function buildAnimation(el: DomElement, _children: MamlNode[]): MamlNode | null {
  const animType = el.attributes['data-maml-animation'] ?? 'VariableAnimation'
  const loop = el.attributes['data-maml-loop'] ?? 'false'
  const initPause = el.attributes['data-maml-init-pause'] ?? 'true'

  const frames: MamlNode[] = []
  for (const child of el.children) {
    if (child.tag === 'span' && child.attributes['data-maml-frame'] !== undefined) {
      const frameAttrs: Record<string, string> = {
        value: child.attributes.value ?? child.attributes['data-maml-value'] ?? '0',
        time: child.attributes.time ?? child.attributes['data-maml-time'] ?? '0',
      }
      const ease = child.attributes.ease ?? child.attributes['data-maml-ease']
      if (ease) frameAttrs.easeType = ease
      const dtime = child.attributes.dtime ?? child.attributes['data-maml-dtime']
      if (dtime) frameAttrs.dtime = dtime
      frames.push({ type: 'AniFrame', attributes: frameAttrs, children: [] })
    }
  }

  return {
    type: animType as MamlNode['type'],
    attributes: { loop, initPause },
    children: frames,
  }
}

function buildTriggers(el: DomElement): MamlNode | null {
  const action = el.attributes['data-maml-trigger']
  const commands: MamlNode[] = []

  for (const child of el.children) {
    if (child.tag === 'span' && child.attributes['data-maml-command']) {
      const cmdType = child.attributes['data-maml-command']
      const cmdAttrs: Record<string, string> = {}
      for (const [k, v] of Object.entries(child.attributes)) {
        if (k !== 'data-maml-command') {
          cmdAttrs[k] = v
        }
      }
      commands.push({ type: cmdType as MamlNode['type'], attributes: cmdAttrs, children: [] })
    }
  }

  if (commands.length === 0) return null

  return {
    type: 'Triggers',
    attributes: {},
    children: [
      {
        type: 'Trigger',
        attributes: { action },
        children: commands,
      },
    ],
  }
}
