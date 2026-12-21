import { useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
// Brahms-style lullaby phrase (public domain), played with soft triangle "music-box" tones
const NOTES = [[392,.5],[392,.5],[494,1],[392,.5],[392,.5],[494,1],[392,.5],[494,.5],[587,1],[523,1],[440,.5],[440,.5],[523,1],[392,1.5]]
const hz = n => n
export default function MusicButton() {
  const [on, setOn] = useState(false)
  const ctx = useRef(null), timer = useRef(null), stop = useRef(false)
  const play = () => {
    let t = ctx.current.currentTime + 0.1
    NOTES.forEach(([f, d]) => {
      const o = ctx.current.createOscillator(), g = ctx.current.createGain()
      o.type = 'triangle'; o.frequency.value = hz(f)
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.001, t + d * 0.9 + 0.5)
      o.connect(g).connect(ctx.current.destination); o.start(t); o.stop(t + d * 0.9 + 0.6)
      t += d * 0.8
    })
    timer.current = setTimeout(() => { if (!stop.current) play() }, (t - ctx.current.currentTime + 1.5) * 1000)
  }
  const toggle = () => {
    if (on) { stop.current = true; clearTimeout(timer.current); setOn(false); return }
    ctx.current = ctx.current || new (window.AudioContext || window.webkitAudioContext)()
    ctx.current.resume(); stop.current = false; setOn(true); play()
  }
  return (
    <button onClick={toggle} aria-label={on ? 'Turn sound off' : 'Turn sound on'}
      className="fixed top-4 right-4 z-40 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-gold">
      {on ? <Volume2 /> : <VolumeX />}
    </button>
  )
}
