// The page's only script of its own: small, loaded on every visit. It decides whether 3D runs here,
// adds the card tilt, and loads each 3D scene (React, three.js, GSAP) only when it nears the screen.
//   - no WebGL or reduced motion: the page stays static (html.is-static) with still images.
//   - phones and weak devices: the 3D starts on the first touch or scroll; until then the still shows.
//   - ?still=<scene> renders one scene alone, at rest (used to make the still images).
import { detect, hasWebGL, type Quality } from './quality'

const q = detect()
const root = document.documentElement
const still = new URLSearchParams(location.search).get('still')

if (q.reduced || still) root.classList.add('is-static')
if (still) root.dataset.still = still

tilt(q)

if (still) start()
else if (q.tier === 'high') afterLoad(start)
else firstInput(start)

function start() {
  q.webgl = hasWebGL()
  root.dataset.gl = q.webgl ? 'on' : 'off'
  if (!q.webgl) {
    root.classList.add('is-static') // no WebGL here: the stills stay, nothing sticks
    return
  }
  if (!q.reduced && !still) motionToggle()
  const hosts = [...document.querySelectorAll<HTMLElement>('[data-scene]')]
    .filter((h) => !still || still.startsWith(h.dataset.scene === 'services' ? 'icon' : h.dataset.scene!))
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      io.unobserve(e.target)
      import('./mount').then((m) => m.mount(e.target as HTMLElement, q, still))
    }
  }, { rootMargin: '50% 0px' })
  hosts.forEach((h) => io.observe(h))
}

function afterLoad(fn: () => void) {
  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300))
  if (document.readyState === 'complete') idle()
  else addEventListener('load', idle, { once: true })
}

function firstInput(fn: () => void) {
  const events = ['pointerdown', 'touchstart', 'scroll', 'keydown', 'wheel'] as const
  const go = () => {
    events.forEach((e) => removeEventListener(e, go))
    fn()
  }
  events.forEach((e) => addEventListener(e, go, { once: true, passive: true }))
}

// The service cards lean a few degrees towards the pointer (mouse and pen only, never under reduced motion).
function tilt(q: Quality) {
  if (q.reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
  for (const card of document.querySelectorAll<HTMLElement>('[data-tilt]')) {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      card.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`)
      card.style.setProperty('--tilt-y', `${(x * 8).toFixed(2)}deg`)
    })
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg')
      card.style.setProperty('--tilt-y', '0deg')
    })
  }
}

// The pause button: every scene stops on its current frame (stage.tsx listens for 'naqaa:motion').
function motionToggle() {
  const btn = document.querySelector<HTMLButtonElement>('.motion-toggle')
  if (!btn) return
  const set = (paused: boolean) => {
    root.classList.toggle('motion-paused', paused)
    btn.setAttribute('aria-pressed', String(paused))
    btn.setAttribute('aria-label', (paused ? btn.dataset.play : btn.dataset.pause) || '')
    try { localStorage.setItem('naqaa-motion', paused ? 'paused' : 'on') } catch { /* private mode */ }
    dispatchEvent(new Event('naqaa:motion'))
  }
  let saved = false
  try { saved = localStorage.getItem('naqaa-motion') === 'paused' } catch { /* private mode */ }
  set(saved)
  btn.hidden = false
  btn.addEventListener('click', () => set(!root.classList.contains('motion-paused')))
}
