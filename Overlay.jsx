import { useState } from 'react'
import { useValley } from '../store'
import { setAmbience } from '../audio/ambience'
import AfterGarden from './AfterGarden'

const Icon = {
  soundOn: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" /></svg>,
  soundOff: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M17 9.5l5 5M22 9.5l-5 5" fill="none" /></svg>,
  day: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" fill="none" /></svg>,
  night: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.7 8.7 0 1 0 20.5 15.2Z" /></svg>,
  full: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" /></svg>,
}

export default function Overlay() {
  const { started, scrolled, focus, sound, night, nightSequence, set } = useValley()
  const [moreOpen, setMoreOpen] = useState(false)
  const [journeyOpen, setJourneyOpen] = useState(false)
  const toggleSound = () => { setAmbience(!sound); set({ sound: !sound }) }
  const toggleFull = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())

  return (
    <div className="ui">
      <header className="bar">
        <span className="brand">Where flowers dream<small>Step into a world that blooms with life</small></span>
        <button className="more-to-go" onClick={() => { setMoreOpen(false); setJourneyOpen(true) }} aria-expanded={journeyOpen}>
          <span className="more-sparkle" aria-hidden="true">✧</span>
          There's more to go
          <span className="more-arrow" aria-hidden="true">{moreOpen ? '−' : '+'}</span>
        </button>
        <nav>
          <button className="pill" onClick={toggleSound} aria-pressed={sound} title="Nature sounds">
            {sound ? Icon.soundOn : Icon.soundOff}<span>{sound ? 'Sound on' : 'Sound off'}</span>
          </button>
          <button className="pill icon" onClick={() => night || nightSequence ? set({ night: false, nightSequence: false }) : set({ nightSequence: true, night: false })} aria-label={night || nightSequence ? 'Switch to daytime' : 'Reveal the firefly night'} aria-pressed={night || nightSequence} title={night || nightSequence ? 'Daytime' : 'Firefly night reveal'}>{night || nightSequence ? Icon.night : Icon.day}</button>
          <button className="pill icon" onClick={toggleFull} aria-label="Fullscreen" title="Fullscreen">{Icon.full}</button>
        </nav>
      </header>

      {journeyOpen && <AfterGarden onClose={() => setJourneyOpen(false)} />}

      {moreOpen && (
        <div className="more-note" role="status">
          <button className="more-close" onClick={() => setMoreOpen(false)} aria-label="Close">×</button>
          <span className="more-note-kicker">A little further, Jana</span>
          <p>The garden is only the beginning. There's a whole little universe waiting beyond it.</p>
        </div>
      )}

      <div className={`scroll-hint ${started && scrolled < 0.02 && !focus ? 'on' : ''}`}>
        <span className="track"><span className="dot" /></span>
        <span className="desktop-controls">WASD / arrows to wander · drag to look · click a flower</span>
        <span className="mobile-controls">Swipe to wander · tap a flower</span>
      </div>

      <div className="journey" aria-hidden="true"><span style={{ transform: `scaleY(${scrolled})` }} /></div>

      <div className={`focus-card ${focus ? 'on' : ''}`}>
        {focus && (
          <>
            <strong>{focus.name}</strong>
            <em>{focus.latin}</em>
            <p className="flower-note">{focus.note}</p>
            <button className="pill" onClick={() => set({ focus: null })}>Return to the path</button>
          </>
        )}
      </div>
    </div>
  )
}