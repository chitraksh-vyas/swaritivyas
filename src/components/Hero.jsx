import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { config } from '../data/birthdayData'
import Photo from './Photo'
const calc = () => {
  const ms = new Date(config.partyDate) - new Date()
  if (ms <= 0) return null
  return { Days: Math.floor(ms / 864e5), Hours: Math.floor(ms / 36e5) % 24, Minutes: Math.floor(ms / 6e4) % 60, Seconds: Math.floor(ms / 1e3) % 60 }
}
export default function Hero() {
  const [left, setLeft] = useState(calc())
  useEffect(() => { const id = setInterval(() => setLeft(calc()), 1000); return () => clearInterval(id) }, [])
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-5 py-16">
      <div className="glass-panel hero-panel w-full max-w-3xl">
        <motion.div initial={{ scale: .6, opacity: 0, rotate: -6 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: 'spring', duration: 1.2 }}
          className="w-40 h-40 rounded-full overflow-hidden border-4 border-gold shadow-xl mb-6 mx-auto">
          <Photo src={config.heroPhoto} label="Hero Photo" bg="#E6E6FA" className="w-full h-full" />
        </motion.div>
        <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .4 }}
          className="text-4xl sm:text-6xl leading-tight">{config.babyName} is Turning One!</motion.h1>
        <p className="mt-3 text-lg">Join us for a little magic.</p>
        <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-4" role="timer" aria-label="Countdown to the party">
          {left ? Object.entries(left).map(([k, v]) => (
            <div key={k} className="card px-3 py-3 min-w-[64px] sm:min-w-[88px]">
              <div className="text-2xl sm:text-4xl font-extrabold text-gold">{String(v).padStart(2, '0')}</div>
              <div className="text-xs sm:text-sm">{k}</div>
            </div>)) : <p className="col-span-4 font-script text-2xl">The party is here!</p>}
        </div>
      </div>
    </section>
  )
}
