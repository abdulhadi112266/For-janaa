import { useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette, DepthOfField } from '@react-three/postprocessing'
import { useRef } from 'react'
import { Terrain, Grass, SpriteFlowers, LeafSprites, SpriteScale, Sky, Clouds, SUN, FOG } from './world/Landscape'
import { Pollen, DriftingPetals, LightRays } from './world/Atmosphere'
import Flowers from './flowers/Flowers'
import PhotoFlowers from './garden/PhotoFlowers'
import Butterflies from './creatures/Butterflies'
import Rabbits from './creatures/Rabbits'
import CameraDirector from './camera/CameraDirector'
import { windUniforms } from './shaders/wind'
import { live, useValley } from './store'
import { REEL, reel, tod } from './night/tod'
import { NightGrade } from './night/NightGrade'
import Fireflies from './night/Fireflies'
import NightFlowers from './night/NightFlowers'
import FireflyHearts from './night/FireflyHearts'
import NightReveal from './night/NightReveal'
import SkyMagic from './night/SkyMagic'
import DayNightFlowers from './night/DayNightFlowers'
import RealGrass from './night/RealGrass'
import { ReelDriver, ReelCamera, updateOverlay } from './night/Reel'
import * as THREE from 'three'

const QUALITY = {
  // Keep the full garden, but cap GPU-heavy instances on phones.
  low: { flowers: 0.32, grass: 16000, sprites: 42000, leaves: 22000, butterflies: 16, shadows: 512, dof: false },
  medium: { flowers: 0.65, grass: 65000, sprites: 150000, leaves: 85000, butterflies: 28, shadows: 1024, dof: false },
  high: { flowers: 1, grass: 140000, sprites: 380000, leaves: 240000, butterflies: 36, shadows: 2048, dof: true },
}

function Clock() {
  useFrame((_, dt) => {
    live.time = REEL ? 40 + reel.t : live.time + Math.min(dt, 0.05)   // reel mode: time comes from the frame number
    windUniforms.uTime.value = live.time
    if (REEL) updateOverlay(reel.t)
  }, -10)
  return null
}

// Manual day/night transition for the exploration garden. The same uniforms drive
// the sky, moonlit flower atlas, fireflies and colour grade, so the change stays in sync.
function TimeOfDay() {
  const night = useValley((s) => s.night)
  useFrame((_, dtRaw) => {
    if (REEL) return // the cinematic timeline owns the clock while the reel is playing
    const dt = Math.min(dtRaw, 0.05)
    tod.uNight.value = THREE.MathUtils.damp(tod.uNight.value, night ? 1 : 0, 0.9, dt)
    const n = tod.uNight.value
    tod.uDusk.value = Math.sin(n * Math.PI) * 0.72
    tod.uBloomT.value = Math.max(0, (n - 0.16) * 18)
  }, -9)
  return null
}

const SUNSET_C = new THREE.Color('#ff7a4a'), MOON_C = new THREE.Color('#bcd0ff')
/** warm sun whose shadow frustum follows the camera (rabbits and butterflies cast soft shadows) */
function Sun({ mapSize }) {
  const light = useRef()
  useFrame(({ camera }) => {
    const l = light.current
    if (!l) return
    l.target.position.set(camera.position.x, camera.position.y - 1, camera.position.z - 6)
    l.position.copy(l.target.position).addScaledVector(SUN, 40)
    l.target.updateMatrixWorld()
    const n = tod.uNight.value, d = tod.uDusk.value
    l.intensity = 2.3 * (1 - 0.35 * d) * (1 - 0.25 * n)
    l.color.set('#ffb877').lerp(SUNSET_C, d).lerp(MOON_C, n)
  })
  return (
    <directionalLight
      ref={light} intensity={2.3} color="#ffb877" castShadow
      shadow-mapSize={[mapSize, mapSize]} shadow-bias={-0.0004} shadow-normalBias={0.02}
      shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-camera-near={1} shadow-camera-far={90}
    />
  )
}

const FX_PARAM = new URLSearchParams(window.location.search).get('fx')
// Post-processing is opt-in on phones; ?fx=1 forces it on for comparison.
const FX = FX_PARAM === '1' || (FX_PARAM !== '0' && !window.matchMedia('(max-width: 760px), (pointer: coarse)').matches)

export default function World({ quality = 'high' }) {
  // On phones, keep the high-detail flower atlas while capping the heaviest distant instancing.
  const q = quality === 'high' && window.matchMedia('(pointer: coarse), (max-width: 760px)').matches
    ? { ...QUALITY.high, grass: 90000, sprites: 210000, leaves: 140000, shadows: 1024, dof: false }
    : (QUALITY[quality] || QUALITY.high)
  return (
    <>
      <Clock />
      <TimeOfDay />
      <SpriteScale />
      <fog attach="fog" args={[FOG.color, FOG.near, FOG.far]} />
      <hemisphereLight args={['#ffd9b4', '#4f6a2a', 1.05]} />
      <Sun mapSize={q.shadows} castShadow={quality !== 'low'} />
      <Sky />
      <SkyMagic />
      <Clouds />
      <Terrain />
      <Grass count={REEL ? Math.round(q.grass * 0.5) : q.grass} />
      {REEL && !location.search.includes('nog') && <RealGrass blades={quality === 'low' ? 18000 : quality === 'medium' ? 70000 : 200000} />}
      <LeafSprites count={q.leaves} />
      <SpriteFlowers count={Math.round(q.sprites * 0.62)} />
      {/* The photo atlas gives the close garden its natural flower detail; 3D blooms add depth. */}
      {!REEL && <Flowers density={q.flowers * 0.5} />}
      <PhotoFlowers quality={quality} />
      <Rabbits count={quality === 'low' ? 10 : quality === 'medium' ? 16 : 20} />
      {!location.search.includes('nob') && <Butterflies count={q.butterflies} />}
      {quality !== 'low' && <><Pollen /><DriftingPetals /><LightRays /></>}
      {REEL ? <><ReelDriver /><ReelCamera /></> : <CameraDirector />}
      <DayNightFlowers quality={quality} />
      <NightFlowers count={quality === 'low' ? 260 : quality === 'medium' ? 380 : 520} />
      <Fireflies count={quality === 'low' ? 260 : quality === 'medium' ? 700 : 1400} />
      {REEL && <FireflyHearts />}
      {!REEL && <NightReveal />}
      {FX && <EffectComposer multisampling={4}>
        {q.dof ? <DepthOfField worldFocusDistance={4.5} worldFocusRange={9} bokehScale={2.2} /> : <></>}
        <NightGrade />
        <Bloom mipmapBlur luminanceThreshold={0.82} luminanceSmoothing={0.25} intensity={0.45} radius={0.65} />
        <Vignette eskil={false} offset={0.35} darkness={0.42} />
      </EffectComposer>}
    </>
  )
}
