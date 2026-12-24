'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const GIALLO = 0xffd100
const BIANCO = 0xffffff

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
    camera.position.set(0, 0, 6.2)

    const group = new THREE.Group()
    scene.add(group)

    const coreGeometry = new THREE.IcosahedronGeometry(1.35, 1)
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x8a0400,
      metalness: 0.6,
      roughness: 0.25,
      flatShading: true,
      emissive: 0x3a0000,
    })
    group.add(new THREE.Mesh(coreGeometry, coreMaterial))

    const wireGeometry = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.62, 1))
    const wireMaterial = new THREE.LineBasicMaterial({ color: GIALLO, transparent: true, opacity: 0.85 })
    const wire = new THREE.LineSegments(wireGeometry, wireMaterial)
    group.add(wire)

    const outerGeometry = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.15, 0))
    const outerMaterial = new THREE.LineBasicMaterial({ color: BIANCO, transparent: true, opacity: 0.3 })
    const outer = new THREE.LineSegments(outerGeometry, outerMaterial)
    group.add(outer)

    const vertexGeometry = new THREE.IcosahedronGeometry(1.62, 1)
    const pointsMaterial = new THREE.PointsMaterial({ color: BIANCO, size: 0.055, transparent: true, opacity: 0.95 })
    const points = new THREE.Points(vertexGeometry, pointsMaterial)
    group.add(points)

    const ringGeometry = new THREE.TorusGeometry(2.6, 0.006, 8, 160)
    const ringMaterial = new THREE.MeshBasicMaterial({ color: GIALLO, transparent: true, opacity: 0.35 })
    const ring = new THREE.Mesh(ringGeometry, ringMaterial)
    ring.rotation.x = Math.PI / 2.4
    scene.add(ring)

    scene.add(new THREE.AmbientLight(0xffffff, 0.25))
    const gialloLight = new THREE.PointLight(GIALLO, 30, 20)
    gialloLight.position.set(-3, 2, 3)
    scene.add(gialloLight)
    const biancoLight = new THREE.PointLight(BIANCO, 30, 20)
    biancoLight.position.set(3, -2, 3)
    scene.add(biancoLight)

    const resize = () => {
      const { clientWidth, clientHeight } = container
      if (!clientWidth || !clientHeight) return
      renderer.setSize(clientWidth, clientHeight, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = clientWidth / clientHeight
      camera.updateProjectionMatrix()
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    const pointer = { x: 0, y: 0 }
    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    let visible = true
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    intersectionObserver.observe(container)

    const clock = new THREE.Clock()
    let frameId = 0
    const tick = () => {
      frameId = requestAnimationFrame(tick)
      if (!visible) return
      const t = clock.getElapsedTime()
      const spin = prefersReducedMotion ? 0 : 1

      group.rotation.y += (pointer.x * 0.6 + t * 0.18 * spin - group.rotation.y) * 0.05
      group.rotation.x += (pointer.y * 0.45 + t * 0.08 * spin - group.rotation.x) * 0.05
      outer.rotation.z = -t * 0.1 * spin
      ring.rotation.z = t * 0.15 * spin
      wireMaterial.opacity = 0.7 + Math.sin(t * 1.6) * 0.15 * spin
      group.position.y = Math.sin(t * 0.9) * 0.08 * spin

      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', handlePointerMove)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      ;[coreGeometry, wireGeometry, outerGeometry, vertexGeometry, ringGeometry].forEach((g) => g.dispose())
      ;[coreMaterial, wireMaterial, outerMaterial, pointsMaterial, ringMaterial].forEach((m) => m.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div className="relative size-full">
      <div
        aria-hidden="true"
        className="absolute inset-[18%] rounded-full bg-giallo/25 blur-3xl"
      />
      <div
        ref={containerRef}
        role="img"
        aria-label="Interactive red and yellow wireframe icosahedron that tilts with your cursor"
        className="relative size-full"
      />
    </div>
  )
}
