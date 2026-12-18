// Hero and cloudy-to-clear: one glass of water, drawn once and held on screen (CSS sticky) through
// both sections. It floats, turns slowly, leans towards the pointer, and clouds then clears with the scroll.
// The glass is drawn wherever .glass-anchor sits (page.css), so its place is set in CSS, per screen size.
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { Stage, type SceneProps } from './stage'
import { COLORS, PARTICLES, SPEED } from './config'
import { pick } from './quality'
import { progress, cloudAt } from './progress'
import { pointer } from './pointer'
import { glassMaterial, causticMaterial, shadowMaterial, backdropMaterial } from './materials'

const H = 2.2          // glass height
const BASE = 0.18      // thickness of the glass floor
const WATER = 1.58     // water line, from the glass bottom
const FIT = 3.0        // world height the anchor box stands for (glass plus the light under it)
const rInner = (y: number) => 0.64 + 0.135 * (y - BASE) / (H - BASE)

const v2 = (pts: number[][]) => pts.map(([x, y]) => new THREE.Vector2(x, y - H / 2))

function useGlass() {
  return useMemo(() => {
    // two parts drawn in a fixed order (inside first, then the outside over it): see-through glass
    // does not hide itself, so one mesh would draw its far inner floor over its near outer wall
    const inner = new THREE.LatheGeometry(v2([[0.788, H], [0.775, H - 0.01], [0.64, BASE], [0, BASE]]), 96)
    const outer = new THREE.LatheGeometry(v2([[0, 0], [0.655, 0], [0.685, 0.025], [0.822, H - 0.01], [0.81, H], [0.788, H]]), 96)
    const lift = BASE + 0.035 // the water's floor sits clear of the glass floor, so the two never fight
    const water = new THREE.LatheGeometry(v2([[0, lift], [rInner(lift) - 0.02, lift], [rInner(WATER) - 0.014, WATER], [0, WATER]]), 64)
    return { inner, outer, water }
  }, [])
}

interface Dot { r: number; a: number; y: number; s: number; v: number; ph: number }

function rand(min: number, max: number) { return min + Math.random() * (max - min) }

