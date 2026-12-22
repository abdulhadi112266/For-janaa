import { useEffect, useState } from 'react'
import { useValley } from '../store'

// A calm, deliberate rhythm: each phrase has time to land before the next.
const FLASHES = [
  'my beloved',
  'my heart',
  'my person',
  'my destiny',
  'my sunshine',
  'my reason',
  'my universe',
  'my forever',
  'I made something for you',
]
const STEP = 2050
const HOLD = 2600

const STARS = Array.from({ length: 58 }, (_, i) => ({
  left: (i * 37.7 + 11) % 100,
  top: (i * 19.3 + 7) % 100,
  delay: (i % 13) * -0.7,
  duration: 2.4 + (i % 5) * 0.7,
  size: i % 9 === 0 ? 2.5 : i % 4 === 0 ? 1.8 : 1.2,
}))

export default function Opening() {
  const [gone, setGone] = useState(() => useValley.getState().entered)
  const [i, setI] = useState(0)
  const [ready, setReady] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const last = FLASHES.length - 1

  useEffect(() => {
    if (gone) return
    const t = window.setTimeout(() => (i < last ? setI(i + 1) : setReady(true)), i < last ? STEP : HOLD)
    return () => window.clearTimeout(t)
  }, [i, gone, last])

  if (gone) return null
  const enter = () => {
    if (leaving || !ready) return
    setLeaving(true)
    window.setTimeout(() => {
      window.location.replace(`${window.location.pathname}?reel`)
    }, 1450)
  }

  return (
    <div className={`opening ${leaving ? 'out' : ''}`}>
      <div className="opening-sky" aria-hidden="true">
        {STARS.map((star, n) => (
          <i key={n} className="opening-star" style={{
            left: `${star.left}%`, top: `${star.top}%`,
            width: star.size, height: star.size,
            animationDelay: `${star.delay}s`, animationDuration: `${star.duration}s`,
          }} />
        ))}
        <i className="shooting-star shooting-star-one" />
        <i className="shooting-star shooting-star-two" />
        <i className="shooting-star shooting-star-three" />
      </div>
      <div className="opening-stage">
        <span key={i} className={`flash ${i === last ? 'final' : ''}`}>{FLASHES[i]}</span>
      </div>
      <button className={`opening-btn ${ready ? 'on' : ''}`} onClick={enter} disabled={!ready}>
        Your Garden
      </button>
    </div>
  )
}
