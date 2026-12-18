// Every knob for the 3D scenes in one place: colours, particle counts per device tier, speeds.
// Change a value here and rebuild (npm run build); nothing else needs to change.

export const COLORS = {
  navy: '#0B2F6B',
  blue: '#1668C7',
  sky: '#3BAEF0',
  ice: '#EAF5FC',
  white: '#FFFFFF',
  // the water before filtering, and the five things it carries (same order as the labels)
  cloudy: '#8A6A3E',
  contaminants: ['#9A4B2A', '#E8E2D0', '#CFDB6E', '#C2A26B', '#F4F4F4'], // rust, limescale, chlorine, sand, salts
  // what each of the five RO stages catches
  trapped: [
    ['#C2A26B', '#9A4B2A'], // 1 sediment: sand, rust
    ['#CFDB6E'],            // 2 granular carbon: chlorine
    ['#6B5A3A'],            // 3 carbon block: organic matter
    ['#FFFFFF', '#8D99A6'], // 4 RO membrane: salts, metals
    ['#A9B8A0'],            // 5 final carbon: taste and odour
  ],
}

// Particle counts: 'high' on desktops and strong devices, 'low' on phones and weak ones.
export const PARTICLES = {
  bubbles: { high: 70, low: 26 },
  dirt: { high: 240, low: 90 },      // in the cloudy glass
  trapped: { high: 44, low: 18 },    // per RO stage
  splash: { high: 48, low: 22 },     // droplets in the final splash
}

// Speeds (1 = as designed). Lower to calm the page, raise to liven it.
export const SPEED = {
  glassSpin: 0.18,     // radians a second
  glassFloat: 0.8,     // bob cycles
  mouseFollow: 0.35,   // how far the glass leans towards the pointer (radians at the screen edge)
  bubbleRise: 0.32,    // units a second
  flow: 1,             // water dashes in the RO pipes
  scrollEase: 4,       // how quickly the scenes catch up with the scroll (higher = snappier)
  dropFall: 0.85,      // seconds the final drop takes to fall
  ripple: 4,           // seconds between the idle ripples under the phone number
}
