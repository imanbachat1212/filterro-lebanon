// After `vite build` and the SSR build of src/entry-server.tsx: write the rendered page into each
// HTML file, swap the React bundle for the design kit's scripts, and drop what no page loads.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssr = path.join(root, 'dist-ssr')
const { render } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href)

const KIT = ['/assets/system.js', '/assets/motion/motion.js', '/assets/layout/layout.js']
  .map((src) => `<script type="module" src="${src}"></script>`).join('\n')

for (const [lang, file] of [['ar', 'index.html'], ['en', 'en/index.html']]) {
  const at = path.join(dist, file)
  let html = fs.readFileSync(at, 'utf8')
  const { page, bar } = render(lang)
  html = html
    .replace(/<script type="module" crossorigin src="[^"]+"><\/script>\n?/g, '')
    .replace(/<link rel="modulepreload" crossorigin href="\/build\/[^"]+">\n?/g, '')
    .replace('<div id="root"></div>', `${page}\n${bar}\n${KIT}`)
  if (html.includes('id="root"')) throw new Error(`prerender: no root in ${file}`)
  fs.writeFileSync(at, html)
  console.log(`prerendered ${file} (${lang})`)
}

fs.rmSync(path.join(dist, 'build'), { recursive: true, force: true })
fs.rmSync(ssr, { recursive: true, force: true })
