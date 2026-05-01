// 从浏览器 DOM 提取的元素数据（含 computed style）
export interface DomElement {
  tag: string
  attributes: Record<string, string>
  styles: ComputedStyles
  text?: string
  children: DomElement[]
}

// MAML 转换所需的 computed style 属性
export interface ComputedStyles {
  position?: string
  left?: string
  top?: string
  width?: string
  height?: string
  color?: string
  backgroundColor?: string
  opacity?: string
  borderRadius?: string
  textAlign?: string
  fontSize?: string
  fontWeight?: string
  fontFamily?: string
  lineHeight?: string
  letterSpacing?: string
  display?: string
  zIndex?: string
}

// MAML AST 节点类型
export type MamlNodeType =
  | 'Lockscreen'
  | 'MiWallpaper'
  | 'Group'
  | 'Image'
  | 'Text'
  | 'Button'
  | 'Rectangle'
  | 'Circle'
  | 'Graphics'
  | 'DateTime'
  | 'Wallpaper'
  | 'Var'
  | 'VariableAnimation'
  | 'PositionAnimation'
  | 'AlphaAnimation'
  | 'ScaleAnimation'
  | 'AniFrame'
  | 'Item'
  | 'Trigger'
  | 'VariableCommand'
  | 'AnimationCommand'
  | 'Command'
  | 'Triggers'
  | 'Texts'

// MAML AST 节点
export interface MamlNode {
  type: MamlNodeType
  attributes: Record<string, string>
  children: MamlNode[]
  text?: string
}

// 转换器配置
export interface ConverterConfig {
  rootElement?: 'Lockscreen' | 'MiWallpaper' | 'Icon'
  screenWidth?: number
  screenHeight?: number
  frameRate?: number
  version?: string
}

// 构建配置
export interface BuildConfig extends ConverterConfig {
  outputDir?: string
  resources?: string[]
}
