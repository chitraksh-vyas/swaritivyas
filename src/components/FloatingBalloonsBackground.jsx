import { useState } from 'react'

const balloons = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: `${4 + ((i * 37) % 92)}%`,
  y: `${(i * 31) % 88}vh`,
  duration: `${38 + (i % 5) * 9}s`,
  delay: `${-((i * 11) % 46)}s`,
  scale: 0.72 + (i % 4) * 0.1,
  color: ['#f5b8d0', '#c8bdf5', '#ffd2b8', '#b9e3db'][i % 4],
  label: ['pink', 'lavender', 'peach', 'mint'][i % 4],
}))

const burstPoints = [
  { x: '-20px', y: '-24px' },
  { x: '0px', y: '-34px' },
  { x: '22px', y: '-22px' },
  { x: '-26px', y: '0px' },
  { x: '25px', y: '3px' },
  { x: '-12px', y: '24px' },
  { x: '13px', y: '26px' },
]

export default function FloatingBalloonsBackground() {
  const [popped, setPopped] = useState(() => new Set())
  const [bursting, setBursting] = useState(() => new Set())

  const pop = id => {
    setPopped(previous => new Set(previous).add(id))
    setBursting(previous => new Set(previous).add(id))
  }

  const finishBurst = id => {
    setBursting(previous => {
      const next = new Set(previous)
      next.delete(id)
      return next
    })
  }

  return (
    <div className="floating-balloons" role="group" aria-label="Floating balloons">
      {balloons.map(balloon => (
        <div
          key={balloon.id}
          className={`floating-balloon${popped.has(balloon.id) ? ' is-popped' : ''}`}
          style={{
            left: balloon.x,
            top: balloon.y,
            '--float-duration': balloon.duration,
            '--float-delay': balloon.delay,
            '--balloon-scale': balloon.scale,
          }}
        >
          {!popped.has(balloon.id) ? (
            <button
              type="button"
              className="floating-balloon__sway"
              onClick={() => pop(balloon.id)}
              aria-label={`Pop ${balloon.label} balloon`}
            >
              <svg viewBox="0 0 80 132" aria-hidden="true">
                <defs>
                  <linearGradient id={`balloon-fill-${balloon.id}`} x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#fff" stopOpacity=".72" />
                    <stop offset="35%" stopColor={balloon.color} />
                    <stop offset="100%" stopColor={balloon.color} stopOpacity=".8" />
                  </linearGradient>
                </defs>
                <ellipse cx="40" cy="43" rx="28" ry="35" fill={`url(#balloon-fill-${balloon.id})`} />
                <ellipse cx="29" cy="29" rx="6" ry="10" fill="#fff" opacity=".68" />
                <path d="M37 78 Q40 85 43 78 L40 84 Z" fill={balloon.color} />
                <path d="M40 84 C31 97 49 108 39 130" fill="none" stroke="#9e8ca5" strokeOpacity=".65" strokeWidth="1.4" />
              </svg>
            </button>
          ) : bursting.has(balloon.id) ? (
            <div className="balloon-burst" onAnimationEnd={event => {
              if (event.target === event.currentTarget) finishBurst(balloon.id)
            }} aria-hidden="true">
              {burstPoints.map((point, i) => (
                <span key={i} style={{ '--burst-x': point.x, '--burst-y': point.y }} />
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  )
}
