import type { ConverterConfig } from './types'
import { extractFromDOM } from './extract'
import { generateXML } from './generate'
import { transform } from './transform'

export { buildMtz } from './build'
export { extractFromDOM } from './extract'
export { generateXML } from './generate'
export { transform } from './transform'
export type {
  BuildConfig,
  ComputedStyles,
  ConverterConfig,
  DomElement,
  MamlNode,
  MamlNodeType,
} from './types'

/** 一站式转换：浏览器 DOM Element → MAML XML */
export function convert(rootElement: Element, config?: ConverterConfig): string {
  const elements = extractFromDOM(rootElement)
  const maml = transform(elements, config)
  return generateXML(maml, config)
}
