import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import World from './World'
import Overlay from './ui/Overlay'
import { REEL, CODE, SCENE_H } from './night/tod'
import { CodeEditor } from './night/CodeEditor'
import { ReelOverlay } from './night/Reel'
import Opening from './ui/Opening'
import { useValley } from './store'

// Automatic phone profile: avoid desktop-level rendering on touch devices.
const requestedQuality = new URLSearchParams(window.location.search).get('q')
const isPhone = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches
const quality = requestedQuality || 'high'

export default function App() {
  const entered = useValley((s) => s.entered)
  // Keep the opening light; restore the original High garden once the user enters.
  const sceneQuality = requestedQuality || (entered || REEL ? 'high' : 'medium')
  return (
    <>
      <div style={CODE ? { position: 'fixed', left: 0, top: 0, width: '100%', height: SCENE_H } : { position: 'fixed', inset: 0 }}>
      <Canvas
        frameloop={REEL ? 'never' : 'always'}
        shadows={sceneQuality !== 'low'}
        dpr={sceneQuality === 'low' ? 1 : isPhone ? [1, 1.15] : [1, 1.5]}
        gl={{ preserveDrawingBuffer: REEL, antialias: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ fov: CODE ? 48 : 55, near: 0.05, far: 2000, position: [26, 46, 118] }}
      >
        <Suspense fallback={null}>
          <World quality={sceneQuality} />
        </Suspense>
      </Canvas>
      </div>
      {CODE && <><style>{'html,body,#root{background:#000 !important}'}</style><CodeEditor /></>}
      {REEL ? <ReelOverlay /> : <Overlay />}
      {!REEL && <Opening />}
    </>
  )
}
