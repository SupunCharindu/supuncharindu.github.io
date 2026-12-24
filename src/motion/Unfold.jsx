import { useCallback, useId, useRef } from 'react'
import { during } from './ease.js'
import { RIBBON } from './ribbon.js'
import useLoop from './useLoop.js'

export default function Unfold({ running }) {
  const svg = useRef(null)
  const id = useId()

  const draw = useCallback((seconds) => {
    const t = seconds % 3.4
    svg.current.querySelectorAll('clipPath rect').forEach((rect, i) => {
      const opened = 200 * during(t, i * 0.32, i * 0.32 + 0.5)
      const closed = 200 * during(t, 2 + i * 0.32, 2.5 + i * 0.32)
      const fromRight = i % 2 === 0
      rect.setAttribute('x', fromRight ? 200 - opened : closed)
      rect.setAttribute('width', Math.max(0, opened - closed))
    })
  }, [])
  useLoop(svg, draw, running, 1.6)

  return (
    <svg ref={svg} viewBox="0 0 200 242" className="unfold" aria-hidden="true">
      {RIBBON.map((points, i) => (
        <g key={points}>
          <clipPath id={`${id}${i}`}>
            <rect height="242" />
          </clipPath>
          <polygon points={points} clipPath={`url(#${id}${i})`} />
        </g>
      ))}
    </svg>
  )
}