function Glass({ q, host, isStatic, still }: SceneProps) {
  const geo = useGlass()
  const group = useRef<THREE.Group>(null!)
  const lean = useRef({ x: 0, y: 0 })
  const cloud = useRef(0)
  const anchor = useMemo(() => host.closest('.glass-track')?.querySelector<HTMLElement>('.glass-anchor') ?? null, [host])
  const alone = !!still

  const mats = useMemo(() => ({
    glass: glassMaterial(q, alone),
    water: new THREE.MeshPhysicalMaterial({ color: '#cdebfb', transparent: true, opacity: 0.34, roughness: 0.08, metalness: 0, clearcoat: 1, depthWrite: false }),
    bubble: new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, roughness: 0, clearcoat: 1, depthWrite: false }),
    dirt: new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0 }),
    caustic: causticMaterial(),
    shadow: shadowMaterial(COLORS.navy, 0.22, 0.56), // round the base only: the glass is see-through
    backdrop: backdropMaterial(),
  }), [q, alone])

  // bubbles rise from the floor of the glass; the dirt swirls in the water while it is cloudy
  const nb = pick(q, PARTICLES.bubbles)
  const nd = pick(q, PARTICLES.dirt)
  const inner = rInner(BASE) - 0.07
  const bubbles = useMemo<Dot[]>(() => Array.from({ length: nb }, () => ({ r: Math.sqrt(Math.random()) * inner, a: rand(0, 6.28), y: rand(BASE, WATER), s: rand(0.012, 0.035), v: rand(0.6, 1.4), ph: rand(0, 6.28) })), [nb, inner])
  const dirt = useMemo<Dot[]>(() => Array.from({ length: nd }, () => ({ r: Math.sqrt(Math.random()) * inner, a: rand(0, 6.28), y: rand(BASE + 0.05, WATER - 0.05), s: rand(0.012, 0.04), v: rand(0.15, 0.45), ph: rand(0, 6.28) })), [nd, inner])
  const bubbleMesh = useRef<THREE.InstancedMesh>(null!)
  const dirtMesh = useRef<THREE.InstancedMesh>(null!)
  const colored = useRef(false)

  const m = useMemo(() => new THREE.Matrix4(), [])
  const pos = useMemo(() => new THREE.Vector3(), [])
  const quat = useMemo(() => new THREE.Quaternion(), [])
  const scl = useMemo(() => new THREE.Vector3(), [])
  const eul = useMemo(() => new THREE.Euler(), [])
  const clear = useMemo(() => new THREE.Color('#cdebfb'), [])
  const muddy = useMemo(() => new THREE.Color(COLORS.cloudy), [])
  const fit = useRef({ x: 0, y: 0, s: 1, n: 0 })

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const d = Math.min(dt, 0.05)

    // place the glass on its anchor box (measured every few frames; layout changes rarely)
    const f = fit.current
    if (anchor && !alone && f.n-- <= 0) {
      f.n = 15
      const cr = state.gl.domElement.getBoundingClientRect()
      const ar = anchor.getBoundingClientRect()
      const vp = state.viewport.getCurrentViewport(state.camera, [0, 0, 0])
      f.x = (((ar.left + ar.width / 2 - cr.left) / cr.width) * 2 - 1) * vp.width / 2
      f.y = -(((ar.top + ar.height / 2 - cr.top) / cr.height) * 2 - 1) * vp.height / 2
      f.s = (ar.height / cr.height) * vp.height / FIT
      const b = mats.backdrop.uniforms
      b.uRes.value.set(cr.width * state.viewport.dpr, cr.height * state.viewport.dpr)
      b.uGlow.value.set((ar.left + ar.width / 2 - cr.left) / cr.width, 1 - (ar.top + ar.height / 2 - cr.top) / cr.height)
      b.uGlowR.value = (ar.height / cr.height) * 0.55
    } else if (alone) {
      const vp = state.viewport.getCurrentViewport(state.camera, [0, 0, 0])
      f.x = 0; f.y = 0; f.s = vp.height / FIT
    }

    // cloudiness follows the scroll, eased
    const target = isStatic ? 0 : cloudAt(progress.clarity)
    cloud.current += (target - cloud.current) * Math.min(1, d * SPEED.scrollEase)
    const c = cloud.current

    const g = group.current
    const lx = isStatic ? 0 : pointer.x * SPEED.mouseFollow
    const ly = isStatic ? 0 : pointer.y * SPEED.mouseFollow * 0.4
    lean.current.x += (lx - lean.current.x) * Math.min(1, d * 2)
    lean.current.y += (ly - lean.current.y) * Math.min(1, d * 2)
    g.position.set(f.x, f.y + (isStatic ? 0 : Math.sin(t * SPEED.glassFloat) * 0.04 * f.s), 0)
    g.scale.setScalar(f.s)
    g.rotation.set(0.16 - lean.current.y, (isStatic ? 0.4 : t * SPEED.glassSpin) + lean.current.x, -lean.current.x * 0.12)

    mats.water.color.copy(clear).lerp(muddy, c)
    mats.water.opacity = 0.34 + c * 0.52
    mats.caustic.uniforms.uTime.value = isStatic ? 2.0 : t * 0.35
    mats.caustic.uniforms.uStrength.value = 0.55 * (1 - c * 0.8)

    // bubbles
    const rise = isStatic ? 0 : d * SPEED.bubbleRise
    bubbles.forEach((b, i) => {
      b.y += rise * b.v
      if (b.y > WATER - 0.04) { b.y = BASE + 0.03; b.a = rand(0, 6.28); b.r = Math.sqrt(Math.random()) * inner }
      const w = Math.sin(t * 3 + b.ph) * 0.012
      pos.set(Math.cos(b.a) * b.r + w, b.y - H / 2, Math.sin(b.a) * b.r)
      scl.setScalar(b.s * (1 - c * 0.7))
      m.compose(pos, quat.identity(), scl)
      bubbleMesh.current.setMatrixAt(i, m)
    })
    bubbleMesh.current.instanceMatrix.needsUpdate = true

    // dirt: swirls while cloudy, sinks and vanishes as the water clears
    if (!colored.current) {
      const col = new THREE.Color()
      dirt.forEach((_, i) => dirtMesh.current.setColorAt(i, col.set(COLORS.contaminants[i % 5])))
      if (dirtMesh.current.instanceColor) dirtMesh.current.instanceColor.needsUpdate = true
      colored.current = true
    }
    dirt.forEach((p, i) => {
      p.a += (isStatic ? 0 : d) * p.v
      const y = BASE + 0.03 + (p.y - BASE) * c + Math.sin(t * 0.7 + p.ph) * 0.04 * c
      pos.set(Math.cos(p.a) * p.r, y - H / 2, Math.sin(p.a) * p.r)
      quat.setFromEuler(eul.set(p.ph + t * p.v, p.a, 0))
      scl.setScalar(p.s * Math.min(1, c * 1.4))
      m.compose(pos, quat, scl)
      dirtMesh.current.setMatrixAt(i, m)
    })
    dirtMesh.current.instanceMatrix.needsUpdate = true
  })

  const floor = -H / 2 - 0.002
  return (
    <>
      {!alone && (
        <mesh position={[0, 0, -4]} material={mats.backdrop} renderOrder={-1}>
          <planeGeometry args={[60, 30]} />
        </mesh>
      )}
      <group ref={group}>
        <mesh geometry={geo.inner} material={mats.glass} renderOrder={3} />
        <mesh geometry={geo.outer} material={mats.glass} renderOrder={4} />
        <mesh geometry={geo.water} material={mats.water} renderOrder={1} />
        <instancedMesh ref={bubbleMesh} args={[undefined, mats.bubble, nb]} renderOrder={2} frustumCulled={false}>
          <sphereGeometry args={[1, 10, 8]} />
        </instancedMesh>
        <instancedMesh ref={dirtMesh} args={[undefined, mats.dirt, nd]} frustumCulled={false}>
          <icosahedronGeometry args={[1, 0]} />
        </instancedMesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, floor, 0]} material={mats.shadow}>
          <planeGeometry args={[2.4, 2.4]} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.25, floor + 0.001, 0.35]} material={mats.caustic}>
          <planeGeometry args={[3.2, 3.2]} />
        </mesh>
      </group>
    </>
  )
}

export default function GlassScene(props: SceneProps) {
  return (
    <Stage q={props.q} host={props.host} isStatic={props.isStatic} camera={{ position: [0, 0, 6.2], fov: 35 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <Environment resolution={props.q.tier === 'high' ? 256 : 64} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 2]} scale={[8, 2, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={2} color={COLORS.sky} position={[-5, 1, 0]} scale={[2, 6, 1]} rotation={[0, Math.PI / 2, 0]} />
        <Lightformer form="rect" intensity={2} position={[5, 1, 0]} scale={[2, 6, 1]} rotation={[0, -Math.PI / 2, 0]} />
        <Lightformer form="ring" intensity={1.5} color={COLORS.ice} position={[0, 0, -6]} scale={4} />
      </Environment>
      <Glass {...props} />
    </Stage>
  )
}
