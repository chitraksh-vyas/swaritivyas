import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { config } from '../data/birthdayData'
export default function Cake() {
  const [lit, setLit] = useState(true)
  const blow = () => {
    if (!lit) return
    setLit(false)
    confetti({ particleCount: 140, spread: 90, origin: { y: .6 }, colors: ['#FADADD', '#FFE5D9', '#E6E6FA', '#D4AF37'] })
  }
  return (
    <section className="px-5 py-16 text-center">
      <div className="glass-panel mx-auto max-w-xl">
        <h2 className="text-3xl sm:text-4xl mb-2">Make a Wish</h2>
        <p className="mb-6">Tap the candle to blow it out.</p>
        <svg viewBox="0 0 300 280" className="mx-auto w-72 max-w-full" role="img" aria-label="Birthday cake with one candle">
          <ellipse cx="150" cy="262" rx="130" ry="12" fill="#E6E6FA" />
          <rect x="40" y="170" width="220" height="90" rx="18" fill="#FADADD" />
          <path d="M40 190 q18 22 36 0 t36 0 t36 0 t36 0 t36 0 t36 0 v-20 h-220z" fill="#fff" />
          <rect x="70" y="110" width="160" height="62" rx="16" fill="#FFE5D9" />
          <path d="M70 128 q16 20 32 0 t32 0 t32 0 t32 0 t32 0 v-18 h-160z" fill="#fff" />
          <text x="150" y="158" textAnchor="middle" fontFamily="Pacifico" fontSize="30" fill="#D4AF37">1</text>
          {[100, 150, 200].map(x => <circle key={x} cx={x} cy="228" r="6" fill="#D4AF37" opacity=".8" />)}
          <g onClick={blow} style={{ cursor: lit ? 'pointer' : 'default' }}>
            <rect x="144" y="62" width="12" height="50" rx="4" fill="#E6E6FA" stroke="#D4AF37" strokeWidth="2" />
            <rect x="120" y="20" width="60" height="90" fill="transparent" />
            {lit && <motion.path d="M150 24 c-12 14 -12 26 0 32 c12 -6 12 -18 0 -32z" fill="#FFB347"
              animate={{ scale: [1, 1.15, .95, 1.1, 1], rotate: [-3, 3, -2, 2, -3] }} style={{ originX: '150px', originY: '56px' }}
              transition={{ repeat: Infinity, duration: .9 }} />}
            <AnimatePresence>
              {!lit && [0, 1, 2].map(i => (
                <motion.circle key={i} cx={150 + (i - 1) * 6} cy="54" r="5" fill="#b9aebf"
                  initial={{ opacity: .8, cy: 54 }} animate={{ opacity: 0, cy: -10, r: 14 }} transition={{ duration: 1.8, delay: i * .2 }} />
              ))}
            </AnimatePresence>
          </g>
        </svg>
        <div className="mt-4 min-h-[4rem]">
          {lit ? <button className="btn" onClick={blow}>Make a Wish &amp; Blow</button> : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p className="font-script text-2xl mb-3">{config.wishReveal}</p>
              <button className="btn" onClick={() => setLit(true)}>Relight Candle</button>
            </motion.div>)}
        </div>
      </div>
    </section>
  )
}
