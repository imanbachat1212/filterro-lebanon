// Scroll progress shared by the scroll layer (scroll.ts, GSAP) and the scenes. 0..1 each.
export const progress = { clarity: 0, ro: 0 }

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// How cloudy the glass is through the cloudy-to-clear section: it clouds as the section arrives,
// holds while the labels show, then clears.
export const cloudAt = (p: number) => smooth(0.02, 0.16, p) * (1 - smooth(0.5, 0.82, p))

// The RO section has seven stops: 0 the whole unit, 1-5 the stages, 6 the tap.
export const STOPS = 7
export const stopAt = (p: number) => Math.min(STOPS - 1, Math.max(0, Math.round(p * (STOPS - 1))))
