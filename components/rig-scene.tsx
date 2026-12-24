'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export type Mood = 'serious' | 'normal' | 'sleepy'
export type Ambience = 'volt' | 'aurora' | 'midnight'
export type CameraView = 'chase' | 'side' | 'cockpit'

type Pose = {
  lean: number
  side: number
  headPitch: number
  steerAmp: number
  steerFreq: number
  grip: number
  speed: number
  screen: number
  breathe: number
  breatheFreq: number
  droop: number
  pedal: number
}

const POSES: Record<Mood, Pose> = {
  serious: { lean: 0.34, side: 0, headPitch: 0.08, steerAmp: 0.85, steerFreq: 1.6, grip: 1, speed: 3.4, screen: 1.15, breathe: 0.008, breatheFreq: 2.6, droop: 0, pedal: 1 },
  normal: { lean: 0.06, side: 0, headPitch: -0.04, steerAmp: 0.3, steerFreq: 0.55, grip: 1, speed: 1.4, screen: 0.9, breathe: 0.012, breatheFreq: 1.3, droop: 0, pedal: 0.35 },
  sleepy: { lean: -0.36, side: 0.17, headPitch: 0.62, steerAmp: 0.03, steerFreq: 0.2, grip: 0, speed: 0.18, screen: 0.35, breathe: 0.03, breatheFreq: 0.5, droop: 1, pedal: 0 },
}

const AMBIENCE: Record<Ambience, { accent: string; key: number; rim: number }> = {
  volt: { accent: '#2f7dff', key: 2.4, rim: 3.2 },
  aurora: { accent: '#7cd4ff', key: 2.8, rim: 3.6 },
  midnight: { accent: '#1c3d9e', key: 1.1, rim: 1.6 },
}

const VIEWS: Record<CameraView, { yaw: number; pitch: number; radius: number; target: [number, number, number] }> = {
  chase: { yaw: 0.85, pitch: 0.26, radius: 4.1, target: [0, 0.8, -0.35] },
  side: { yaw: 1.5, pitch: 0.1, radius: 3.3, target: [0, 0.8, -0.2] },
  cockpit: { yaw: 0.18, pitch: 0.16, radius: 1.9, target: [0, 1.0, -0.9] },
}

const UP = new THREE.Vector3(0, 1, 0)

function solveIK(root: THREE.Vector3, target: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3, out: THREE.Vector3) {
  const toT = target.clone().sub(root)
  const d = THREE.MathUtils.clamp(toT.length(), 0.001, l1 + l2 - 0.001)
  const dir = toT.normalize()
  const a = (l1 * l1 + d * d - l2 * l2) / (2 * d)
  const h = Math.sqrt(Math.max(l1 * l1 - a * a, 0))
  const poleDir = pole.clone().sub(root)
  poleDir.sub(dir.clone().multiplyScalar(poleDir.dot(dir))).normalize()
  return out.copy(root).add(dir.multiplyScalar(a)).add(poleDir.multiplyScalar(h))
}

function placeLimb(mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) {
  const dir = b.clone().sub(a)
  const len = dir.length()
  mesh.position.copy(a).add(b).multiplyScalar(0.5)
  mesh.quaternion.setFromUnitVectors(UP, dir.normalize())
  mesh.scale.set(1, len, 1)
}

function makeGlowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, 'rgba(255,255,255,0.9)')
  grad.addColorStop(0.35, 'rgba(255,255,255,0.25)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(c)
}

function makeZTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  g.font = 'italic 900 96px sans-serif'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.shadowColor = '#2f7dff'
  g.shadowBlur = 24
  g.fillStyle = '#cfeeff'
  g.fillText('Z', 64, 70)
  return new THREE.CanvasTexture(c)
}

