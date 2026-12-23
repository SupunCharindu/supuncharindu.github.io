import { useEffect } from 'react'
import { lessMotion } from './ease.js'

// Moves a value between 0 (at rest) and 1 (pointer on the tile) like a soft spring.
// It starts at 1, so every letter settles into place when the page opens.
export default function useSpring(ref, draw, { ready, delay }) {
  useEffect(() => {
    const tile = ref.current
    if (lessMotion()) {
      tile.classList.add('is-in')
      return draw(0)
    }

    let value = 1
    let speed = 0
    let target = 1
    let frame = 0
    let last = 0

    const tick = (now) => {
      const dt = last ? Math.min(0.032, (now - last) / 1000) : 0
      last = now
      speed += ((target - value) * 60 - speed * 9) * dt
      value += speed * dt
      const resting = dt > 0 && Math.abs(target - value) < 0.001 && Math.abs(speed) < 0.01
      if (resting) value = target
      draw(value)
      frame = resting ? 0 : requestAnimationFrame(tick)
    }
    const go = (to) => {
      target = to
      if (frame) return
      last = 0
      frame = requestAnimationFrame(tick)
    }

    draw(value)
    tile.classList.remove('is-in')
    if (!ready) return
    const timers = [
      setTimeout(() => {
        tile.classList.add('is-in')
        go(0)
      }, delay),
    ]
    const over = (event) => event.pointerType === 'mouse' && go(1)
    const leave = (event) => event.pointerType === 'mouse' && go(0)
    // a finger has no hover, so a tap plays the move once
    const tap = (event) => {
      if (event.pointerType === 'mouse') return
      go(1)
      timers.push(setTimeout(() => go(0), 650))
    }
    tile.addEventListener('pointerenter', over)
    tile.addEventListener('pointerleave', leave)
    tile.addEventListener('pointerdown', tap)
    return () => {
      timers.forEach(clearTimeout)
      cancelAnimationFrame(frame)
      tile.removeEventListener('pointerenter', over)
      tile.removeEventListener('pointerleave', leave)
      tile.removeEventListener('pointerdown', tap)
    }
  }, [ref, draw, ready, delay])
}
