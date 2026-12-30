import { useEffect, useState, useRef } from 'react'
import { assetPath } from './lib/assetPath'
const musicKey = 'epozivnice:music'

export default function Sound() {
  const player = useRef(null)
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem(musicKey) !== 'off'
    } catch {
      return true
    }
  })
  const startPlayback = useRef(null)
  useEffect(() => {
    if (startPlayback.current) return () => startPlayback.current.dispose()
    const audio = player.current
    audio.volume = 0.12
    // iOS can ignore the media element volume. Use a gain node there.
    let ctx
    if (audio.volume > 0.13 && window.AudioContext) {
      ctx = new AudioContext()
      const gain = ctx.createGain()
      gain.gain.value = 0.12
      ctx.createMediaElementSource(audio).connect(gain).connect(ctx.destination)
    }
    startPlayback.current = () => {
      if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {})
      if (audio.paused) audio.play().catch(() => {})
    }
    return startPlayback.current.dispose = () => {
      audio.pause()
      queueMicrotask(() => { if (!audio.isConnected) ctx?.close() })
    }
  }, [])
  useEffect(() => {
    if (!enabled) return
    const start = startPlayback.current
    start()
    // Browsers may require a user gesture before allowing sound.
    const retry = (event) => {
      if (!event.target.closest('.music')) start()
    }
    document.addEventListener('click', retry, { once: true })
    return () => document.removeEventListener('click', retry)
  }, [enabled])

  function toggle() {
    if (enabled) player.current.pause()
    else startPlayback.current()
    setEnabled(!enabled)
    try {
      localStorage.setItem(musicKey, enabled ? 'off' : 'on')
    } catch {
      // Keep the in-memory choice when browser storage is unavailable.
    }
  }

  const mode = enabled ? 'playing' : 'off'
  const label = enabled ? 'Isključi muziku' : 'Uključi muziku'
  return (
    <>
      <audio ref={player} src={assetPath("piano.mp3")} loop preload="none" />
      <button
        className={'music circle ' + mode}
        aria-label={label}
        title={label}
        aria-pressed={mode === 'playing'}
        onClick={toggle}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {enabled ? <><circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/></> : <path d="M11 5 6 9H3v6h3l5 4z M16 10l5 5m0-5-5 5"/>}
        </svg>
      </button>
    </>
  )
}
