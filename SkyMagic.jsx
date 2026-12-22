import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { tod } from './tod'

export default function SkyMagic() {
  const streaks = useRef([])
  const rainbow = useRef(null)
  const bands = useMemo(() => {
    const colors = ['#ff7777', '#ffb45e', '#ffe98a', '#8be3a2', '#83c9ff', '#a99aff', '#e7a4df']
    return colors.map((color, band) => {
      const r = 15.5 - band * 0.22
      const points = []
      for (let i = 0; i <= 64; i++) {
        const a = Math.PI * (0.08 + 0.84 * i / 64)
        points.push(new THREE.Vector3(Math.cos(a) * r, 13 + Math.sin(a) * r * 0.56 + band * 0.035, -34))
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(points)
      const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false })
      return new THREE.Line(geometry, material)
    })
  }, [])
  const starData = useMemo(() => Array.from({ length: 3 }, (_, i) => ({
    start: new THREE.Vector3(13 + i * 5, 19 + i * 2, -32 - i * 3),
    end: new THREE.Vector3(4 + i * 5, 12 + i * 2, -32 - i * 3),
    phase: i * 4.7,
  })), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const n = tod.uNight.value
    if (rainbow.current) rainbow.current.children.forEach((line) => {
      if (line.material) line.material.opacity = (1 - n) * 0.48
    })
    streaks.current.forEach((line, i) => {
      if (!line) return
      const phase = (t + starData[i].phase) % 13
      const active = phase < 0.62 ? Math.sin(Math.PI * phase / 0.62) : 0
      const p = Math.max(0, Math.min(1, phase / 0.62))
      const a = starData[i].start, b = starData[i].end
      line.position.set(THREE.MathUtils.lerp(a.x, b.x, p), THREE.MathUtils.lerp(a.y, b.y, p), a.z)
      line.material.opacity = active * n * 0.95
    })
  })
  return (
    <group>
      <group ref={rainbow}>
        {bands.map((line, i) => <primitive key={i} object={line} />)}
      </group>
      {starData.map((d, i) => (
        <mesh key={i} ref={(el) => { streaks.current[i] = el }} position={d.start} rotation={[0, 0, -0.65]}>
          <boxGeometry args={[2.1, 0.035, 0.035]} />
          <meshBasicMaterial color="#eaf2ff" transparent opacity={0} />
        </mesh>
      ))}
    </group>
  )
}
