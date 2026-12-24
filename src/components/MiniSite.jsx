import Logo from '../intro/Logo.jsx'
import NameTiles from '../motion/NameTiles.jsx'

// A small copy of the home page, used as the picture of this portfolio
export default function MiniSite() {
  return (
    <div className="mini-site">
      <div className="mini-logo"><Logo width="100%" /></div>
      <div className="mini-hero"><NameTiles ready /></div>
      <p className="mini-words">Websites, motion and art.</p>
    </div>
  )
}
