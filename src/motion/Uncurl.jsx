import { useCallback, useRef } from 'react'
import { curlPath, P_BOX } from './curl.js'
import { during } from './ease.js'
import useLoop from './useLoop.js'

export default function Uncurl({ running }) {
  const path = useRef(null)

  const draw = useCallback((seconds) => {
    const t = seconds % 5
    path.current.setAttribute('d', curlPath(0.92 * (during(t, 0.8, 2.4) - during(t, 2.9, 4.6))))
  }, [])
  useLoop(path, draw, running)

  return (
    <svg viewBox={P_BOX} className="uncurl" aria-hidden="true">
      <path ref={path} />
    </svg>
  )
}
