/* eslint-disable antfu/no-top-level-await */
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { createServer } from 'vite'

const appDir = resolve('.')

// Test 1: from app directory
const s1 = await createServer({
  root: '.',
  configFile: false,
  plugins: [react(), tailwindcss()],
  server: { port: 3005 },
})
await s1.listen()
const r1 = await fetch('http://localhost:3005/@react-refresh')
console.log('FROM APP DIR - /@react-refresh Content-Type:', r1.headers.get('content-type'))
await s1.close()

// Test 2: from different directory (simulating CLI)
process.chdir('/tmp')
const s2 = await createServer({
  root: appDir,
  configFile: false,
  plugins: [react(), tailwindcss()],
  server: { port: 3006 },
})
await s2.listen()
const r2 = await fetch('http://localhost:3006/@react-refresh')
console.log('FROM /tmp   - /@react-refresh Content-Type:', r2.headers.get('content-type'))
await s2.close()
