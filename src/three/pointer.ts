// The pointer across the whole window, -1..1 each way (the canvases ignore pointer events).
export const pointer = { x: 0, y: 0 }
let on = false
export function trackPointer() {
  if (on) return
  on = true
  addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1
    pointer.y = -((e.clientY / innerHeight) * 2 - 1)
  }, { passive: true })
}
