// Edit everything here. Drop photos into public/photos/ and keep the names below.
export const config = {
  babyName: 'Swariti Vyas',
  birthDate: '2026-02-19',
  partyDate: '2027-02-19T16:00:00+05:30',
  partyDurationHours: 3,
  venueName: 'Chiranjeev',
  venueAddress: 'Mangal Vihar, Jaipur, Rajasthan 302018',
  mapsLink: 'https://maps.app.goo.gl/NDR56LMCafktqijH7',
  dressCode: 'Pastels',
  heroPhoto: './photos/hero.jpg',
  wishReveal: 'Your wish is on its way, little one!',
}

const captions = [
  'Welcome to the world, cute little princess.', 'Your first smile melted every heart.', 'Tiny fists and big yawns.',
  'You found your giggle!', 'Tummy time champion.', 'Rolling over like a pro.', 'Sitting up and looking around.',
  'Your first taste of mashed banana.', 'Crawling off on adventures.', 'Pulling up to stand.',
  'Waving hello to everyone.', 'Cruising along the furniture.', 'One whole year of magic!',
]
export const milestones = captions.map((caption, i) => {
  const d = new Date(config.birthDate); d.setMonth(d.getMonth() + i)
  return {
    id: i, label: i === 0 ? 'Welcome to the World' : `Month ${i}`,
    badge: i === 0 ? '0' : String(i),
    date: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    caption, photo: `./photos/month-${i === 0 ? 0 : i}.jpg`,
  }
})

export const facts = [
  'Favourite toy: her soft bunny', 'Funniest habit: sneaky peek-a-boo', 'First word: "Boggie Boggie"',
  'Favourite snack: banana & Chikoo', 'Best giggle trigger: random words', 'Loves: bath-time splashes',
  'Favourite song: Lakdi ki kathi', 'Superpower: picking tiny things up with her fingers', 'Favourite colour: pink & purple', 'Best cuddle buddy: her teddy bear',
]

export const sampleWishes = [
  { id: 's1', name: 'Nani', text: 'May your life be as bright as your smile.', color: '#FADADD' },
  { id: 's2', name: 'Mama & Papa', text: 'We loved you before we met you. Stay curious, stay kind.', color: '#E6E6FA' },
  { id: 's3', name: 'Masi', text: 'Wishing you endless stories, sticky hugs and fearless dreams.', color: '#FFE5D9' },
  { id: 's4', name: 'Dada', text: 'Grow up brave and happy, my little star.', color: '#FFF3C4' },
]
