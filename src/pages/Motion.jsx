import { useState } from 'react'
import { IntroPicture } from '../components/MotionPictures.jsx'
import PageTop from '../components/PageTop.jsx'
import { gallery } from '../content/gallery.jsx'
import { lessMotion } from '../motion/ease.js'

export default function Motion({ playAgain }) {
  const [running, setRunning] = useState(() => !lessMotion())

  return (
    <>
      <PageTop title="Motion" text="Loops, intros and letters that will not sit still." tone="grey">
        <button type="button" className="button" onClick={() => setRunning(!running)}>
          {running ? 'Pause motion' : 'Play motion'}
        </button>
      </PageTop>
      <section className="page-body on-black motion-grid" aria-label="Motion pieces">
        <figure className="motion-intro">
          <div className="frame paper-red">
            <IntroPicture />
            <button type="button" className="button" aria-label="Play the site intro" onClick={playAgain}>Play</button>
          </div>
          <figcaption>
            <h2 className="heading">Site intro</h2>
            <span>Five seconds, drawn in code</span>
          </figcaption>
        </figure>
        {gallery.map(({ name, kind, columns, half, paper, Piece, soon }) => (
          <figure key={name} className={half ? 'is-half' : columns === 12 ? 'is-full' : undefined} style={{ '--columns': columns }}>
            <div className={`frame paper-${paper}`}>
              <Piece running={running} />
              {soon && <span className="soon">{soon}</span>}
            </div>
            <figcaption>
              <b>{name}</b>
              <span>{kind}</span>
            </figcaption>
          </figure>
        ))}
      </section>
    </>
  )
}
