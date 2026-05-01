import { spawn } from 'node:child_process'
import { resolve } from 'node:path'

interface DevOptions {
  port: string
  file: string
}

export async function dev(dir: string, options: DevOptions) {
  const projectDir = resolve(dir)
  const appDir = resolve(import.meta.dirname, '../../app')
  const viteBin = resolve(appDir, 'node_modules/.bin/vite')

  const child = spawn(viteBin, ['--port', options.port], {
    cwd: appDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      MAML_PROJECT_DIR: projectDir,
    },
  })

  child.on('exit', code => process.exit(code ?? 0))
}
