// The five-stage filter under the sink. The section is tall and its picture sticks (CSS); the scroll
// (progress.ro) walks the camera from the whole unit to each cartridge, then to the tap. Water flows
// through the pipes stage by stage, getting cleaner; each cartridge lights up and catches its particles.
// Water runs in reading order: right to left on the Arabic page, left to right on the English one.
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Environment, Lightformer, Html } from '@react-three/drei'
import { Stage, type SceneProps } from './stage'
import { COLORS, PARTICLES, SPEED } from './config'
import { pick } from './quality'
import { progress, STOPS } from './progress'
import { pointer } from './pointer'
import { glassMaterial, flowMaterial, streamMaterial, shadowMaterial } from './materials'

const SPACING = 1.5
const CAP_TOP = 1.0
const FLOOR = -0.98
// the water gets cleaner after every stage: inlet, after 1..4, outlet
const WATER = ['#8A6A3E', '#A68D63', '#9FB3B8', '#7FC3E6', COLORS.sky, '#6CD0FF']

const clamp = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
const rand = (a: number, b: number) => a + Math.random() * (b - a)

// a filter core with folds (sediment, membrane) or rough grain (carbon)
function core(r: number, h: number, folds: number, depth: number) {
  const g = new THREE.CylinderGeometry(r, r, h, Math.max(32, folds * 4), 1)
  const p = g.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i)
    const d = Math.hypot(x, z)
    if (d < 0.01) continue
    const a = Math.atan2(z, x)
    const k = 1 + depth * (folds ? Math.cos(a * folds) : Math.sin(a * 37) * Math.cos(a * 23))
    p.setX(i, (x / d) * r * k)
    p.setZ(i, (z / d) * r * k)
  }
  g.computeVertexNormals()
  return g
}

const MEDIA = [
  { geo: () => core(0.22, 1.32, 22, 0.06), color: '#EFE8DA', rough: 0.9 },  // sediment: pleated
  { geo: () => core(0.22, 1.32, 0, 0.05), color: '#25292D', rough: 1 },    // granular carbon
  { geo: () => core(0.22, 1.32, 0, 0.01), color: '#3A3E43', rough: 0.95 }, // carbon block
  { geo: () => core(0.21, 1.32, 9, 0.03), color: '#F4F7FB', rough: 0.6 },   // RO membrane, wound
  { geo: () => core(0.16, 1.32, 0, 0.02), color: '#2C3034', rough: 0.9 },   // final carbon, slimmer
]

interface Grain { stage: number; from: THREE.Vector3; to: THREE.Vector3; delay: number; s: number; spin: number }

