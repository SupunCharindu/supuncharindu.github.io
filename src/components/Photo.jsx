import { site } from '../content/site.js'
import letter from '../assets/shapes/a-black.svg'

// Shows your photo, or a letter from the logo until there is one
export default function Photo() {
  return (
    <div className="photo">
      {site.photo ? (
        <img src={site.photo} alt="Supun Fernando" className="photo-image" />
      ) : (
        <img src={letter} alt="" className="photo-letter" />
      )}
    </div>
  )
}
