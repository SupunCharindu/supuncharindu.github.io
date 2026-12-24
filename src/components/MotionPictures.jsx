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
