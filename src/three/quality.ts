// What this device can do: WebGL at all, a high or low tier, a pixel-ratio range, reduced motion.
export type Tier = 'high' | 'low'

export interface Quality {
  webgl: boolean
  tier: Tier
  dpr: [number, number]
  reduced: boolean
  rtl: boolean
}

// Creating a test context is slow on weak phones, so it runs only when the 3D is about to start.
export function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export function detect(): Quality {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  const coarse = matchMedia('(pointer: coarse)').matches
  const small = innerWidth < 820
  const weak = (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4 || !!nav.connection?.saveData
  const tier: Tier = (coarse && small) || weak ? 'low' : 'high'
  const ratio = devicePixelRatio || 1
  return {
    webgl: true, // checked by client.ts just before the 3D starts
    tier,
    dpr: tier === 'high' ? [1, Math.min(ratio, 1.75)] : [1, Math.min(ratio, 1.25)],
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
    rtl: document.documentElement.dir === 'rtl',
  }
}

export const pick = <T,>(q: Quality, v: { high: T; low: T }) => v[q.tier]
