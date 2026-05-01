#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const appDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const projectDir = resolve(process.argv[2] || '.')
const port = process.argv[3] || '3000'
// const file = process.argv[4] || 'index.html'

process.env.MAML_PROJECT_DIR = projectDir

const viteBin = resolve(appDir, 'node_modules/.bin/vite')

const child = spawn(viteBin, ['--port', port], {
  cwd: appDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    MAML_PROJECT_DIR: projectDir,
  },
})

child.on('exit', code => process.exit(code ?? 0))
