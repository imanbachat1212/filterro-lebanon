// The closing call to action: a drop falls and splashes where the phone number sits; the number
// (real HTML, always in the page) springs in at the splash. Then a slow ripple every few seconds.
// Hovering the number plays the drop again.
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { Stage, type SceneProps } from './stage'
import { COLORS, PARTICLES, SPEED } from './config'
import { pick } from './quality'

const TOP = 2.8
const REST = 0.42 // the drop's centre when its bottom touches the surface
const G = -9

interface Splash { vx: number; vz: number; vy: number; s: number }

function dropGeometry() {
  const pts: THREE.Vector2[] = []
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI
    const r = 0.3 * Math.sin(a) * Math.pow(Math.sin(a / 2), 1.6) * 1.35
    pts.push(new THREE.Vector2(r, 0.42 * Math.cos(a)))
  }
  return new THREE.LatheGeometry(pts, 48)
}

function Drop({ q, host, isStatic }: SceneProps) {
  const geo = useMemo(() => dropGeometry(), [])
  const cta = useMemo(() => host.closest('.cta3d') as HTMLElement | null, [host])
  const drop = useRef<THREE.Mesh>(null!)
  const rings = useRef<THREE.Mesh[]>([])
  const splashMesh = useRef<THREE.InstancedMesh>(null!)
  const T = useRef(0)
  const splashed = useRef(false)

  const n = pick(q, PARTICLES.splash)
  const drops = useMemo<Splash[]>(() => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.3
    const sp = 0.7 + Math.random() * 0.9
    return { vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: 2 + Math.random() * 1.6, s: 0.025 + Math.random() * 0.03 }
  }), [n])

  const mats = useMemo(() => ({
    drop: new THREE.MeshPhysicalMaterial({ color: COLORS.sky, transparent: true, opacity: 0.88, roughness: 0.02, clearcoat: 1, metalness: 0, envMapIntensity: 1.6 }),
    ring: [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ color: COLORS.sky, transparent: true, opacity: 0, depthWrite: false })),
    splash: new THREE.MeshPhysicalMaterial({ color: '#bfe8ff', transparent: true, opacity: 0.9, roughness: 0, clearcoat: 1 }),
  }), [])

  useEffect(() => {
    if (!cta || isStatic) return
    cta.classList.add('is-armed')
    const num = cta.querySelector('.cta-phone')
    const replay = () => { if (T.current > SPEED.dropFall + 1.6) T.current = 0 }
    num?.addEventListener('pointerenter', replay)
    return () => num?.removeEventListener('pointerenter', replay)
  }, [cta, isStatic])

  const m4 = useMemo(() => new THREE.Matrix4(), [])
  const v = useMemo(() => new THREE.Vector3(), [])
  const sc = useMemo(() => new THREE.Vector3(), [])
  const qi = useMemo(() => new THREE.Quaternion(), [])

  useFrame((_, dt) => {
    const f = SPEED.dropFall
    if (isStatic) {
      drop.current.position.y = 1.1
      rings.current.forEach((r, i) => { r.scale.setScalar(0.6 + i * 0.5); (r.material as THREE.MeshBasicMaterial).opacity = 0.3 - i * 0.08 })
      splashMesh.current.count = 0
      return
    }
    T.current += Math.min(dt, 0.05)
    const t = T.current

    // fall, accelerating
    const fall = Math.min(1, t / f)
    drop.current.visible = t < f
    drop.current.position.y = TOP - (TOP - REST) * fall * fall
    drop.current.scale.set(1 - fall * 0.08, 1 + fall * 0.12, 1 - fall * 0.08)

    if (t >= f && !splashed.current) {
      splashed.current = true
      cta?.classList.add('is-splashed')
    }

    // rings: two at the splash, then one slow ripple every SPEED.ripple seconds
    const since = t - f
    const ringAt = (i: number) => {
      if (i < 2) return since - i * 0.25
      const idle = since - 2
      return idle > 0 ? idle % SPEED.ripple : -1
    }
    rings.current.forEach((r, i) => {
      const life = i < 2 ? 1.5 : 2.4
      const a = ringAt(i)
      const p = a >= 0 && a < life ? a / life : -1
      const mat = r.material as THREE.MeshBasicMaterial
      if (p < 0) { mat.opacity = 0; return }
      r.scale.setScalar(0.15 + p * (i < 2 ? 2.4 : 1.8))
      mat.opacity = (1 - p) * (i < 2 ? 0.9 : 0.35)
    })

    // the crown of droplets
    drops.forEach((d, i) => {
      const tt = since
      const y = tt > 0 ? d.vy * tt + 0.5 * G * tt * tt : -1
      if (tt < 0 || y < 0) { sc.setScalar(0) } else { sc.setScalar(d.s * (1 - Math.min(1, tt / 1.1))) }
      v.set(d.vx * Math.max(0, tt), Math.max(0, y), d.vz * Math.max(0, tt))
      m4.compose(v, qi, sc)
      splashMesh.current.setMatrixAt(i, m4)
    })
    splashMesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <>
      <mesh ref={drop} geometry={geo} material={mats.drop} position={[0, TOP, 0]} />
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => { if (m) rings.current[i] = m }} rotation={[-Math.PI / 2, 0, 0]} material={mats.ring[i]}>
          <torusGeometry args={[1, 0.014, 8, 96]} />
        </mesh>
      ))}
      <instancedMesh ref={splashMesh} args={[undefined, mats.splash, n]} frustumCulled={false}>
        <sphereGeometry args={[1, 10, 8]} />
      </instancedMesh>
    </>
  )
}

export default function DropScene(props: SceneProps) {
  return (
    <Stage q={props.q} host={props.host} isStatic={props.isStatic} camera={{ position: [0, 1.5, 6.5], fov: 30 }}>
      <CameraAim />
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 4, 3]} intensity={1.5} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 2]} scale={[6, 2, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={2} color={COLORS.sky} position={[-4, 1, 1]} scale={[2, 4, 1]} rotation={[0, Math.PI / 2, 0]} />
      </Environment>
      <Drop {...props} />
    </Stage>
  )
}

function CameraAim() {
  useFrame((s) => s.camera.lookAt(0, 0.35, 0))
  return null
}
