import step1 from '../assets/shapes/fold-step1.svg'
import step2 from '../assets/shapes/fold-step2.svg'
import step3 from '../assets/shapes/fold-red.svg'

// The picture for the site intro on the Motion page
export function IntroPicture() {
  return (
    <div className="intro-steps">
      <img src={step1} alt="" />
      <img src={step2} alt="" />
      <img src={step3} alt="Three frames of the S unfolding" />
    </div>
  )
}

// Still pictures for pieces that are not made yet: one letter, turned a little more in each column.
// Each column is [background, letter colour, degrees]
function Turning({ letter, columns }) {
  return (
    <div className="turning" aria-hidden="true">
      {columns.map(([paper, ink, degrees]) => (
        <div key={degrees} className={`paper-${paper}`}>
          <span style={{ color: `var(--${ink})`, transform: `rotate(${degrees}deg)` }}>{letter}</span>
        </div>
      ))}
    </div>
  )
}

const loop = [['red', 'black', -21.8], ['white', 'red', 0], ['grey', 'black', 21.8]]
const sting = [['white', 'black', 0], ['red', 'black', 45], ['grey', 'red', 90], ['white', 'red', 135], ['red', 'white', 180]]

export function LoopPicture() {
  return <Turning letter="a" columns={loop} />
}

export function StingPicture() {
  return <Turning letter="n" columns={sting} />
}