export function RigScene({ mood, ambience, view }: { mood: Mood; ambience: Ambience; view: CameraView }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef({ mood, ambience, view })
  stateRef.current = { mood, ambience, view }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)
    renderer.domElement.style.touchAction = 'pan-y'
    renderer.domElement.style.cursor = 'grab'

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog('#04060b', 5, 12)
    const camera = new THREE.PerspectiveCamera(36, 1, 0.05, 50)

    const disposables: { dispose: () => void }[] = []
    const track = <T extends { dispose: () => void }>(item: T) => {
      disposables.push(item)
      return item
    }

    // Materials
    const accent = new THREE.Color(AMBIENCE[ambience].accent)
    const aluminium = track(new THREE.MeshStandardMaterial({ color: '#1a2333', metalness: 0.85, roughness: 0.32 }))
    const fabric = track(new THREE.MeshStandardMaterial({ color: '#0d1320', metalness: 0.1, roughness: 0.85 }))
    const suit = track(new THREE.MeshStandardMaterial({ color: '#1a2c52', metalness: 0.25, roughness: 0.55 }))
    const suitDark = track(new THREE.MeshStandardMaterial({ color: '#0f1a33', metalness: 0.3, roughness: 0.6 }))
    const helmetMat = track(new THREE.MeshStandardMaterial({ color: '#e6edf7', metalness: 0.6, roughness: 0.2 }))
    const glowMat = track(new THREE.MeshStandardMaterial({ color: '#0b1120', emissive: accent.clone(), emissiveIntensity: 2.4 }))
    const bezel = track(new THREE.MeshStandardMaterial({ color: '#05070c', metalness: 0.6, roughness: 0.4 }))
    const floorMat = track(new THREE.MeshStandardMaterial({ color: '#070b14', metalness: 0.75, roughness: 0.28 }))

    const box = (w: number, h: number, d: number, mat: THREE.Material) => new THREE.Mesh(track(new THREE.BoxGeometry(w, h, d)), mat)

    // Floor + glow
    const floor = new THREE.Mesh(track(new THREE.CircleGeometry(7, 64)), floorMat)
    floor.rotation.x = -Math.PI / 2
    scene.add(floor)

    const grid = new THREE.GridHelper(14, 56, '#2f7dff', '#13203a')
    ;(grid.material as THREE.Material).transparent = true
    ;(grid.material as THREE.Material).opacity = 0.22
    grid.position.y = 0.002
    scene.add(grid)
    track(grid.geometry)
    track(grid.material as THREE.Material)

    const glowTex = track(makeGlowTexture())
    const floorGlowMat = track(
      new THREE.MeshBasicMaterial({ map: glowTex, color: accent.clone(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.7 }),
    )
    const floorGlow = new THREE.Mesh(track(new THREE.PlaneGeometry(4.2, 4.2)), floorGlowMat)
    floorGlow.rotation.x = -Math.PI / 2
    floorGlow.position.set(0, 0.004, -0.4)
    scene.add(floorGlow)

    // Rig frame
    const rig = new THREE.Group()
    scene.add(rig)
    for (const x of [-0.42, 0.42]) {
      const rail = box(0.06, 0.06, 2.0, aluminium)
      rail.position.set(x, 0.05, -0.15)
      rig.add(rail)
      const strip = box(0.012, 0.012, 1.96, glowMat)
      strip.position.set(x + (x > 0 ? 0.034 : -0.034), 0.05, -0.15)
      rig.add(strip)
      const post = box(0.06, 0.78, 0.06, aluminium)
      post.position.set(x * 0.7, 0.44, -0.4)
      rig.add(post)
    }
    for (const z of [-1.1, -0.4, 0.4, 0.8]) {
      const cross = box(0.9, 0.05, 0.06, aluminium)
      cross.position.set(0, 0.05, z)
      rig.add(cross)
    }
    const wheelDeck = box(0.66, 0.05, 0.2, aluminium)
    wheelDeck.position.set(0, 0.82, -0.4)
    rig.add(wheelDeck)
    const wheelBase = box(0.16, 0.14, 0.24, bezel)
    wheelBase.position.set(0, 0.9, -0.38)
    rig.add(wheelBase)

    // Pedals
    const pedalPlate = box(0.5, 0.03, 0.34, aluminium)
    pedalPlate.position.set(0, 0.17, -0.58)
    pedalPlate.rotation.x = 0.4
    rig.add(pedalPlate)
    const pedals: THREE.Mesh[] = []
    for (const x of [-0.13, 0, 0.13]) {
      const pedal = box(0.06, 0.16, 0.02, aluminium)
      pedal.position.set(x, 0.27, -0.58)
      pedal.rotation.x = -0.35
      rig.add(pedal)
      pedals.push(pedal)
    }

    // Seat
    const seatBase = box(0.52, 0.09, 0.52, fabric)
    seatBase.position.set(0, 0.36, 0.3)
    rig.add(seatBase)
    const seatMount = box(0.4, 0.28, 0.3, aluminium)
    seatMount.position.set(0, 0.18, 0.3)
    rig.add(seatMount)
    const backPivot = new THREE.Group()
    backPivot.position.set(0, 0.38, 0.54)
    backPivot.rotation.x = -0.32
    rig.add(backPivot)
    const backrest = box(0.52, 0.82, 0.08, fabric)
    backrest.position.y = 0.4
    backPivot.add(backrest)
    for (const x of [-0.27, 0.27]) {
      const bolster = box(0.06, 0.7, 0.18, fabric)
      bolster.position.set(x, 0.38, -0.06)
      backPivot.add(bolster)
      const seam = box(0.008, 0.66, 0.008, glowMat)
      seam.position.set(x * 0.86, 0.4, -0.045)
      backPivot.add(seam)
      const sideBolster = box(0.07, 0.12, 0.46, fabric)
      sideBolster.position.set(x, 0.42, 0.3)
      rig.add(sideBolster)
    }

    // Wheel
    const wheelTilt = new THREE.Group()
    wheelTilt.position.set(0, 0.94, -0.25)
    wheelTilt.rotation.x = -0.32
    rig.add(wheelTilt)
    const wheelSpin = new THREE.Group()
    wheelTilt.add(wheelSpin)
    const rim = new THREE.Mesh(track(new THREE.TorusGeometry(0.17, 0.022, 16, 48)), suitDark)
    wheelSpin.add(rim)
    const hub = box(0.16, 0.09, 0.04, bezel)
    wheelSpin.add(hub)
    const wheelScreen = box(0.09, 0.035, 0.005, glowMat)
    wheelScreen.position.set(0, 0.02, 0.024)
    wheelSpin.add(wheelScreen)
    const spoke = box(0.34, 0.025, 0.02, suitDark)
    wheelSpin.add(spoke)
    const shaft = new THREE.Mesh(track(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 12)), aluminium)
    shaft.rotation.x = Math.PI / 2
    shaft.position.z = -0.08
    wheelTilt.add(shaft)

    // Monitors with live race feed
    const feed = document.createElement('canvas')
    feed.width = 1536
    feed.height = 288
    const fctx = feed.getContext('2d')!
    const feedTextures: THREE.CanvasTexture[] = []
    const screenMats: THREE.MeshBasicMaterial[] = []
    const monitorGroup = new THREE.Group()
    monitorGroup.position.set(0, 1.12, -1.45)
    rig.add(monitorGroup)
    const screenW = 1.24
    const screenH = 0.7
    const makeScreen = (index: number) => {
      const tex = track(new THREE.CanvasTexture(feed))
      tex.colorSpace = THREE.SRGBColorSpace
      tex.repeat.set(1 / 3, 1)
      tex.offset.set(index / 3, 0)
      feedTextures.push(tex)
      const mat = track(new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }))
      screenMats.push(mat)
      const g = new THREE.Group()
      const frame = box(screenW + 0.04, screenH + 0.04, 0.03, bezel)
      frame.position.z = -0.018
      g.add(frame)
      const screen = new THREE.Mesh(track(new THREE.PlaneGeometry(screenW, screenH)), mat)
      g.add(screen)
      return g
    }
    const center = makeScreen(1)
    monitorGroup.add(center)
    for (const side of [-1, 1]) {
      const hinge = new THREE.Group()
      hinge.position.x = side * (screenW / 2 + 0.02)
      hinge.rotation.y = -side * 0.62
      monitorGroup.add(hinge)
      const s = makeScreen(side < 0 ? 0 : 2)
      s.position.x = side * (screenW / 2 + 0.02)
      hinge.add(s)
    }
    const stand = box(0.06, 1.1, 0.06, aluminium)
    stand.position.set(0, 0.55, -1.5)
    rig.add(stand)
    const standFoot = box(1.6, 0.04, 0.3, aluminium)
    standFoot.position.set(0, 0.02, -1.5)
    rig.add(standFoot)

    // PC tower
    const tower = new THREE.Group()
    tower.position.set(1.25, 0, -0.75)
    tower.rotation.y = -0.45
    scene.add(tower)
    const caseMesh = box(0.34, 0.82, 0.72, track(new THREE.MeshStandardMaterial({ color: '#070b14', metalness: 0.7, roughness: 0.25, transparent: true, opacity: 0.92 })))
    caseMesh.position.y = 0.43
    tower.add(caseMesh)
    const fans: THREE.Group[] = []
    for (const y of [0.22, 0.43, 0.64]) {
      const fan = new THREE.Group()
      fan.position.set(0, y, 0.365)
      tower.add(fan)
      const ring = new THREE.Mesh(track(new THREE.TorusGeometry(0.1, 0.012, 12, 40)), glowMat)
      fan.add(ring)
      const blades = new THREE.Group()
      for (let i = 0; i < 5; i++) {
        const blade = box(0.085, 0.022, 0.004, suitDark)
        blade.position.x = 0.045
        const holder = new THREE.Group()
        holder.rotation.z = (i / 5) * Math.PI * 2
        holder.add(blade)
        blades.add(holder)
      }
      fan.add(blades)
      fans.push(blades)
    }
    const towerStrip = box(0.008, 0.78, 0.008, glowMat)
    towerStrip.position.set(-0.17, 0.43, 0.36)
    tower.add(towerStrip)

    // Driver
    const driver = new THREE.Group()
    scene.add(driver)
    const cyl = (r1: number, r2: number, mat: THREE.Material) => {
      const m = new THREE.Mesh(track(new THREE.CylinderGeometry(r1, r2, 1, 20)), mat)
      driver.add(m)
      return m
    }
    const sphere = (r: number, mat: THREE.Material) => {
      const m = new THREE.Mesh(track(new THREE.SphereGeometry(r, 24, 16)), mat)
      driver.add(m)
      return m
    }
    const torso = cyl(0.17, 0.145, suit)
    const chestBall = sphere(0.17, suit)
    const pelvisBall = sphere(0.15, suitDark)
    const shoulderBar = cyl(0.07, 0.07, suit)
    const neck = cyl(0.05, 0.055, suitDark)
    const helmet = new THREE.Group()
    driver.add(helmet)
    const helmetShell = new THREE.Mesh(track(new THREE.SphereGeometry(0.135, 32, 24)), helmetMat)
    helmet.add(helmetShell)
    const visor = new THREE.Mesh(track(new THREE.BoxGeometry(0.2, 0.06, 0.04)), glowMat)
    visor.position.set(0, 0.01, 0.12)
    helmet.add(visor)
    const helmetStripe = new THREE.Mesh(track(new THREE.TorusGeometry(0.136, 0.008, 8, 48, Math.PI)), glowMat)
    helmetStripe.rotation.y = Math.PI / 2
    helmet.add(helmetStripe)

    const limbs = {
      upperL: cyl(0.055, 0.05, suit),
      upperR: cyl(0.055, 0.05, suit),
      foreL: cyl(0.048, 0.042, suit),
      foreR: cyl(0.048, 0.042, suit),
      thighL: cyl(0.085, 0.07, suitDark),
      thighR: cyl(0.085, 0.07, suitDark),
      shinL: cyl(0.065, 0.055, suitDark),
      shinR: cyl(0.065, 0.055, suitDark),
    }
    const joints = {
      elbowL: sphere(0.055, suit),
      elbowR: sphere(0.055, suit),
      handL: sphere(0.05, glowMat),
      handR: sphere(0.05, glowMat),
      kneeL: sphere(0.08, suitDark),
      kneeR: sphere(0.08, suitDark),
      footL: sphere(0.06, bezel),
      footR: sphere(0.06, bezel),
    }
    joints.footL.scale.set(1, 0.8, 1.8)
    joints.footR.scale.set(1, 0.8, 1.8)

    // Sleepy Z's
    const zTex = track(makeZTexture())
    const zSprites = Array.from({ length: 3 }, (_, i) => {
      const mat = track(new THREE.SpriteMaterial({ map: zTex, transparent: true, opacity: 0, depthWrite: false }))
      const sprite = new THREE.Sprite(mat)
      sprite.scale.setScalar(0.14 + i * 0.04)
      scene.add(sprite)
      return sprite
    })

    // Lights
    scene.add(new THREE.AmbientLight('#4a6aa8', 0.35))
    const screenLight = new THREE.PointLight(accent.clone(), 2.4, 6, 1.6)
    screenLight.position.set(0, 1.15, -1.1)
    scene.add(screenLight)
    const rimLight = new THREE.SpotLight(accent.clone(), 3.2, 12, 0.6, 0.6, 1.2)
    rimLight.position.set(-2.5, 3.2, 2.2)
    rimLight.target.position.set(0, 0.8, -0.2)
    scene.add(rimLight, rimLight.target)
    const fill = new THREE.DirectionalLight('#cfe1ff', 0.55)
    fill.position.set(3, 4, 3)
    scene.add(fill)
    const towerLight = new THREE.PointLight(accent.clone(), 1.2, 2.5, 2)
    towerLight.position.set(1.15, 0.5, -0.35)
    scene.add(towerLight)

    // Race feed drawing
    let roadOffset = 0
    let carDrift = 0
    const drawFeed = (t: number, speed: number, brightness: number, accentHex: string) => {
      const W = feed.width
      const H = feed.height
      const hy = H * 0.44
      const vx = W / 2 + Math.sin(t * 0.35) * 60
      const sky = fctx.createLinearGradient(0, 0, 0, hy)
      sky.addColorStop(0, '#02040a')
      sky.addColorStop(1, '#0b1a3a')
      fctx.fillStyle = sky
      fctx.fillRect(0, 0, W, hy)
      fctx.fillStyle = '#05070d'
      fctx.fillRect(0, hy, W, H - hy)
      // skyline lights
      for (let i = 0; i < 70; i++) {
        const x = (i * 97.3) % W
        const h = 6 + ((i * 37) % 22)
        fctx.fillStyle = i % 5 === 0 ? accentHex : '#1b2d52'
        fctx.fillRect(x, hy - h, 14, h)
      }
      // road
      fctx.fillStyle = '#0c1220'
      fctx.beginPath()
      fctx.moveTo(vx - 18, hy)
      fctx.lineTo(vx + 18, hy)
      fctx.lineTo(W * 0.98, H)
      fctx.lineTo(W * 0.02, H)
      fctx.closePath()
      fctx.fill()
      // moving stripes and kerbs
      const segments = 14
      for (let i = 0; i < segments; i++) {
        const d0 = ((i + roadOffset) % segments) / segments
        const d1 = d0 + 0.5 / segments
        const y0 = hy + (H - hy) * d0 * d0
        const y1 = hy + (H - hy) * Math.min(d1 * d1, 1)
        const w0 = 2 + d0 * d0 * 26
        const w1 = 2 + d1 * d1 * 26
        const lerpX = (d: number, edge: number) => vx + (edge * (W * 0.48) - (vx - W / 2)) * d * d - 0 * edge
        fctx.fillStyle = '#d9e6ff'
        fctx.beginPath()
        fctx.moveTo(lerpX(d0, 0) - w0 / 2, y0)
        fctx.lineTo(lerpX(d0, 0) + w0 / 2, y0)
        fctx.lineTo(lerpX(d1, 0) + w1 / 2, y1)
        fctx.lineTo(lerpX(d1, 0) - w1 / 2, y1)
        fctx.fill()
        for (const edge of [-1, 1]) {
          fctx.fillStyle = i % 2 === 0 ? accentHex : '#e6edf7'
          const x0 = vx + (edge * W * 0.47 - (vx - W / 2)) * d0 * d0
          const x1 = vx + (edge * W * 0.47 - (vx - W / 2)) * Math.min(d1 * d1, 1)
          fctx.beginPath()
          fctx.moveTo(x0, y0)
          fctx.lineTo(x0 + edge * w0 * 2, y0)
          fctx.lineTo(x1 + edge * w1 * 2, y1)
          fctx.lineTo(x1, y1)
          fctx.fill()
        }
      }
      // rival car taillights
      carDrift += (Math.sin(t * 0.7) * 40 - carDrift) * 0.05
      const cy = hy + 28
      fctx.fillStyle = '#111827'
      fctx.fillRect(vx - 34 + carDrift, cy - 14, 68, 20)
      fctx.shadowColor = '#ff3344'
      fctx.shadowBlur = 18
      fctx.fillStyle = '#ff3344'
      fctx.fillRect(vx - 30 + carDrift, cy - 8, 14, 5)
      fctx.fillRect(vx + 16 + carDrift, cy - 8, 14, 5)
      fctx.shadowBlur = 0
      // HUD on center screen
      fctx.font = 'italic 800 54px sans-serif'
      fctx.fillStyle = '#e6edf7'
      fctx.textAlign = 'right'
      const kmh = Math.round(60 + speed * 82 + Math.sin(t * 3) * speed * 3)
      fctx.fillText(String(kmh), W / 2 + 220, H - 30)
      fctx.font = '700 16px sans-serif'
      fctx.fillStyle = accentHex
      fctx.fillText('KM/H', W / 2 + 220, H - 90)
      fctx.textAlign = 'left'
      fctx.font = 'italic 800 54px sans-serif'
      fctx.fillStyle = accentHex
      fctx.fillText(String(Math.min(7, Math.max(1, Math.round(speed * 1.9)))), W / 2 - 220, H - 30)
      // rev lights
      const revs = Math.round(((Math.sin(t * speed * 1.5) + 1) / 2) * 10 * Math.min(speed / 3, 1))
      for (let i = 0; i < 10; i++) {
        fctx.fillStyle = i < revs ? (i > 7 ? '#ff3344' : accentHex) : '#1b2d52'
        fctx.fillRect(W / 2 - 110 + i * 22, 16, 16, 8)
      }
      // dim / sleep overlay
      if (brightness < 1) {
        fctx.fillStyle = `rgba(2,4,10,${1 - brightness})`
        fctx.fillRect(0, 0, W, H)
      }
      for (const tex of feedTextures) tex.needsUpdate = true
    }

    // Interaction: drag to orbit
    const drag = { active: false, x: 0, y: 0, yaw: 0, pitch: 0 }
    const onDown = (e: PointerEvent) => {
      drag.active = true
      drag.x = e.clientX
      drag.y = e.clientY
      renderer.domElement.style.cursor = 'grabbing'
    }
    const onMove = (e: PointerEvent) => {
      if (!drag.active) return
      drag.yaw -= (e.clientX - drag.x) * 0.006
      drag.pitch = THREE.MathUtils.clamp(drag.pitch + (e.clientY - drag.y) * 0.004, -0.2, 0.6)
      drag.x = e.clientX
      drag.y = e.clientY
    }
    const onUp = () => {
      drag.active = false
      renderer.domElement.style.cursor = 'grab'
    }
    renderer.domElement.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)

    // Resize + visibility
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = container
      if (!w || !h) return
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(container)
    resize()
    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(container)

    // Animated state
    const cur: Pose = { ...POSES[stateRef.current.mood] }
    const cam = { ...VIEWS[stateRef.current.view], target: new THREE.Vector3(...VIEWS[stateRef.current.view].target) }
    const targetAccent = new THREE.Color()
    let keyIntensity = AMBIENCE[ambience].key
    let rimIntensity = AMBIENCE[ambience].rim
    const v = {
      pelvis: new THREE.Vector3(),
      chest: new THREE.Vector3(),
      neckTop: new THREE.Vector3(),
      head: new THREE.Vector3(),
      sL: new THREE.Vector3(),
      sR: new THREE.Vector3(),
      hL: new THREE.Vector3(),
      hR: new THREE.Vector3(),
      eL: new THREE.Vector3(),
      eR: new THREE.Vector3(),
      hipL: new THREE.Vector3(),
      hipR: new THREE.Vector3(),
      kL: new THREE.Vector3(),
      kR: new THREE.Vector3(),
      fL: new THREE.Vector3(),
      fR: new THREE.Vector3(),
      tmp: new THREE.Vector3(),
    }
    const gripL = new THREE.Vector3()
    const gripR = new THREE.Vector3()
    const lapL = new THREE.Vector3(-0.14, 0.6, -0.02)
    const lapR = new THREE.Vector3(0.16, 0.6, -0.02)
    let raf = 0
    let last = performance.now()
    let time = 0

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) {
        last = now
        return
      }
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      time += reduceMotion ? dt * 0.3 : dt
      const { mood: m, ambience: amb, view: vw } = stateRef.current
      const goal = POSES[m]
      const k = 1 - Math.exp(-dt * 3.2)
      for (const key of Object.keys(cur) as (keyof Pose)[]) cur[key] += (goal[key] - cur[key]) * k

      // Lighting
      const ambCfg = AMBIENCE[amb]
      targetAccent.set(ambCfg.accent)
      accent.lerp(targetAccent, k)
      glowMat.emissive.copy(accent)
      floorGlowMat.color.copy(accent)
      screenLight.color.copy(accent)
      rimLight.color.copy(accent)
      towerLight.color.copy(accent)
      keyIntensity += (ambCfg.key * (0.55 + cur.screen * 0.45) - keyIntensity) * k
      rimIntensity += (ambCfg.rim - rimIntensity) * k
      screenLight.intensity = keyIntensity + Math.sin(time * 9) * 0.08 * cur.speed
      rimLight.intensity = rimIntensity
      glowMat.emissiveIntensity = 1.6 + cur.screen * 1.2 + Math.sin(time * 2) * 0.2

      // Feed
      roadOffset += dt * cur.speed * 3
      drawFeed(time, cur.speed, Math.min(cur.screen, 1), `#${accent.getHexString()}`)

      // Steering
      const steer =
        Math.sin(time * cur.steerFreq * 2) * cur.steerAmp * 0.6 +
        Math.sin(time * cur.steerFreq * 5.3) * cur.steerAmp * 0.25 * (cur.lean > 0.2 ? 1 : 0.3)
      wheelSpin.rotation.z = steer
      rig.updateMatrixWorld(true)
      wheelSpin.localToWorld(gripL.set(-0.17, 0.02, 0))
      wheelSpin.localToWorld(gripR.set(0.17, 0.02, 0))

      // Body
      const breath = Math.sin(time * cur.breatheFreq * Math.PI) * cur.breathe
      const lean = cur.lean + breath * 2 + Math.sin(time * 1.1) * 0.02 * (1 - cur.droop)
      const side = cur.side + steer * 0.06 * (1 - cur.droop) + Math.sin(time * 0.35) * 0.04 * cur.droop
      v.pelvis.set(0, 0.47, 0.28)
      const spine = v.tmp.set(Math.sin(side), Math.cos(lean), -Math.sin(lean)).normalize()
      v.chest.copy(v.pelvis).addScaledVector(spine, 0.46 + breath)
      v.neckTop.copy(v.chest).addScaledVector(spine, 0.13)
      const nod = cur.droop * (Math.max(0, Math.sin(time * 0.9)) ** 6 * 0.35)
      const headLean = lean + cur.headPitch + nod + (1 - cur.droop) * steer * -0.05
      const headSide = side * 1.6 + steer * 0.12 * (1 - cur.droop)
      const headDir = new THREE.Vector3(Math.sin(headSide), Math.cos(headLean), -Math.sin(headLean)).normalize()
      v.head.copy(v.neckTop).addScaledVector(headDir, 0.12)
      const sideAxis = new THREE.Vector3(Math.cos(side), -Math.sin(side), 0)
      v.sL.copy(v.chest).addScaledVector(sideAxis, -0.2).addScaledVector(spine, -0.03)
      v.sR.copy(v.chest).addScaledVector(sideAxis, 0.2).addScaledVector(spine, -0.03)

      placeLimb(torso, v.pelvis, v.chest)
      chestBall.position.copy(v.chest)
      chestBall.scale.set(1.15, 0.8, 0.85)
      pelvisBall.position.copy(v.pelvis)
      pelvisBall.scale.set(1.2, 0.7, 1)
      placeLimb(shoulderBar, v.sL, v.sR)
      placeLimb(neck, v.chest, v.neckTop)
      helmet.position.copy(v.head)
      const fwd = new THREE.Vector3(Math.sin(headSide) * 0.2, -Math.sin(headLean), -Math.cos(headLean))
      helmet.lookAt(v.tmp.copy(v.head).add(fwd))

      // Arms
      v.hL.copy(lapL).lerp(gripL, cur.grip)
      v.hR.copy(lapR).lerp(gripR, cur.grip)
      if (cur.droop > 0.5) {
        v.hR.y += Math.sin(time * 0.5) * 0.01
      }
      solveIK(v.sL, v.hL, 0.29, 0.28, v.tmp.copy(v.sL).add(new THREE.Vector3(-0.5, -0.5, 0.2)), v.eL)
      solveIK(v.sR, v.hR, 0.29, 0.28, v.tmp.copy(v.sR).add(new THREE.Vector3(0.5, -0.5, 0.2)), v.eR)
      placeLimb(limbs.upperL, v.sL, v.eL)
      placeLimb(limbs.foreL, v.eL, v.hL)
      placeLimb(limbs.upperR, v.sR, v.eR)
      placeLimb(limbs.foreR, v.eR, v.hR)
      joints.elbowL.position.copy(v.eL)
      joints.elbowR.position.copy(v.eR)
      joints.handL.position.copy(v.hL)
      joints.handR.position.copy(v.hR)

      // Legs
      v.hipL.copy(v.pelvis).add(v.tmp.set(-0.11, -0.02, -0.02))
      v.hipR.copy(v.pelvis).add(v.tmp.set(0.11, -0.02, -0.02))
      const press = (Math.sin(time * 2.4) * 0.5 + 0.5) * cur.pedal
      const sleepyFeet = cur.droop
      v.fL.set(-0.13 - sleepyFeet * 0.08, THREE.MathUtils.lerp(0.28, 0.12, sleepyFeet), THREE.MathUtils.lerp(-0.56, -0.34, sleepyFeet))
      v.fR.set(0.13 + sleepyFeet * 0.1, THREE.MathUtils.lerp(0.28, 0.12, sleepyFeet) - press * 0.03, THREE.MathUtils.lerp(-0.56, -0.38, sleepyFeet) - press * 0.04)
      solveIK(v.hipL, v.fL, 0.44, 0.42, v.tmp.copy(v.hipL).add(new THREE.Vector3(-0.1, 1, -0.4)), v.kL)
      solveIK(v.hipR, v.fR, 0.44, 0.42, v.tmp.copy(v.hipR).add(new THREE.Vector3(0.1, 1, -0.4)), v.kR)
      placeLimb(limbs.thighL, v.hipL, v.kL)
      placeLimb(limbs.shinL, v.kL, v.fL)
      placeLimb(limbs.thighR, v.hipR, v.kR)
      placeLimb(limbs.shinR, v.kR, v.fR)
      joints.kneeL.position.copy(v.kL)
      joints.kneeR.position.copy(v.kR)
      joints.footL.position.copy(v.fL)
      joints.footR.position.copy(v.fR)
      pedals[2].rotation.x = -0.35 + press * 0.35

      // Z's
      zSprites.forEach((sprite, i) => {
        const phase = (time * 0.35 + i / 3) % 1
        sprite.position.set(v.head.x + 0.15 + phase * 0.25, v.head.y + 0.12 + phase * 0.55, v.head.z + 0.05)
        ;(sprite.material as THREE.SpriteMaterial).opacity = cur.droop * Math.sin(phase * Math.PI) * 0.95
      })

      // Fans
      fans.forEach((f, i) => (f.rotation.z += dt * (4 + cur.speed * 5) * (i % 2 ? -1 : 1)))

      // Camera
      const vg = VIEWS[vw]
      cam.yaw += (vg.yaw - cam.yaw) * k
      cam.pitch += (vg.pitch - cam.pitch) * k
      cam.radius += (vg.radius - cam.radius) * k
      cam.target.lerp(v.tmp.set(...vg.target), k)
      if (!drag.active) {
        drag.yaw *= 1 - dt * 0.15
        drag.pitch *= 1 - dt * 0.15
      }
      const yaw = cam.yaw + drag.yaw + (reduceMotion ? 0 : Math.sin(time * 0.15) * 0.05)
      const pitch = THREE.MathUtils.clamp(cam.pitch + drag.pitch, -0.05, 0.9)
      camera.position.set(
        cam.target.x + Math.sin(yaw) * Math.cos(pitch) * cam.radius,
        cam.target.y + Math.sin(pitch) * cam.radius,
        cam.target.z + Math.cos(yaw) * Math.cos(pitch) * cam.radius,
      )
      camera.lookAt(cam.target)
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      renderer.domElement.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
    // Scene is built once; prop changes flow through stateRef.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div ref={containerRef} className="absolute inset-0" aria-hidden="true" />
}
