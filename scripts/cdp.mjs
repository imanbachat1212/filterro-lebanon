// A small headless-Chrome driver (Chrome DevTools Protocol over Node's built-in WebSocket, Node 22+).
// Used by scripts/stills.mjs to render the 3D still images, and handy for checking the 3D in a real
// browser: it serves dist/ itself on 127.0.0.1.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import http from 'node:http'
import { spawn } from 'node:child_process'

const CHROMES = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].filter(Boolean)

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2' }

export function serve(root) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
      if (p.endsWith('/')) p += 'index.html'
      const file = path.join(root, p)
      if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end(); return }
      res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' })
      fs.createReadStream(file).pipe(res)
    })
    server.listen(0, '127.0.0.1', () => resolve({ server, origin: `http://127.0.0.1:${server.address().port}` }))
  })
}

export async function launch({ width = 1440, height = 900, gpu = true } = {}) {
  const bin = CHROMES.find((c) => fs.existsSync(c))
  if (!bin) throw new Error('cdp: no Chrome found (set CHROME=/path/to/chrome)')
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'naqaa-chrome-'))
  const args = [`--user-data-dir=${dir}`, '--headless=new', '--remote-debugging-port=0', '--no-first-run',
    '--no-default-browser-check', '--hide-scrollbars', `--window-size=${width},${height}`, '--force-color-profile=srgb']
  if (gpu) args.push('--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist')
  else args.push('--disable-gpu', '--disable-webgl', '--disable-3d-apis')
  const proc = spawn(bin, [...args, 'about:blank'], { stdio: 'ignore' })
  const portFile = path.join(dir, 'DevToolsActivePort')
  for (let i = 0; i < 100 && !fs.existsSync(portFile); i++) await sleep(100)
  const [port, wsPath] = fs.readFileSync(portFile, 'utf8').trim().split('\n')
  const ws = new WebSocket(`ws://127.0.0.1:${port}${wsPath}`)
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j })
  let id = 0
  const pending = new Map()
  const listeners = []
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data)
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id)
      pending.delete(msg.id)
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
    } else if (msg.method) listeners.forEach((l) => l(msg))
  }
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const n = ++id
    pending.set(n, { resolve, reject })
    ws.send(JSON.stringify({ id: n, method, params, sessionId }))
  })
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
  const page = (method, params) => send(method, params, sessionId)
  const errors = []
  listeners.push((m) => {
    if (m.sessionId !== sessionId) return
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text)
    if (m.method === 'Runtime.consoleAPICalled' && (m.params.type === 'error' || m.params.type === 'warning'))
      errors.push(`console.${m.params.type}: ` + m.params.args.map((a) => a.value ?? a.description ?? '').join(' '))
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`log: ${m.params.entry.text} ${m.params.entry.url || ''}`)
  })
  await page('Runtime.enable')
  await page('Log.enable')
  await page('Page.enable')
  return {
    page, errors,
    async size(w, h, mobile = false) {
      await page('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile })
      await page('Emulation.setTouchEmulationEnabled', mobile ? { enabled: true, maxTouchPoints: 5 } : { enabled: false })
    },
    async media(reduced) {
      await page('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] })
    },
    async go(url) {
      const loaded = new Promise((r) => listeners.push((m) => m.method === 'Page.loadEventFired' && m.sessionId === sessionId && r()))
      await page('Page.navigate', { url })
      await loaded
    },
    async eval(expr) {
      const r = await page('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'eval failed')
      return r.result.value
    },
    async shot(file, opts = {}) {
      const r = await page('Page.captureScreenshot', { format: file.endsWith('.png') ? 'png' : 'jpeg', quality: 85, ...opts })
      fs.writeFileSync(file, Buffer.from(r.data, 'base64'))
    },
    async close() {
      try { await send('Browser.close') } catch {}
      proc.kill()
      await sleep(200)
      fs.rmSync(dir, { recursive: true, force: true })
    },
  }
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
