import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { facts } from '../data/birthdayData'
const cols = ['#FADADD', '#E6E6FA', '#FFE5D9', '#FFF3C4']
export default function Balloons() {
  const [popped, setPopped] = useState([])
  const [fact, setFact] = useState(null)
  const pop = (i, e) => {
    if (popped.includes(i)) return
    setPopped(p => [...p, i]); setFact(facts[i])
    const r = e.currentTarget.getBoundingClientRect()
    confetti({ particleCount: 30, spread: 60, startVelocity: 20, origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight }, colors: [cols[i % 4], '#D4AF37'] })
  }
  return (
    <section className="px-5 py-16 text-center">
      <div className="glass-panel mx-auto max-w-2xl">
        <h2 className="text-3xl sm:text-4xl mb-2">Little Things We Love</h2>
        <p className="mb-6">Pop a balloon to find out why.</p>
        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto h-56 items-end">
          {facts.map((_, i) => (
            <AnimatePresence key={i}>
              {!popped.includes(i) && (
                <motion.button onClick={e => pop(i, e)} aria-label="Pop balloon"
                  animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 3 + (i % 3), delay: i * .2 }}
                  exit={{ scale: 1.8, opacity: 0, transition: { duration: .2 } }}>
                  <svg viewBox="0 0 60 90" className="w-full"><ellipse cx="30" cy="32" rx="24" ry="30" fill={cols[i % 4]} stroke="#D4AF37" strokeWidth="1.5" />
                    <ellipse cx="21" cy="22" rx="5" ry="8" fill="#fff" opacity=".6" /><path d="M30 62 q-6 14 0 26" stroke="#b9aebf" fill="none" /></svg>
                </motion.button>)}
            </AnimatePresence>
          ))}
        </div>
        <div className="min-h-[5rem] mt-6" aria-live="polite">
          {fact && <motion.p key={fact} initial={{ scale: .7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card inline-block px-6 py-4 font-script text-lg">{fact}</motion.p>}
        </div>
        <button className="btn mt-2" onClick={() => { setPopped([]); setFact(null) }}>Refill Balloons</button>
      </div>
    </section>
  )
}
