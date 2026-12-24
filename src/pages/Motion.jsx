import { useState } from 'react'
import { IntroPicture } from '../components/MotionPictures.jsx'
import PageTop from '../components/PageTop.jsx'
import Viewer from '../components/Viewer.jsx'
import { gallery } from '../content/gallery.jsx'
import { lessMotion } from '../motion/ease.js'

// Only finished pieces open large
const finished = gallery.filter((piece) => !piece.soon)

export default function Motion({ playAgain }) {
  const [running, setRunning] = useState(() => !lessMotion())
  const [shown, setShown] = useState(null) // which finished piece is open, or null

  const open = (event, name) => {
    event.currentTarget.focus() // Safari does not do this on a click, and the focus comes back here
    setShown(finished.findIndex((piece) => piece.name === name))
  }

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
            <div className={`frame fit paper-${paper}`}>
              <Piece running={running && shown === null} />
              {soon && <span className="soon">{soon}</span>}
            </div>
            <figcaption>
              <b>{name}</b>
              <span>{kind}</span>
            </figcaption>
            {!soon && (
              <button type="button" className="open-piece" aria-label={`Open ${name}`} onClick={(event) => open(event, name)} />
            )}
          </figure>
        ))}
      </section>
      {shown !== null && (
        <Viewer
          pieces={finished}
          index={shown}
          onChange={setShown}
          onClose={() => setShown(null)}
          running={running}
          onToggle={() => setRunning(!running)}
        />
      )}
    </>
  )
}
