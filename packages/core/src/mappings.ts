// HTML tag → MAML element 映射
export const ELEMENT_MAP: Record<string, string> = {
  div: 'Group',
  span: 'Text',
  p: 'Text',
  h1: 'Text',
  h2: 'Text',
  h3: 'Text',
  h4: 'Text',
  h5: 'Text',
  h6: 'Text',
  img: 'Image',
  button: 'Button',
  canvas: 'Graphics',
  datetime: 'DateTime',
  wallpaper: 'Wallpaper',
}

// CSS 属性 → MAML 属性映射（inline style 解析用）
export const STYLE_MAP: Record<string, string> = {
  width: 'w',
  height: 'h',
  left: 'x',
  right: 'x',
  top: 'y',
  bottom: 'y',
  color: 'color',
  'background-color': 'fillColor',
  opacity: 'alpha',
  'border-radius': 'cornerRadius',
  'text-align': 'align',
  'font-size': 'size',
  'font-weight': 'textStyle',
  'font-family': 'fontFamily',
  'line-height': 'lineSpacing',
  'letter-spacing': 'charSpacing',
  'z-index': 'z',
}

// CSS 值转换
export const VALUE_TRANSFORMS: Record<string, (val: string) => string> = {
  // opacity 0-1 → alpha 0-255
  alpha: (val: string) => {
    const n = Number.parseFloat(val)
    return String(Math.round(n * 255))
  },
  // font-weight 映射
  textStyle: (val: string) => {
    const map: Record<string, string> = {
      bold: 'bold',
      italic: 'italic',
      normal: 'normal',
    }
    return map[val] || val
  },
}

// HTML 颜色名 → hex
// TODO: CSS Named Colors to hex mapping
const COLOR_NAMES: Record<string, string> = {
  red: '#ff0000',
  green: '#008000',
  blue: '#0000ff',
  white: '#ffffff',
  black: '#000000',
  yellow: '#ffff00',
  orange: '#ffa500',
  purple: '#800080',
  gray: '#808080',
  grey: '#808080',
  transparent: '#00000000',
}

/** JSDOM 等环境可能返回 CSS 系统颜色关键字，需过滤 */
const SYSTEM_COLORS = new Set([
  'canvastext',
  'canvas',
  'buttontext',
  'buttonface',
  'buttonborder',

  'field',
  'fieldtext',
  'highlight',
  'highlighttext',
  'graytext',

  'linktext',
  'visitedtext',
  'activetext',
  'mark',
  'marktext',

  'infotext',
  'infobackground',
  'scrollbar',
  'threedface',

  'threedlightshadow',
  'threedhighlight',
  'threedshadow',
  'threeddarkshadow',

  'window',
  'windowtext',
  'windowframe',
])

export function normalizeColor(val: string): string {
  if (SYSTEM_COLORS.has(val.toLowerCase())) return ''
  if (val.startsWith('#')) return val
  if (val.startsWith('rgb')) {
    const match = val.match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/)
    if (match) {
      const [, r, g, b] = match
      return `#${Number(r).toString(16).padStart(2, '0')}${Number(g).toString(16).padStart(2, '0')}${Number(b).toString(16).padStart(2, '0')}`
    }
  }
  return COLOR_NAMES[val.toLowerCase()] || val
}

// CSS 单位值提取纯数字
export function parsePx(val: string): string {
  return val.replace(/px/g, '').trim()
}
