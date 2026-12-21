import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useValley } from '../store'

// A lightweight, one-shot reveal: fireflies gather into a heart, then write "for you".
function makeCloud(camera, kind) {
  camera.updateMatrixWorld()
  const forward = camera.getWorldDirection(new THREE.Vector3()).normalize()
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).normalize()
  const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1).normalize()
  const origin = camera.position.clone().addScaledVector(forward, 7.5).addScaledVector(up, 0.45)
  const targets = []

  if (kind === 'heart') {
    const count = 420
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      const x = 16 * Math.sin(a) ** 3
      const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)
      targets.push(origin.clone().addScaledVector(right, x / 17 * 0.82).addScaledVector(up, y / 17 * 0.76 + 0.2))
    }
  } else {
    const canvas = document.createElement('canvas')
    canvas.width = 720
    canvas.height = 190
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.font = '600 112px Georgia'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#fff'
    ctx.fillText('for you', 360, 96)
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    for (let y = 12; y < canvas.height; y += 4) {
      for (let x = 8; x < canvas.width; x += 4) {
        if (pixels[(y * canvas.width + x) * 4 + 3] > 100) {
          targets.push(origin.clone()
            .addScaledVector(right, ((x - 360) / 360) * 1.45)
            .addScaledVector(up, -0.78 - ((y - 95) / 190) * 0.72))
        }
      }
    }
  }

  const starts = new Float32Array(targets.length * 3)
  const ends = new Float32Array(targets.length * 3)
  const delays = new Float32Array(targets.length)
  const positions = new Float32Array(targets.length * 3)
  for (let i = 0; i < targets.length; i++) {
    const t = targets[i]
    const start = origin.clone()
      .addScaledVector(right, (Math.random() - 0.5) * 8)
      .addScaledVector(up, -1.1 + Math.random() * 2.2)
      .addScaledVector(forward, (Math.random() - 0.5) * 2.2)
    starts.set(start.toArray(), i * 3)
    ends.set(t.toArray(), i * 3)
    positions.set(start.toArray(), i * 3)
    delays[i] = kind === 'heart' ? 0.35 + Math.random() * 0.75 : 3.0 + ((i % 23) / 23) * 1.15 + Math.random() * 0.12
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const material = new THREE.PointsMaterial({
    color: kind === 'heart' ? '#ffd68a' : '#ffd9ec',
    size: kind === 'heart' ? 0.075 : 0.052,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  })
  const points = new THREE.Points(geometry, material)
  points.frustumCulled = false
  return { points, starts, ends, delays, count: targets.length }
}

export default function NightReveal() {
  const active = useValley((s) => s.nightSequence)
  const set = useValley((s) => s.set)
  const { camera } = useThree()
  const [clouds, setClouds] = useState(null)
  const elapsed = useRef(0)

  useEffect(() => {
    if (!active) {
      setClouds(null)
      elapsed.current = 0
      return
    }
    elapsed.current = 0
    const heart = makeCloud(camera, 'heart')
    const words = makeCloud(camera, 'words')
    setClouds({ heart, words })
    const timer = window.setTimeout(() => set({ night: true }), 6500)
    return () => window.clearTimeout(timer)
  }, [active, camera, set])

  useFrame((_, dt) => {
    if (!active || !clouds) return
    elapsed.current += Math.min(dt, 0.05)
    const t = elapsed.current
    for (const cloud of [clouds.heart, clouds.words]) {
      const arr = cloud.points.geometry.attributes.position.array
      for (let i = 0; i < cloud.count; i++) {
        const p = Math.max(0, Math.min(1, (t - cloud.delays[i]) / 1.45))
        const eased = p * p * (3 - 2 * p)
        const j = i * 3
        arr[j] = THREE.MathUtils.lerp(cloud.starts[j], cloud.ends[j], eased)
        arr[j + 1] = THREE.MathUtils.lerp(cloud.starts[j + 1], cloud.ends[j + 1], eased) + Math.sin(t * 1.4 + i * 0.17) * 0.012 * p
        arr[j + 2] = THREE.MathUtils.lerp(cloud.starts[j + 2], cloud.ends[j + 2], eased)
      }
      cloud.points.geometry.attributes.position.needsUpdate = true
      cloud.points.material.opacity = Math.min(1, t / 0.8) * (1 - Math.max(0, Math.min(1, (t - 10.5) / 1.8))) * 0.95
    }
  })

  if (!clouds) return null
  return (
    <>
      <primitive object={clouds.heart.points} />
      <primitive object={clouds.words.points} />
    </>
  )
}
