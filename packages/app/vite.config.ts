import type { Plugin } from 'vite'
import { existsSync, readFileSync, watch } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const MIME: Record<string, string> = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
}

const projectDir = resolve(process.env.MAML_PROJECT_DIR || process.cwd())

export default defineConfig({
  plugins: [react(), tailwindcss(), mamlServeProject()],
  server: {
    port: 3000,
  },
})

const TEXT_EXTS = ['.html', '.htm', '.css', '.js', '.json', '.svg']
const WATCH_EXTS = [...TEXT_EXTS, '.png', '.jpg', '.jpeg', '.gif', '.webp']

function mamlServeProject(): Plugin {
  return {
    name: 'maml-serve-project',
    handleHotUpdate({ file }) {
      if (file.startsWith(projectDir)) return []
      return undefined
    },
    configureServer(server) {
      // 监听项目文件变更，触发 iframe 局部刷新
      let timer: ReturnType<typeof setTimeout> | null = null
      watch(projectDir, { recursive: true }, (_event, filename) => {
        if (!filename) return
        if (!WATCH_EXTS.includes(extname(filename as string))) return
        if (timer) clearTimeout(timer)
        timer = setTimeout(
          () => server.ws.send({ type: 'custom', event: 'maml:project-changed' }),
          100
        )
      })

      // 用户项目文件映射到 /_project/ 前缀
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '/').split('?')[0]
        if (!url.startsWith('/_project/')) return next()

        const relativePath = url.slice('/_project/'.length)
        const filePath = join(projectDir, relativePath)
        if (existsSync(filePath)) {
          const ext = extname(filePath)
          if (TEXT_EXTS.includes(ext)) {
            let content = readFileSync(filePath, 'utf-8')
            if (ext === '.html' || ext === '.htm') {
              const resetStyle = '<style>body{margin:0;background-color:transparent}</style>'
              if (/<head\s[^>]*>/i.test(content)) {
                content = content.replace(/<head(\s[^>]*)?>/i, m => `${m}${resetStyle}`)
              } else {
                content = resetStyle + content
              }
            }
            res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream')
            res.end(content)
          } else {
            const buf = readFileSync(filePath)
            res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream')
            res.end(buf)
          }
          return
        }
        res.statusCode = 404
        res.end('Not found')
      })
    },
  }
}
