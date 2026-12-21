import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { milestones } from '../data/birthdayData'
import Photo from './Photo'
const bgs = ['#FADADD', '#E6E6FA', '#FFE5D9']
export default function Storybook() {
  const [open, setOpen] = useState(null)
  const m = open !== null ? milestones[open] : null
  return (
    <section className="py-16 px-4 sm:px-8">
      <div className="glass-panel mx-auto max-w-6xl overflow-hidden">
        <h2 className="text-3xl sm:text-4xl text-center mb-8 px-5">12 Months of Magic</h2>
        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-6 pb-6">
          {milestones.map((x, i) => (
            <motion.button key={x.id} layoutId={`card-${x.id}`} onClick={() => setOpen(i)} whileTap={{ scale: .97 }}
              className="snap-center shrink-0 w-64 bg-white/65 backdrop-blur-md border border-white/60 rounded-2xl p-3 pb-5 shadow-lg text-left" style={{ rotate: (i % 2 ? 2 : -2) }}
              aria-label={`Open ${x.label}`}>
              <div className="relative">
                <Photo src={x.photo} label={`${x.label} Photo`} bg={bgs[i % 3]} className="w-full h-60" />
                <span className="absolute -top-2 -right-2 bg-gold text-white text-sm font-extrabold rounded-full px-3 py-1">{x.label}</span>
              </div>
              <p className="text-xs mt-3 text-gold font-extrabold">{x.date}</p>
              <p className="font-semibold">{x.caption}</p>
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {m && createPortal(
          <motion.div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-5"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div layoutId={`card-${m.id}`} onClick={e => e.stopPropagation()} className="glass-panel p-4 pb-6 max-w-sm w-full relative">
              <button className="absolute top-2 right-2 z-10 bg-white rounded-full p-1" onClick={() => setOpen(null)} aria-label="Close"><X /></button>
              <Photo src={m.photo} label={`${m.label} Photo`} bg={bgs[open % 3]} className="w-full aspect-square" />
              <h3 className="text-2xl mt-4">{m.label}</h3>
              <p className="text-gold font-extrabold text-sm">{m.date}</p>
              <p className="mt-2">{m.caption}</p>
            </motion.div>
          </motion.div>,
          document.body,
        )}
      </AnimatePresence>
    </section>
  )
}
