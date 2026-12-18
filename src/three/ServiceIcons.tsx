// Three small 3D icons for the service cards, all drawn by ONE canvas laid over the card grid:
// each icon is rendered into its card's .svc-icon box (scissored viewports), so three icons cost
// one WebGL context. A wrench for installation, a gear for maintenance, a cartridge for filters.
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Stage, type SceneProps } from './stage'
import { COLORS } from './config'

const metal = (color: string) => new THREE.MeshStandardMaterial({ color, metalness: 0.65, roughness: 0.28 })

function wrench() {
  const g = new THREE.Group()
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.5, 0.12), metal(COLORS.navy))
  handle.position.y = -0.35
  const head = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.11, 16, 40, Math.PI * 1.45), metal(COLORS.blue))
  head.rotation.z = -Math.PI * 0.22
  head.position.y = 0.55
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 24), metal(COLORS.sky))
  grip.position.y = -0.9
  g.add(handle, head, grip)
  g.rotation.z = -0.6
  return g
}

function gear() {
  const teeth = 10, r1 = 0.62, r2 = 0.8
  const shape = new THREE.Shape()
  for (let i = 0; i < teeth * 2; i++) {
    const a0 = (i / (teeth * 2)) * Math.PI * 2
    const a1 = ((i + 1) / (teeth * 2)) * Math.PI * 2
    const r = i % 2 ? r1 : r2
    if (i === 0) shape.moveTo(Math.cos(a0) * r, Math.sin(a0) * r)
    shape.lineTo(Math.cos(a0) * r, Math.sin(a0) * r)
    shape.lineTo(Math.cos(a1) * r, Math.sin(a1) * r)
  }
  const hole = new THREE.Path()
  hole.absarc(0, 0, 0.26, 0, Math.PI * 2, true)
  shape.holes.push(hole)
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.24, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2 })
  geo.center()
  const g = new THREE.Group()
  g.add(new THREE.Mesh(geo, metal(COLORS.blue)))
  const hub = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.06, 12, 40), metal(COLORS.sky))
  g.add(hub)
  return g
}

function cartridge() {
  const g = new THREE.Group()
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.3, 40), new THREE.MeshPhysicalMaterial({ color: '#dff1fc', transparent: true, opacity: 0.35, roughness: 0.05, clearcoat: 1, depthWrite: false }))
  const media = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.1, 40), new THREE.MeshStandardMaterial({ color: COLORS.sky, roughness: 0.5, emissive: COLORS.sky, emissiveIntensity: 0.25 }))
  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.18, 40), metal(COLORS.navy))
  capTop.position.y = 0.72
  const capBot = capTop.clone()
  capBot.position.y = -0.72
  g.add(media, shell, capTop, capBot)
  g.rotation.z = 0.35
  return g
}

const MAKERS = { install: wrench, maintain: gear, filters: cartridge }

function Icons({ host, isStatic, still }: SceneProps) {
  const gl = useThree((s) => s.gl)
  const grid = host.parentElement!
  const slots = useMemo(() => [...grid.querySelectorAll<HTMLElement>('.svc-icon')], [grid])
  const only = still?.startsWith('icon-') ? Number(still.slice(5)) : -1
  const boost = useRef(slots.map(() => 0))
  // where each icon box is: measured again only after a scroll, a resize or a card tilt, not every frame
  const rects = useRef<{ canvas: DOMRect; slots: DOMRect[] } | null>(null)
  useEffect(() => {
    const dirty = () => { rects.current = null }
    addEventListener('scroll', dirty, { passive: true })
    addEventListener('resize', dirty)
    grid.addEventListener('pointermove', dirty, { passive: true })
    grid.addEventListener('pointerleave', dirty)
    return () => {
      removeEventListener('scroll', dirty); removeEventListener('resize', dirty)
      grid.removeEventListener('pointermove', dirty); grid.removeEventListener('pointerleave', dirty)
    }
  }, [grid])

  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture
    pm.dispose()
    return tex
  }, [gl])

  const rigs = useMemo(() => slots.map((slot) => {
    const scene = new THREE.Scene()
    scene.environment = env
    scene.add(new THREE.AmbientLight('#ffffff', 0.6))
    const sun = new THREE.DirectionalLight('#ffffff', 1.6)
    sun.position.set(2, 3, 4)
    scene.add(sun)
    const kind = (slot.dataset.icon || 'install') as keyof typeof MAKERS
    const obj = MAKERS[kind]()
    scene.add(obj)
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
    cam.position.set(0, 0.2, 4.6)
    cam.lookAt(0, 0, 0)
    return { scene, cam, obj, spin: kind === 'maintain' ? 'z' : 'y' }
  }), [slots, env])

  // a card under the pointer spins its icon faster for a moment
  useEffect(() => {
    const offs = slots.map((slot, i) => {
      const card = slot.closest('.svc-card')
      const on = () => { boost.current[i] = 1 }
      card?.addEventListener('pointerenter', on)
      return () => card?.removeEventListener('pointerenter', on)
    })
    return () => offs.forEach((f) => f())
  }, [slots])

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05)
    const r = state.gl
    if (!rects.current) rects.current = { canvas: r.domElement.getBoundingClientRect(), slots: slots.map((el) => el.getBoundingClientRect()) }
    const cr = rects.current.canvas
    r.setScissorTest(false)
    r.setClearColor(0x000000, 0)
    r.clear()
    r.setScissorTest(true)
    rigs.forEach((rig, i) => {
      if (only >= 0 && i !== only) return
      const b = rects.current!.slots[i]
      if (b.bottom < cr.top || b.top > cr.bottom || b.width === 0) return
      const x = b.left - cr.left, y = cr.bottom - b.bottom
      r.setViewport(x, y, b.width, b.height)
      r.setScissor(x, y, b.width, b.height)
      rig.cam.aspect = b.width / b.height
      rig.cam.updateProjectionMatrix()
      boost.current[i] *= 1 - Math.min(1, d * 1.5)
      const speed = isStatic ? 0 : 0.5 + boost.current[i] * 5
      if (rig.spin === 'z') rig.obj.rotation.z += d * speed
      else rig.obj.rotation.y += d * speed
      rig.obj.rotation.x = isStatic ? 0.25 : 0.25 + Math.sin(state.clock.elapsedTime * 0.8 + i) * 0.12
      r.render(rig.scene, rig.cam)
    })
    r.setScissorTest(false)
  }, 1)

  return null
}

export default function ServiceIcons(props: SceneProps) {
  return (
    <Stage q={props.q} host={props.host} isStatic={props.isStatic} camera={{ position: [0, 0, 5], fov: 30 }}>
      <Icons {...props} />
    </Stage>
  )
}
