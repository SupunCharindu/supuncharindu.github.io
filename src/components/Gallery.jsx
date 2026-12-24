import { useState } from 'react'
import { gallery } from '../content/gallery.jsx'
import { lessMotion } from '../motion/ease.js'

// Pieces that are still coming only show on the Motion page
const finished = gallery.filter((piece) => !piece.soon)

export default function Gallery() {
  const [running, setRunning] = useState(() => !lessMotion())

  return (
    <section id="art" className="fold fold-black gallery">
      <div className="gallery-top">
        <h2 className="heading">Art and motion</h2>
        <button type="button" className="button button-light" onClick={() => setRunning(!running)}>
          {running ? 'Pause motion' : 'Play motion'}
        </button>
      </div>
      <div className="strip" tabIndex="0" role="region" aria-label="Art and motion pieces">
        {finished.map(({ name, width, paper, Piece, image, alt }) => (
          <figure key={name} style={{ width }}>
            <div className={`frame paper-${paper}`}>
              {Piece ? <Piece running={running} /> : <img src={image} alt={alt} loading="lazy" />}
            </div>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="gallery-links">
        <a href="/motion/" className="text-button">See all motion</a>
        <a href="/art/" className="text-button">See all art</a>
      </div>
    </section>
  )
}
