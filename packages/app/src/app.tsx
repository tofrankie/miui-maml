import { buildMtz, extractFromDOM, generateXML, transform } from '@miui-maml/core'
import hljs from 'highlight.js/lib/core'
import xml from 'highlight.js/lib/languages/xml'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import githubSvg from './assets/github.svg?raw'
import 'highlight.js/styles/github.min.css'

hljs.registerLanguage('xml', xml)

// 从 URL 参数获取 HTML 文件名
const params = new URLSearchParams(window.location.search)
const htmlFile = params.get('file') || 'index.html'

export default function App() {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [mamlXml, setMamlXml] = useState('')
  const [error, setError] = useState('')
  const [building, setBuilding] = useState(false)
  const [iframeKey, setIframeKey] = useState(0)
  const [splitRatio, setSplitRatio] = useState(() => {
    const saved = localStorage.getItem('maml-split-ratio')
    return saved ? Number(saved) : 50
  })
  const draggingRef = useRef(false)

  const highlightedXml = useMemo(() => {
    if (!mamlXml) return ''
    return hljs.highlight(mamlXml, { language: 'xml' }).value
  }, [mamlXml])

  const handleRefresh = useCallback(() => {
    setIframeKey(k => k + 1)
    setMamlXml('')
    setError('')
  }, [])

  const handleGenerate = useCallback(() => {
    setError('')
    try {
      const iframe = iframeRef.current
      const doc = iframe?.contentDocument
      if (!doc?.body) {
        setError('iframe 未加载完成，请稍后重试')
        return
      }

      const elements = extractFromDOM(doc.body)
      const maml = transform(elements)
      const xml = generateXML(maml)
      setMamlXml(xml)
    } catch (err) {
      setError(`转换失败: ${err instanceof Error ? err.message : String(err)}`)
    }
  }, [])

  const handleBuild = useCallback(async () => {
    setBuilding(true)
    setError('')
    try {
      const iframe = iframeRef.current
      const doc = iframe?.contentDocument
      if (!doc?.body) {
        setError('iframe 未加载完成')
        return
      }

      const elements = extractFromDOM(doc.body)
      const maml = transform(elements)
      const xml = generateXML(maml)

      // 收集用户项目中的图片资源
      const resources: Record<string, string | ArrayBuffer> = {}
      const images = doc.querySelectorAll('img')
      for (const img of images) {
        const src = img.getAttribute('src')
        if (src && !src.startsWith('http') && !src.startsWith('data:')) {
          try {
            const resp = await fetch(`/_project/${src}`)
            const buf = await resp.arrayBuffer()
            resources[src] = buf
          } catch {
            // 跳过加载失败的资源
          }
        }
      }

      const blob = await buildMtz(xml, resources)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'lockscreen.mtz'
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      setError(`构建失败: ${err instanceof Error ? err.message : String(err)}`)
    } finally {
      setBuilding(false)
    }
  }, [])

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(mamlXml)
  }, [mamlXml])

  const handleDividerMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    draggingRef.current = true
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }, [])

  useEffect(() => {
    if (!import.meta.hot) return
    import.meta.hot.on('maml:project-changed', () => {
      setIframeKey(k => k + 1)
    })
  }, [])

  useEffect(() => {
    localStorage.setItem('maml-split-ratio', String(splitRatio))
  }, [splitRatio])

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current || !containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const ratio = ((e.clientX - rect.left) / rect.width) * 100
      setSplitRatio(Math.min(80, Math.max(20, ratio)))
    }
    const onMouseUp = () => {
      draggingRef.current = false
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [])

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-950 text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800 shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-sm font-semibold text-gray-300">MAML Preview</h1>
          <span className="text-xs text-gray-500 font-mono">{htmlFile}</span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/tofrankie/miui-maml"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors w-5 h-5"
            // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
            dangerouslySetInnerHTML={{ __html: githubSvg }}
          />
          <button
            onClick={handleRefresh}
            className="px-3 py-1.5 text-xs font-medium bg-gray-700 hover:bg-gray-600 rounded transition-colors"
          >
            刷新预览
          </button>
          <button
            onClick={handleGenerate}
            className="px-3 py-1.5 text-xs font-medium bg-blue-600 hover:bg-blue-500 rounded transition-colors"
          >
            转换 MAML
          </button>
          <button
            onClick={handleBuild}
            disabled={building}
            className="px-3 py-1.5 text-xs font-medium bg-green-600 hover:bg-green-500 rounded transition-colors disabled:opacity-50"
          >
            {building ? '构建中...' : '构建 .mtz'}
          </button>
        </div>
      </header>

      {/* Main content */}
      <div ref={containerRef} className="flex-1 flex overflow-hidden">
        {/* Preview */}
        <div className="flex flex-col" style={{ width: `${splitRatio}%` }}>
          <div className="bg-gray-800 text-gray-400 text-xs px-3 py-1 border-b border-gray-700">
            效果预览
          </div>
          <div className="flex-1 flex items-center justify-center bg-gray-900 p-4">
            <div
              className="bg-black rounded-xl overflow-hidden shadow-2xl border border-gray-700"
              style={{ width: 270, height: 480 }}
            >
              <iframe
                key={iframeKey}
                ref={iframeRef}
                src={`/_project/${htmlFile}`}
                title="preview"
                style={{
                  width: 1080,
                  height: 1920,
                  border: 'none',
                  transform: 'scale(0.25)',
                  transformOrigin: 'top left',
                }}
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          onMouseDown={handleDividerMouseDown}
          className="w-1 cursor-col-resize bg-gray-700 hover:bg-blue-500 active:bg-blue-400 transition-colors shrink-0"
        />

        {/* MAML Output */}
        <div className="flex flex-col" style={{ width: `${100 - splitRatio}%` }}>
          <div className="bg-gray-800 flex items-center justify-between px-3 py-1 border-b border-gray-700">
            <span className="text-xs text-gray-400">MAML 输出</span>
            {mamlXml && (
              <button
                onClick={handleCopy}
                className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
              >
                复制
              </button>
            )}
          </div>
          <div className="flex-1 overflow-auto bg-white">
            {error ? (
              <div className="p-4 text-sm text-red-500 font-mono">{error}</div>
            ) : mamlXml ? (
              <pre className="p-4 text-sm text-gray-800 font-mono whitespace-pre overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {/* eslint-disable-next-line react-dom/no-dangerously-set-innerhtml */}
                <code dangerouslySetInnerHTML={{ __html: highlightedXml }} />
              </pre>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                点击「转换 MAML」生成代码
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
