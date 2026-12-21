import { useState } from 'react'
import { MapPin, Calendar, Shirt, Download } from 'lucide-react'
import { config } from '../data/birthdayData'
const fmt = d => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
function downloadIcs() {
  const s = new Date(config.partyDate), e = new Date(s.getTime() + config.partyDurationHours * 36e5)
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//First Birthday//EN', 'BEGIN:VEVENT', `UID:${s.getTime()}@birthday`, `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(s)}`, `DTEND:${fmt(e)}`, `SUMMARY:${config.babyName}'s 1st Birthday`, `LOCATION:${config.venueName}\\, ${config.venueAddress}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'birthday-party.ics'; a.click()
}
export default function Party() {
  const when = new Date(config.partyDate)
  const [f, setF] = useState({ name: '', adults: 1, kids: 0, attending: 'yes' })
  const [done, setDone] = useState(false)
  const submit = e => {
    e.preventDefault()
    try { const all = JSON.parse(localStorage.getItem('rsvps') || '[]'); localStorage.setItem('rsvps', JSON.stringify([...all, { ...f, at: Date.now() }])) } catch {}
    setDone(true)
  }
  const inp = 'w-full rounded-xl border border-blush px-3 py-2 bg-cream'
  return (
    <section className="px-5 py-16 max-w-lg mx-auto">
      <h2 className="text-3xl sm:text-4xl text-center mb-8">Party Details</h2>
      <div className="card p-6 space-y-3">
        <p className="flex gap-3"><Calendar className="text-gold shrink-0" />{when.toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}</p>
        <p className="flex gap-3"><MapPin className="text-gold shrink-0" />{config.venueName}, {config.venueAddress}</p>
        <p className="flex gap-3"><Shirt className="text-gold shrink-0" />Dress code: {config.dressCode}</p>
        <a className="btn inline-block" href={config.mapsLink} target="_blank" rel="noreferrer">Open in Google Maps</a>
      </div>
      <form onSubmit={submit} className="card p-6 mt-6 space-y-3">
        <h3 className="text-2xl">RSVP</h3>
        {done ? <p>Thank you, {f.name}! {f.attending === 'yes' ? "We can't wait to celebrate with you." : "We'll miss you!"}</p> : (<>
          <label className="block">Your name<input required className={inp} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></label>
          <div className="grid grid-cols-2 gap-3">
            <label>Adults<input type="number" min="0" className={inp} value={f.adults} onChange={e => setF({ ...f, adults: e.target.value })} /></label>
            <label>Kids<input type="number" min="0" className={inp} value={f.kids} onChange={e => setF({ ...f, kids: e.target.value })} /></label>
          </div>
          <div className="flex gap-4">{['yes', 'no'].map(v => <label key={v}><input type="radio" name="att" checked={f.attending === v} onChange={() => setF({ ...f, attending: v })} /> {v === 'yes' ? 'Joyfully attending' : 'Cannot make it'}</label>)}</div>
          <button className="btn w-full">Send RSVP</button></>)}
        <button type="button" onClick={downloadIcs} className="w-full flex items-center justify-center gap-2 rounded-full border-2 border-gold py-2 font-extrabold text-gold"><Download size={18} />Add to Calendar (.ics)</button>
      </form>
    </section>
  )
}
