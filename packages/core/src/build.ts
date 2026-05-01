import type { BuildConfig } from './types'
import JSZip from 'jszip'

/** 将 manifest.xml 和资源文件打包为 .mtz 主题包 */
export async function buildMtz(
  manifestXml: string,
  resources?: Record<string, string | ArrayBuffer>,
  _config?: BuildConfig
): Promise<Blob> {
  const zip = new JSZip()

  // 标准 .mtz 目录结构
  const lockscreen = zip.folder('lockscreen')!.folder('advance')!
  lockscreen.file('manifest.xml', manifestXml)

  // 添加资源文件（图片等）
  if (resources) {
    for (const [path, content] of Object.entries(resources)) {
      lockscreen.file(path, content)
    }
  }

  return zip.generateAsync({ type: 'blob' })
}
