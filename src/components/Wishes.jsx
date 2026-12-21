import { useState } from 'react'
import { motion } from 'framer-motion'
import { sampleWishes } from '../data/birthdayData'
const colors = ['#FADADD', '#E6E6FA', '#FFE5D9', '#FFF3C4']
const load = () => { try { return JSON.parse(localStorage.getItem('wishes') || '[]') } catch { return [] } }
export default function Wishes() {
  const [mine, setMine] = useState(load)
  const [name, setName] = useState(''), [text, setText] = useState('')
  const add = e => {
    e.preventDefault()
    const next = [{ id: String(Date.now()), name, text, color: colors[mine.length % 4] }, ...mine]
    setMine(next); try { localStorage.setItem('wishes', JSON.stringify(next)) } catch {}
    setName(''); setText('')
  }
  return (
    <section className="px-5 py-16 max-w-2xl mx-auto">
      <h2 className="text-3xl sm:text-4xl text-center mb-2">Blessing Wall</h2>
      <p className="text-center mb-6">Write a wish for her to read when she grows up.</p>
      <form onSubmit={add} className="card p-5 space-y-3 mb-8">
        <input required placeholder="Your name" value={name} onChange={e => setName(e.target.value)} className="w-full rounded-xl border border-blush px-3 py-2" />
        <textarea required rows="3" maxLength="240" placeholder="Your blessing…" value={text} onChange={e => setText(e.target.value)} className="w-full rounded-xl border border-blush px-3 py-2" />
        <button className="btn">Add my blessing</button>
      </form>
      <div className="grid sm:grid-cols-2 gap-4">
        {[...mine, ...sampleWishes].map((w, i) => (
          <motion.div key={w.id} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} style={{ background: `${w.color}aa`, rotate: i % 2 ? 1.5 : -1.5 }} className="rounded-2xl border border-white/60 backdrop-blur-md p-4 shadow">
            <p>{w.text}</p><p className="mt-2 font-script text-sm text-right">– {w.name}</p>
          </motion.div>))}
      </div>
    </section>
  )
}
