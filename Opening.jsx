import { useEffect, useState } from 'react'
import { useValley } from '../store'

// PAGE 1: words flash by, a fraction of a second each, then the garden (page 2) opens.
// Edit the words here. The last one stays on screen.
const FLASHES = ['hey', 'you', 'yes, you', 'I made', 'something', 'tiny', 'for', 'someone', 'very', 'special', 'Jana']
const STEP = 1050 // slower phrase rhythm; each line has time to land
const HOLD = 1800 // let the final line breathe before the button appears

export default function Opening() {
  const set = useValley((s) => s.set)
  const [gone, setGone] = useState(() => useValley.getState().entered)
  const [i, setI] = useState(0)
  const [ready, setReady] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const last = FLASHES.length - 1

  useEffect(() => {
    if (gone) return
    const t = setTimeout(() => (i < last ? setI(i + 1) : setReady(true)), i < last ? STEP : HOLD)
    return () => clearTimeout(t)
  }, [i, gone, last])

  if (gone) return null
  const enter = () => {
    if (leaving) return
    setLeaving(true)
    // The opening button starts the complete cinematic, not free exploration.
    // ReelDriver hands the camera to walkaround mode when the 20-second reveal ends.
    window.setTimeout(() => {
      window.location.replace(`${window.location.pathname}?reel`)
    }, 650)
  }

  return (
    <div className={`opening ${leaving ? 'out' : ''}`}>
      <div className="opening-stage">
        <span key={i} className={`flash ${i === last ? 'final' : ''}`}>{FLASHES[i]}</span>
      </div>
      <button className={`opening-btn ${ready ? 'on' : ''}`} onClick={enter} disabled={!ready}>
        Enter her garden
      </button>
    </div>
  )
}
