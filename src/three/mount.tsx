// Loads one scene into its host, with React and three.js, the first time it nears the screen.
import { createRoot } from 'react-dom/client'
import type { Quality } from './quality'
import { initScroll } from './scroll'
import { trackPointer } from './pointer'

const scenes = {
  glass: () => import('./GlassScene'),
  ro: () => import('./ROSystemScene'),
  services: () => import('./ServiceIcons'),
  drop: () => import('./DropScene'),
}

export async function mount(host: HTMLElement, q: Quality, still: string | null) {
  const name = host.dataset.scene as keyof typeof scenes
  const isStatic = q.reduced || !!still
  if (!isStatic) {
    initScroll()
    trackPointer()
  }
  const { default: Scene } = await scenes[name]()
  const el = host.querySelector<HTMLElement>('.scene__gl')
  if (!el) return
  createRoot(el).render(<Scene q={q} host={host} isStatic={isStatic} still={still} />)
}
