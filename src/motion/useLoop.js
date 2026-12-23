import { useEffect, useRef } from 'react'

// Calls draw(seconds) on every frame, but only while the element is on screen.
export default function useLoop(ref, draw, running, still = 0) {
  const time = useRef(still)

  useEffect(() => {
    draw(time.current)
    if (!running) return

    let frame = 0
    let last = 0
    const tick = (now) => {
      if (last) time.current += Math.min(0.05, (now - last) / 1000)
      last = now
      draw(time.current)
      frame = requestAnimationFrame(tick)
    }
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      last = 0
      if (entry.isIntersecting) frame = requestAnimationFrame(tick)
    })
    watcher.observe(ref.current)

    return () => {
      watcher.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [ref, draw, running])
}
