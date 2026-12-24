// The alphabet of Supun Display, as text
export function AlphabetSheet() {
  return (
    <p className="alphabet-sheet" role="img" aria-label="The letters a to z in Supun Display">
      {['abcde', 'fghij', 'klmn', 'opqrs', 'tuvw', 'xyz'].map((row) => <span key={row}>{row}</span>)}
    </p>
  )
}

// Pictures for drawings that are not here yet, made from letters.
// size, left and top are in % of the sheet. look is 'solid', 'outline' or 'hatch' (lines at an angle).
function Letter({ children, size, left, top, ink = 'black', look = 'solid', angle = -21.8 }) {
  const style = { fontSize: `${size}cqw`, left: `${left}%`, top: `${top}%`, '--ink': `var(--${ink})`, '--angle': `${angle}deg` }
  return <span className={`art-letter is-${look}`} style={style} aria-hidden="true">{children}</span>
}

export function PencilPicture() {
  return <Letter size={92} left={24} top={-4} look="hatch">s</Letter>
}

export function InkPicture() {
  return <Letter size={150} left={6} top={-12} look="outline">g</Letter>
}

export function PortraitPicture() {
  return <Letter size={190} left={-22} top={14} ink="white" look="hatch" angle={21.8}>a</Letter>
}

export function SketchbookPicture() {
  return (
    <>
      <Letter size={66} left={6} top={-6} look="outline">u</Letter>
      <Letter size={66} left={46} top={30} ink="red" look="hatch">n</Letter>
    </>
  )
}

export function PosterPicture() {
  return (
    <>
      <span className="poster-slope" />
      <Letter size={170} left={14} top={-8}>f</Letter>
    </>
  )
}

export function PaintingPicture() {
  return (
    <>
      <Letter size={150} left={-8} top={-46} ink="white">e</Letter>
      <Letter size={70} left={54} top={18} look="hatch">o</Letter>
    </>
  )
}

export function LifePicture() {
  return <Letter size={150} left={4} top={-20} look="hatch" angle={68.2}>y</Letter>
}
