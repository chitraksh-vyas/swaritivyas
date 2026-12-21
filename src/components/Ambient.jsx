const stars = Array.from({ length: 18 }, (_, i) => ({ i, x: (i * 53) % 100, y: (i * 37) % 90, d: (i % 5) * 0.6 }))
export default function Ambient() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      {[8, 30, 55, 75].map((top, i) => (
        <div key={i} className="drift absolute rounded-full bg-lavender/60 blur-sm"
          style={{ top: `${top}%`, width: 120 + i * 30, height: 36 + i * 8, animationDuration: `${70 + i * 25}s`, animationDelay: `-${i * 20}s` }} />
      ))}
      {stars.map(s => (
        <span key={s.i} className="twinkle absolute text-gold" style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${s.d}s`, fontSize: 10 + (s.i % 3) * 4 }}>✦</span>
      ))}
    </div>
  )
}
