// After `vite build` and the SSR build of src/entry-server.tsx: write the rendered page into each
// HTML file, swap the dev bundle for the design kit's scripts and the 3D loader, and tidy up.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssr = path.join(root, 'dist-ssr')
const { render } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href)

// the 3D loader's built file (it imports React, three.js and the scenes later, on its own)
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'))
const client = manifest['src/three/client.ts']
if (!client) throw new Error('prerender: no 3D loader in the manifest')

const KIT = ['/assets/system.js', '/assets/motion/motion.js', '/assets/layout/layout.js']
  .map((src) => `<script type="module" src="${src}"></script>`)
  .concat(`<script type="module" src="/${client.file}"></script>`)
  .join('\n')

for (const [lang, file] of [['ar', 'index.html'], ['en', 'en/index.html']]) {
  const at = path.join(dist, file)
  let html = fs.readFileSync(at, 'utf8')
  const { page, bar, faq } = render(lang)
  html = html
    .replace(/<script type="module" crossorigin src="[^"]+"><\/script>\n?/g, '')
    .replace(/<link rel="modulepreload" crossorigin href="\/build\/[^"]+">\n?/g, '')
    .replace(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema.org", ?"@type": ?"FAQPage".*?<\/script>/s, `<script type="application/ld+json">${faq}</script>`)
    .replace('<div id="root"></div>', `${page}\n${bar}\n${KIT}`)
  if (html.includes('id="root"')) throw new Error(`prerender: no root in ${file}`)
  fs.writeFileSync(at, html)
  console.log(`prerendered ${file} (${lang})`)
}

// the dev entry (src/main.tsx) is built too but no page loads it; the 3D chunks stay in dist/build
for (const [key, entry] of Object.entries(manifest)) {
  if (key.endsWith('.html') || key.startsWith('_main-')) fs.rmSync(path.join(dist, entry.file), { force: true })
}
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true })
fs.rmSync(ssr, { recursive: true, force: true })
