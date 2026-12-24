import { useState } from 'react'
import PageTop from '../components/PageTop.jsx'
import Sheet from '../components/Sheet.jsx'
import Viewer from '../components/Viewer.jsx'
import { art } from '../content/art.jsx'

// Only finished drawings open large
const finished = art.filter((drawing) => !drawing.soon)

export default function Art() {
  const [shown, setShown] = useState(null) // which finished drawing is open, or null

  const open = (event, drawing) => {
    event.currentTarget.focus() // Safari does not do this on a click, and the focus comes back here
    setShown(finished.indexOf(drawing))
  }

  return (
    <>
      <PageTop title="Art" text="Drawings and lettering, on paper and on screen." tone="black" />
      <section className="page-body on-grey" aria-label="Drawings">
        <div className="art-columns">
          {art.map((drawing) => (
            <figure key={drawing.name}>
              <Sheet {...drawing} />
              <figcaption>
                <b>{drawing.name}</b>
                <span>{drawing.kind}</span>
              </figcaption>
              {!drawing.soon && (
                <button type="button" className="open-piece" aria-label={`Open ${drawing.name}`} onClick={(event) => open(event, drawing)} />
              )}
            </figure>
          ))}
        </div>
      </section>
      {shown !== null && (
        <Viewer pieces={finished} index={shown} onChange={setShown} onClose={() => setShown(null)} />
      )}
    </>
  )
}