function System({ q, host, isStatic }: SceneProps) {
  const s = q.rtl ? -1 : 1
  const xs = useMemo(() => [0, 1, 2, 3, 4].map((i) => s * (i - 2) * SPACING), [s])
  const xin = xs[0] - s * 1.4
  const xtap = xs[4] + s * 1.7
  const spout = xtap + s * 0.55

  const names = useMemo(() => [...host.closest('section')!.querySelectorAll('.ro__stage h3')].map((h) => h.textContent ?? ''), [host])

  const mats = useMemo(() => ({
    housing: glassMaterial(q, false, { color: '#e3f3fd', thickness: 0.12, attenuationDistance: 6 }),
    cap: new THREE.MeshStandardMaterial({ color: '#EEF3F8', roughness: 0.35 }),
    capBand: new THREE.MeshStandardMaterial({ color: COLORS.blue, roughness: 0.4 }),
    bracket: new THREE.MeshStandardMaterial({ color: '#D9E4EF', roughness: 0.5 }),
    chrome: new THREE.MeshStandardMaterial({ color: '#dfe6ee', metalness: 1, roughness: 0.14 }),
    media: MEDIA.map((m) => new THREE.MeshStandardMaterial({ color: m.color, roughness: m.rough, emissive: COLORS.sky, emissiveIntensity: 0 })),
    ring: [0, 1, 2, 3, 4].map(() => new THREE.MeshBasicMaterial({ color: COLORS.sky, transparent: true, opacity: 0.15 })),
    pipes: WATER.map((c) => flowMaterial(c)),
    stream: streamMaterial(),
    glass: glassMaterial(q, true), // the small cup: a clear shell is enough at its size
    cupWater: new THREE.MeshPhysicalMaterial({ color: COLORS.sky, transparent: true, opacity: 0.5, roughness: 0.05, depthWrite: false }),
    floor: new THREE.MeshStandardMaterial({ color: '#0E3878', roughness: 0.9 }),
    back: new THREE.MeshBasicMaterial({ color: COLORS.navy }),
    shadow: shadowMaterial('#000814', 0.35),
    grain: new THREE.MeshStandardMaterial({ roughness: 0.8 }),
  }), [q])

  const geo = useMemo(() => {
    const at = (pts: number[][]) => new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, 'centripetal')
    const tube = (c: THREE.Curve<THREE.Vector3>, r = 0.045) => new THREE.TubeGeometry(c, 96, r, 10, false)
    const pipes = [
      tube(at([[xin, 1.32, 0.1], [xs[0] - s * 0.5, 1.32, 0.1], [xs[0], 1.25, 0.1], [xs[0], CAP_TOP, 0.1]])),
      ...[1, 2, 3, 4].map((i) => {
        const a = xs[i - 1], b = xs[i]
        return tube(at([[a, CAP_TOP, 0.1], [a, 1.3, 0.1], [(a + b) / 2, 1.46, 0.1], [b, 1.3, 0.1], [b, CAP_TOP, 0.1]]))
      }),
      tube(at([[xs[4], CAP_TOP, 0.1], [xs[4], 1.3, 0.1], [xs[4] + s * 0.8, 1.38, 0.1], [xtap, 1.1, 0.05], [xtap, 0.92, 0]])),
    ]
    const faucet = tube(at([[xtap, 0.9, 0], [xtap, 1.75, 0], [xtap + s * 0.08, 2.08, 0], [xtap + s * 0.35, 2.16, 0], [spout, 1.9, 0]]), 0.065)
    const housing = new THREE.CylinderGeometry(0.36, 0.34, 1.62, 48, 1, false)
    const cap = new THREE.CylinderGeometry(0.42, 0.42, 0.2, 48)
    const ring = new THREE.TorusGeometry(0.37, 0.02, 8, 64)
    const media = MEDIA.map((m) => m.geo())
    const cupPts = [[0, 0], [0.26, 0], [0.31, 0.78], [0.29, 0.78], [0.245, 0.05], [0, 0.05]].map(([x, y]) => new THREE.Vector2(x, y))
    const cup = new THREE.LatheGeometry(cupPts, 48)
    const cupWater = new THREE.LatheGeometry([[0, 0.055], [0.24, 0.055], [0.28, 0.6], [0, 0.6]].map(([x, y]) => new THREE.Vector2(x, y)), 40)
    return { pipes, faucet, housing, cap, ring, media, cup, cupWater }
  }, [xs, xin, xtap, spout, s])

  // the particles each stage catches: they fall in from the cap and stick to the core
  const per = pick(q, PARTICLES.trapped)
  const grains = useMemo<Grain[]>(() => {
    const out: Grain[] = []
    for (let st = 0; st < 5; st++) {
      const r = st === 4 ? 0.17 : 0.23
      for (let n = 0; n < per; n++) {
        const a = rand(-1.2, 1.2) + Math.PI / 2 // the front half, facing the camera
        const to = new THREE.Vector3(xs[st] + Math.cos(a) * (r + 0.015), rand(-0.6, 0.6), Math.sin(a) * (r + 0.015))
        out.push({ stage: st, from: new THREE.Vector3(xs[st] + rand(-0.05, 0.05), 0.82, rand(-0.05, 0.05)), to, delay: rand(0, 0.6), s: st === 0 ? rand(0.018, 0.03) : rand(0.009, 0.018), spin: rand(0, 6) })
      }
    }
    return out
  }, [per, xs])
  const grainMesh = useRef<THREE.InstancedMesh>(null!)
  const colored = useRef(false)

  const light = useRef<THREE.PointLight>(null!)
  const tags = useRef<(HTMLDivElement | null)[]>([])
  const k = useRef(0)
  const look = useMemo(() => new THREE.Vector3(), [])
  const camAim = useMemo(() => new THREE.Vector3(), [])
  const m4 = useMemo(() => new THREE.Matrix4(), [])
  const v = useMemo(() => new THREE.Vector3(), [])
  const qt = useMemo(() => new THREE.Quaternion(), [])
  const e = useMemo(() => new THREE.Euler(), [])
  const sc = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const d = Math.min(dt, 0.05)
    const target = isStatic ? STOPS - 1 : progress.ro * (STOPS - 1)
    k.current += (target - k.current) * Math.min(1, d * SPEED.scrollEase)
    const K = k.current

    // camera: the whole unit at stop 0, each cartridge at 1-5, the tap at 6
    const cam = state.camera as THREE.PerspectiveCamera
    const aspect = state.size.width / state.size.height
    const wide = aspect > 1.1
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))
    const span = Math.abs(xtap - xin) + 2.2
    const overDist = Math.min(18, Math.max(span / 2 / (tanHalf * aspect), 3.6 / tanHalf / 2 + 2))
    const near = wide ? 6.6 : 8.4
    const stopX = [(xin + xtap) / 2, ...xs, xtap + s * 0.3]
    const i0 = Math.min(STOPS - 2, Math.floor(K))
    const ease = smooth(0.25, 0.85, K - i0)
    let cx = THREE.MathUtils.lerp(stopX[i0], stopX[i0 + 1], ease)
    let dist = THREE.MathUtils.lerp(i0 === 0 ? overDist : near, near, i0 === 0 ? ease : 1)
    if (isStatic) { cx = stopX[0]; dist = overDist }
    const zoomed = isStatic ? 0 : clamp(K)
    const shift = wide ? -s * dist * tanHalf * aspect * 0.3 * zoomed : 0 // keep the model clear of the text panel
    const lift = wide ? 0 : -dist * tanHalf * 0.15 * zoomed               // phones: the model above the text
    camAim.set(cx + shift + pointer.x * 0.25, 1.1 + pointer.y * 0.15, dist)
    cam.position.lerp(camAim, Math.min(1, d * 6))
    look.set(cx + shift, 0.3 + lift, 0)
    cam.lookAt(look)

    // water fills each pipe on the way to its stage, then runs from the tap
    mats.pipes.forEach((p, j) => {
      p.uniforms.uFill.value = isStatic ? 1 : smooth(j + 0.15, j + 0.85, K)
      p.uniforms.uTime.value = t * SPEED.flow
    })
    mats.stream.uniforms.uOn.value = isStatic ? 1 : smooth(5.7, 6, K)
    mats.stream.uniforms.uTime.value = t
    mats.cupWater.opacity = 0.15 + 0.4 * (isStatic ? 1 : smooth(5.8, 6, K))

    // the stage in view lights up; the stages behind it keep a low glow
    let lx = 0, li = 0
    for (let i = 0; i < 5; i++) {
      const at = i + 1
      const peak = isStatic ? 0.6 : 1 - clamp(Math.abs(K - at) * 1.4)
      const done = clamp(K - at - 0.3)
      const glow = Math.max(peak, done * 0.3)
      mats.media[i].emissiveIntensity = peak * 0.1
      mats.ring[i].opacity = 0.12 + glow * 0.88
      if (peak > li) { li = peak; lx = xs[i] }
      const tag = tags.current[i]
      if (tag) tag.style.opacity = String(isStatic ? 0 : peak)
    }
    light.current.position.set(lx, 0.1, 0.9)
    light.current.intensity = li * 5

    // particles: fall in from the cap, stick to the core, stay caught
    if (!colored.current) {
      const c = new THREE.Color()
      grains.forEach((g, i) => { const set = COLORS.trapped[g.stage]; grainMesh.current.setColorAt(i, c.set(set[i % set.length])) })
      if (grainMesh.current.instanceColor) grainMesh.current.instanceColor.needsUpdate = true
      colored.current = true
    }
    grains.forEach((g, i) => {
      const a = isStatic ? 1 : clamp((K - (g.stage + 0.75)) / 0.6)
      const local = clamp((a - g.delay) / 0.4)
      const eo = 1 - (1 - local) * (1 - local)
      v.lerpVectors(g.from, g.to, eo)
      v.x += Math.sin(local * 9 + g.spin) * 0.04 * (1 - local)
      e.set(g.spin + t * (1 - local), g.spin, 0)
      qt.setFromEuler(e)
      sc.setScalar(local > 0 ? g.s : 0)
      m4.compose(v, qt, sc)
      grainMesh.current.setMatrixAt(i, m4)
    })
    grainMesh.current.instanceMatrix.needsUpdate = true
  })

  const streamTop = 1.86, streamBottom = -0.36
  return (
    <>
      <mesh position={[0, 2, -2.2]} material={mats.back}><planeGeometry args={[80, 40]} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR, 0]} material={mats.floor}><planeGeometry args={[80, 12]} /></mesh>
      <pointLight ref={light} color={COLORS.sky} distance={3.2} decay={1.4} />

      {/* the bracket the cartridges hang from */}
      <mesh position={[(xs[0] + xs[4]) / 2, 1.12, -0.42]} material={mats.bracket}>
        <boxGeometry args={[Math.abs(xs[4] - xs[0]) + 1.1, 0.3, 0.1]} />
      </mesh>

      {xs.map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh geometry={geo.media[i]} material={mats.media[i]} position={[0, -0.06, 0]} />
          <mesh geometry={geo.housing} material={mats.housing} position={[0, -0.02, 0]} />
          <mesh geometry={geo.cap} material={mats.cap} position={[0, 0.9, 0]} />
          <mesh position={[0, 0.9, 0]} material={mats.capBand}><cylinderGeometry args={[0.425, 0.425, 0.05, 48]} /></mesh>
          <mesh geometry={geo.ring} material={mats.ring[i]} position={[0, -0.84, 0]} rotation={[Math.PI / 2, 0, 0]} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR + 0.002, 0]} material={mats.shadow}><planeGeometry args={[1.3, 1.3]} /></mesh>
          <Html position={[0, -1.25, 0.5]} center zIndexRange={[1, 0]} style={{ pointerEvents: 'none' }}>
            <div ref={(el) => { tags.current[i] = el }} className="ro-tag" aria-hidden="true" style={{ opacity: 0 }}>
              <span className="ro-tag__n">{i + 1}</span>{names[i]}
            </div>
          </Html>
        </group>
      ))}

      {geo.pipes.map((g, j) => <mesh key={j} geometry={g} material={mats.pipes[j]} />)}
      <mesh geometry={geo.faucet} material={mats.chrome} />
      <mesh position={[xtap, 0.88, 0]} material={mats.chrome}><cylinderGeometry args={[0.13, 0.15, 0.06, 32]} /></mesh>
      <mesh position={[spout, (streamTop + streamBottom) / 2, 0]} material={mats.stream}>
        <cylinderGeometry args={[0.032, 0.036, streamTop - streamBottom, 16, 1, true]} />
      </mesh>
      <group position={[spout, FLOOR + 0.005, 0]}>
        <mesh geometry={geo.cup} material={mats.glass} />
        <mesh geometry={geo.cupWater} material={mats.cupWater} />
      </group>

      <instancedMesh ref={grainMesh} args={[undefined, mats.grain, grains.length]} frustumCulled={false}>
        <icosahedronGeometry args={[1, 0]} />
      </instancedMesh>
    </>
  )
}

export default function ROSystemScene(props: SceneProps) {
  return (
    <Stage q={props.q} host={props.host} isStatic={props.isStatic} camera={{ position: [0, 0.75, 12], fov: 35 }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[2, 6, 5]} intensity={1.4} />
      <directionalLight position={[-4, 2, -3]} intensity={0.5} color={COLORS.sky} />
      <Environment resolution={props.q.tier === 'high' ? 256 : 64} frames={1}>
        <Lightformer form="rect" intensity={2.5} position={[0, 5, 3]} scale={[10, 3, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={1.5} color={COLORS.sky} position={[-6, 1, 2]} scale={[2, 6, 1]} rotation={[0, Math.PI / 2, 0]} />
        <Lightformer form="rect" intensity={1.2} position={[6, 1, 2]} scale={[2, 6, 1]} rotation={[0, -Math.PI / 2, 0]} />
      </Environment>
      <System {...props} />
    </Stage>
  )
}
