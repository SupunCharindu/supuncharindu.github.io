import { useCallback, useRef } from 'react'
import useLoop from './useLoop.js'

const ROWS = ['websites', 'motion', 'art', 'supun', 'fernando', 'websites', 'motion']

// Rows of words that slide past each other along the angle of the fold
export default function Marquee({ running }) {
  const box = useRef(null)

  const draw = useCallback((seconds) => {
    ;[...box.current.children].forEach((row, i) => {
      const loop = ((seconds * (0.07 + (i % 3) * 0.02)) % 1) * 50
      row.style.transform = `translateX(${i % 2 ? loop - 50 : -loop}%)`
    })
  }, [])
  useLoop(box, draw, running, 1)

  return (
    <div ref={box} className="marquee" aria-hidden="true">
      {ROWS.map((word, i) => (
        <p key={i}>{`${word} `.repeat(12)}</p>
      ))}
    </div>
  )
}
