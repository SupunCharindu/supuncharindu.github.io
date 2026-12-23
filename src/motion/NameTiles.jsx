import { useCallback, useId, useRef } from 'react'
import { curlPath } from './curl.js'
import { clamp } from './ease.js'
import { RIBBON } from './ribbon.js'
import useSpring from './useSpring.js'

// The name, one letter to a tile. Each letter has its own move:
// v is 0 when the letter rests and 1 when the pointer is on its tile.

function Tile({ className, draw, ready, order, children }) {
  const tile = useRef(null)
  const drawTile = useCallback((v) => draw(tile.current, v), [draw])
  useSpring(tile, drawTile, { ready, delay: 900 + order * 110 })

  return (
    <div ref={tile} className={`name-tile ${className}`}>
      <svg viewBox="0 0 288 560">{children}</svg>
    </div>
  )
}

const Letter = ({ children, ...rest }) => (
  <text x="144" y="388" textAnchor="middle" {...rest}>{children}</text>
)

// S folds up like a ribbon
function foldUp(tile, v) {
  const open = 3 - 2.4 * v
  tile.querySelectorAll('clipPath rect').forEach((rect, i) => {
    const width = 200 * clamp(open - i)
    rect.setAttribute('x', i % 2 ? 0 : 200 - width)
    rect.setAttribute('width', width)
  })
}
// u swings from side to side
function swing(tile, v) {
  tile.querySelector('text').setAttribute('transform', `rotate(${-26 * v} 144 150)`)
}
// p opens its curl
function uncurl(tile, v) {
  tile.querySelector('path').setAttribute('d', curlPath(0.9 * v))
}
// u turns over and becomes an n
function turnOver(tile, v) {
  tile.querySelector('text').setAttribute('transform', `rotate(${24 + 156 * v} 144 270)`)
}
// n leaves through the top while the next one comes in from below
function passBy(tile, v) {
  tile.querySelector('g').setAttribute('transform', `translate(0 ${-560 * v})`)
}

export default function NameTiles({ ready }) {
  const id = useId()

  return (
    <div className="name" aria-hidden="true">
      <Tile className="ink-red on-black" draw={foldUp} ready={ready} order={0}>
        <g transform="translate(44 159)">
          {RIBBON.map((points, i) => (
            <g key={points}>
              <clipPath id={`${id}${i}`}><rect width="200" height="242" /></clipPath>
              <polygon points={points} clipPath={`url(#${id}${i})`} />
            </g>
          ))}
        </g>
      </Tile>
      <Tile className="ink-black on-grey" draw={swing} ready={ready} order={1}>
        <Letter>u</Letter>
      </Tile>
      <Tile className="ink-black on-red" draw={uncurl} ready={ready} order={2}>
        <path transform="translate(28 142) scale(0.5835) translate(-837.4 18.2)" d={curlPath(0)} />
      </Tile>
      <Tile className="ink-white on-black" draw={turnOver} ready={ready} order={3}>
        <Letter transform="rotate(24 144 270)">u</Letter>
      </Tile>
      <Tile className="ink-red on-grey" draw={passBy} ready={ready} order={4}>
        <g>
          <Letter>n</Letter>
          <Letter y="948">n</Letter>
          <Letter y="-172">n</Letter>
        </g>
      </Tile>
    </div>
  )
}
