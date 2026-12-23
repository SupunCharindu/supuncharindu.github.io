import aBlack from '../assets/shapes/a-black.svg'
import foldRed from '../assets/shapes/fold-red.svg'
import { site } from '../content/site.js'
import { logoSVG } from '../intro/intro.js'
import LetterDrawing from '../motion/LetterDrawing.jsx'

const lightLogo = { __html: logoSVG('#FFFFFF') }

const facts = [
  ['Role', 'Design, lettering, build'],
  ['Tools', 'React, Vite, SVG, Claude'],
  ['Method', 'Scrum, one-week sprints'],
  ['Status', 'Live, still growing'],
]

const requirements = [
  'A visitor understands what I do within five seconds.',
  'One finished piece of work is always one click away.',
  'The first page shows in under 2.5 seconds on a phone.',
  'Everything works from a keyboard, and motion can be turned off.',
]

function Part({ title, children }) {
  return (
    <section className="part">
      <h2 className="part-title">{title}</h2>
      <div className="part-body">{children}</div>
    </section>
  )
}

export default function CaseStudy() {
  return (
    <>
      <section className="case-top">
        <h1 className="display">This portfolio</h1>
        <p className="lead">How one folded letter grew into a logo, an opening animation and a whole website.</p>
        <dl className="facts">
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="case-logo">
        <div role="img" aria-label="The Supun Fernando logo in white, with a red S" dangerouslySetInnerHTML={lightLogo} />
      </div>

      <Part title="The problem">
        <p>I make websites, motion and art, and no single place showed all three. I wanted one that people would remember.</p>
      </Part>

      <Part title="Requirements">
        <ul className="lines">
          {requirements.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </Part>

      <Part title="Design">
        <p>It began with the mark: a ribbon folded into an S. The letters were then drawn to match it. The curls inside p, a and d come from Sinhala script, and every stem is cut at the fold's own angle, 21.8 degrees.</p>
        <div className="design-row">
          <div className="paper-grey"><img src={foldRed} alt="The folded S mark" /></div>
          <div className="tile-black"><LetterDrawing /></div>
          <div className="paper-red"><img src={aBlack} alt="The finished letter a" /></div>
        </div>
      </Part>

      <Part title="Motion">
        <p>Everything moves the way the logo is made. Ribbons fold, the p curls and uncurls, and pages change along the same 21.8 degree cut. Visitors who ask their device for less motion get a still site.</p>
      </Part>

      <Part title="Build">
        <p>The first intro was a video. The final one draws the logo with code, so it stays sharp on every screen and can fly into the header.</p>
        <div className="bar">
          <p><span>First version, video</span><span>2 MB</span></p>
          <div className="bar-video" />
        </div>
        <div className="bar">
          <p><span>Final version, code</span><span>11 KB</span></p>
          <div className="bar-code" />
        </div>
      </Part>

      <Part title="Result">
        <p>
          The site is live at <a href={site.live}>supuncharindu.github.io</a>, and the <a href={site.code}>code is on GitHub</a>.
        </p>
      </Part>
    </>
  )
}
