import { useEffect, useRef, useState } from 'react'

export default function ClickSparkles() {
  const [sparks, setSparks] = useState([])
  const nextId = useRef(0)

  useEffect(() => {
    const handleClick = event => {
      const id = nextId.current++
      setSparks(current => [...current.slice(-7), { id, x: event.clientX, y: event.clientY }])
    }

    window.addEventListener('click', handleClick)
    return () => window.removeEventListener('click', handleClick)
  }, [])

  return (
    <div className="click-sparkles" aria-hidden="true">
      {sparks.map(spark => (
        <span
          key={spark.id}
          className="click-sparkle"
          style={{ left: spark.x, top: spark.y }}
          onAnimationEnd={() => setSparks(current => current.filter(item => item.id !== spark.id))}
        >
          <i /><i /><i /><i /><i />
        </span>
      ))}
    </div>
  )
}
