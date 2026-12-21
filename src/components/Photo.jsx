export const placeholder = (label, bg = '#FADADD') =>
  'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="${bg}"/><circle cx="150" cy="125" r="44" fill="#fff" opacity=".7"/><text x="150" y="215" font-family="sans-serif" font-size="20" text-anchor="middle" fill="#5b4a5e">${label}</text></svg>`)
export default function Photo({ src, label, bg, className = '' }) {
  return <img src={src} alt={label} loading="lazy" className={`object-cover ${className}`}
    onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = placeholder(label, bg) }} />
}
