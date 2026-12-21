const stars = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: (i * 53) % 100,
  y: (i * 37) % 100,
  delay: `${(i % 7) * -0.8}s`,
}))

const orbs = [
  { x: '12%', y: '18%', size: '18rem', color: 'var(--aurora-pink)', delay: '-8s' },
  { x: '68%', y: '4%', size: '22rem', color: 'var(--aurora-lilac)', delay: '-18s' },
  { x: '48%', y: '56%', size: '20rem', color: 'var(--aurora-blue)', delay: '-12s' },
  { x: '86%', y: '68%', size: '16rem', color: 'var(--aurora-peach)', delay: '-22s' },
]

export default function Ambient() {
  return (
    <div className="ambient fixed inset-0 pointer-events-none" aria-hidden="true">
      <div className="aurora-wash" />
      {orbs.map((orb, i) => (
        <div
          key={i}
          className="bokeh-orb"
          style={{
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            background: orb.color,
            animationDelay: orb.delay,
          }}
        />
      ))}
      {stars.map(star => (
        <span
          key={star.id}
          className="ambient-star"
          style={{ left: `${star.x}%`, top: `${star.y}%`, animationDelay: star.delay }}
        >
          ✦
        </span>
      ))}
    </div>
  )
}
