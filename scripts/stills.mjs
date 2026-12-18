// Renders the still images the page shows before the 3D loads, and instead of it when WebGL is off
// or the visitor asks for reduced motion. Each scene is drawn alone, at rest (the page's ?still= mode).
//   npm run build && node scripts/stills.mjs && npm run build
// Writes public/assets/3d/*.webp. Run it again after changing a scene's look.
import fs from 'node:fs'
import path from 'node:path'
import { serve, launch, sleep } from './cdp.mjs'

const root = path.resolve(import.meta.dirname, '..')
const out = path.join(root, 'public/assets/3d')
fs.mkdirSync(out, { recursive: true })

const STILLS = [
  { still: 'glass', file: 'glass.webp', w: 900, h: 900, clear: true },
  { still: 'glass', file: 'glass-480.webp', w: 480, h: 480, clear: true },
  { still: 'ro', file: 'ro.webp', w: 1600, h: 700 },
  { still: 'icon-0', file: 'icon-install.webp', w: 320, h: 320, clear: true },
  { still: 'icon-1', file: 'icon-maintain.webp', w: 320, h: 320, clear: true },
  { still: 'icon-2', file: 'icon-filters.webp', w: 320, h: 320, clear: true },
]

const { server, origin } = await serve(path.join(root, 'dist'))
const b = await launch({ width: 1600, height: 900 })
try {
  for (const s of STILLS) {
    await b.size(s.w, s.h)
    await b.page('Emulation.setDefaultBackgroundColorOverride', s.clear ? { color: { r: 0, g: 0, b: 0, a: 0 } } : {})
    await b.go(`${origin}/?still=${s.still}`)
    const scene = s.still.startsWith('icon') ? 'services' : s.still
    for (let i = 0; i < 100; i++) {
      if (await b.eval(`!!document.querySelector('[data-scene="${scene}"][data-ready]')`)) break
      await sleep(200)
    }
    await sleep(800)
    await b.shot(path.join(out, s.file), { format: 'webp', quality: 82 })
    console.log(`wrote public/assets/3d/${s.file}`)
  }
  if (b.errors.length) console.log('page errors:\n  ' + [...new Set(b.errors)].join('\n  '))
} finally {
  await b.close()
  server.close()
}
