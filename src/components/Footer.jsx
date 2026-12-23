import { site } from '../content/site.js'
import { logoSVG } from '../intro/intro.js'

const blackLogo = { __html: logoSVG('#0F0F11', '#0F0F11') }

export default function Footer() {
  return (
    <footer id="contact" className="fold fold-red footer">
      <h2 className="display">Say hello.</h2>
      <a href={`mailto:${site.email}`} className="footer-email">
        {site.email}
      </a>
      <div className="footer-end">
        <div className="footer-logo" role="img" aria-label="Supun Fernando" dangerouslySetInnerHTML={blackLogo} />
        <div className="footer-links">
          <a href={site.github}>GitHub</a>
          <a href="/">Home</a>
        </div>
      </div>
    </footer>
  )
}
