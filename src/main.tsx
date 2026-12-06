// Dev only (npm run dev): render in the browser, then load the design kit's scripts, which read the
// finished DOM. The production build is prerendered by scripts/prerender.mjs and ships no React.
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import App, { ActionBar } from './App'
import type { Lang } from './content'

const lang: Lang = document.documentElement.lang === 'en' ? 'en' : 'ar'

flushSync(() => createRoot(document.getElementById('root')!).render(<App lang={lang} />))
const bar = document.createElement('div')
document.body.appendChild(bar)
flushSync(() => createRoot(bar).render(<ActionBar lang={lang} />))
bar.replaceWith(...bar.childNodes)

for (const src of ['/assets/system.js', '/assets/motion/motion.js', '/assets/layout/layout.js']) {
  const s = document.createElement('script')
  s.type = 'module'
  s.src = src
  document.body.appendChild(s)
}
