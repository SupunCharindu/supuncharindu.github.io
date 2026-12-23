import { useEffect, useRef, useState } from 'react'
import outline from '../assets/shapes/p-outline.svg'

// The p as an outline. Its red centre line is drawn when it scrolls into view.
export default function LetterDrawing() {
  const box = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.5 })
    watcher.observe(box.current)
    return () => watcher.disconnect()
  }, [])

  return (
    <div ref={box} className={seen ? 'letter-drawing is-seen' : 'letter-drawing'}>
      <img src={outline} alt="The letter p, drawn as an outline over its red centre line" />
      <svg viewBox="811.4 -44.2 459.9 571.4" aria-hidden="true">
        <g transform="translate(875.4 0)">
          <path pathLength="1" d="M0 486V-5" />
          <path pathLength="1" d="M0 212V200A165 165 0 0 1 330 200A165 165 0 0 1 165 365A90 90 0 0 1 86 236A60 60 0 0 1 184 226" />
        </g>
      </svg>
    </div>
  )
}
