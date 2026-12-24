import { useEffect, useRef } from 'react'
import Sheet from './Sheet.jsx'

// Shows one piece large, over the whole screen.
// pieces is the list it moves through, and index is the one on show.
// A motion piece has a Piece. Anything else is a drawing, shown whole.
// running and onToggle are for the pause button. Leave them out when nothing moves.
// <dialog> gives us Escape, keeps the keyboard inside, and puts the focus back when it closes.
export default function Viewer({ pieces, index, onChange, onClose, running, onToggle }) {
  const dialog = useRef(null)
  const closeButton = useRef(null)
  const { name, text, paper, Piece } = pieces[index]

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
    closeButton.current.focus()
  }, [])

  const move = (step) => onChange((index + step + pieces.length) % pieces.length)
  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  return (
    <dialog ref={dialog} className="viewer" aria-labelledby="viewer-name" onClose={onClose} onKeyDown={onKeyDown}>
      <div className="viewer-row">
        {onToggle && (
          <button type="button" className="button button-light" onClick={onToggle}>
            {running ? 'Pause motion' : 'Play motion'}
          </button>
        )}
        <button ref={closeButton} type="button" className="button button-light viewer-close" onClick={() => dialog.current.close()}>
          Close
        </button>
      </div>
      {Piece ? (
        <div className={`frame fit paper-${paper}`}>
          <Piece key={name} running={running} />
        </div>
      ) : (
        <div className="frame fit">
          <Sheet key={name} {...pieces[index]} />
        </div>
      )}
      <div className="viewer-row">
        <div className="viewer-words" aria-live="polite">
          <h2 id="viewer-name" className="heading">{name}</h2>
          <p>{text}</p>
        </div>
        <div className="viewer-buttons">
          <button type="button" className="button button-light" onClick={() => move(-1)}>Previous</button>
          <button type="button" className="button button-red" onClick={() => move(1)}>Next</button>
        </div>
      </div>
    </dialog>
  )
}
