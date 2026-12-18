// The scroll layer: GSAP ScrollTrigger reads how far each tall section has scrolled (no pinning
// by script: the sections hold their pictures with CSS position: sticky, so scrolling stays native).
// It feeds the scenes (progress.ts) and switches the HTML text with data attributes.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { progress, cloudAt, stopAt } from './progress'

let ready = false
export function initScroll() {
  if (ready) return
  ready = true
  gsap.registerPlugin(ScrollTrigger)

  const clarity = document.getElementById('clarity')
  if (clarity) {
    ScrollTrigger.create({
      trigger: clarity, start: 'top 75%', end: 'bottom bottom',
      onUpdate: (s) => {
        progress.clarity = s.progress
        clarity.dataset.state = s.progress < 0.56 ? 'before' : 'after'
        clarity.style.setProperty('--cloud', cloudAt(s.progress).toFixed(3))
      },
    })
  }

  const how = document.getElementById('how')
  if (how) {
    ScrollTrigger.create({
      trigger: how, start: 'top top', end: 'bottom bottom',
      onUpdate: (s) => {
        progress.ro = s.progress
        const stop = String(stopAt(s.progress))
        if (how.dataset.stop !== stop) how.dataset.stop = stop
      },
    })
  }
  ScrollTrigger.refresh()
}
