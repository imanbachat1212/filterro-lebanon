// The canvas every scene shares: pixel ratio by tier, pauses off screen, fades in once drawn.
import { useEffect, type ReactNode } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import type { Quality } from './quality'

export interface SceneProps { q: Quality; host: HTMLElement; isStatic: boolean; still: string | null }

// Renders only while the host is on screen and the tab is visible.
function Pauser({ host }: { host: HTMLElement }) {
  const setFrameloop = useThree((s) => s.setFrameloop)
  useEffect(() => {
    let seen = true
    const paused = () => document.documentElement.classList.contains('motion-paused')
    const apply = () => setFrameloop(seen && !document.hidden && !paused() ? 'always' : 'never')
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; apply() })
    io.observe(host)
    document.addEventListener('visibilitychange', apply)
    addEventListener('naqaa:motion', apply)
    apply()
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', apply); removeEventListener('naqaa:motion', apply) }
  }, [host, setFrameloop])
  return null
}

// A static scene draws a few frames (for the environment light), then rests; marks itself ready.
function Settle({ host }: { host: HTMLElement }) {
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    let n = 0
    const tick = () => {
      invalidate()
      if (++n < 12) requestAnimationFrame(tick)
      else host.dataset.ready = '1'
    }
    tick()
  }, [host, invalidate])
  return null
}

export function Stage({ q, host, isStatic, camera, children }: {
  q: Quality; host: HTMLElement; isStatic: boolean
  camera: { position: [number, number, number]; fov: number; near?: number; far?: number }
  children: ReactNode
}) {
  return (
    <Canvas
      dpr={q.dpr}
      camera={camera}
      frameloop={isStatic ? 'demand' : 'always'}
      gl={{ antialias: q.tier === 'high', alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => requestAnimationFrame(() => requestAnimationFrame(() => host.classList.add('is-live')))}
      aria-hidden="true"
      tabIndex={-1}
    >
      {isStatic ? <Settle host={host} /> : <Pauser host={host} />}
      {children}
    </Canvas>
  )
}
