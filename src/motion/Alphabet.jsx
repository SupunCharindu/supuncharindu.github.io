import { useCallback, useRef } from 'react'
import { during } from './ease.js'
import useLoop from './useLoop.js'

const LETTERS = 'supnferadogbqkyzt'
const PAPER = ['var(--white)', 'var(--red)', 'var(--grey)']

// Each new letter slides in over the last one, cut at the angle of the fold
export default function Alphabet({ running }) {
  const box = useRef(null)

  const draw = useCallback((seconds) => {
    const beat = seconds / 0.9
    const n = Math.floor(beat)
    const [under, over] = box.current.children
    ;[under, over].forEach((sheet, i) => {
      sheet.textContent = LETTERS[(n + i) % LETTERS.length]
      sheet.style.background = PAPER[(n + i) % PAPER.length]
    })
    const edge = 160 * (1 - during(beat - n, 0.35, 1))
    over.style.clipPath = `polygon(0 ${edge}%, 100% ${edge - 45}%, 100% 200%, 0 200%)`
  }, [])
  useLoop(box, draw, running, 1.8)

  return (
    <div ref={box} className="alphabet" aria-hidden="true">
      <span />
      <span />
    </div>
  )
}
