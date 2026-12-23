import Gallery from '../components/Gallery.jsx'
import Photo from '../components/Photo.jsx'
import step1 from '../assets/shapes/fold-step1.svg'
import step2 from '../assets/shapes/fold-step2.svg'
import step3 from '../assets/shapes/fold-red.svg'
import Logo from '../intro/Logo.jsx'
import LetterDrawing from '../motion/LetterDrawing.jsx'
import NameTiles from '../motion/NameTiles.jsx'

export default function Home({ ready, playAgain }) {
  return (
    <>
      <section className={ready ? 'hero is-ready' : 'hero'}>
        <NameTiles ready={ready} />
        <div className="hero-words">
          <h1 className="display">
            <span>Websites, motion</span> <span>and art.</span>
          </h1>
          <p>I'm Supun. I design and build things that move.</p>
        </div>
      </section>

      <section id="work" className="work">
        <h2 className="heading">Work</h2>

        <article className="feature">
          <a href="/case-study/" className="feature-picture" tabIndex="-1" aria-hidden="true">
            <div className="mini-site">
              <div className="mini-logo"><Logo width="100%" /></div>
              <div className="mini-hero"><NameTiles ready /></div>
              <p className="mini-words">Websites, motion and art.</p>
            </div>
          </a>
          <div className="feature-words">
            <h3 className="title">This portfolio</h3>
            <p>Planned with Scrum, designed around one letterform and built in React. The whole story, from requirements to launch.</p>
            <a href="/case-study/" className="button">Read the case study</a>
          </div>
        </article>

        <div className="pair">
          <article>
            <div className="tile tile-black"><LetterDrawing /></div>
            <h3 className="subtitle">Logo and lettering</h3>
            <p>Every letter drawn from scratch, with curls borrowed from Sinhala script.</p>
          </article>
          <article>
            <div className="tile tile-steps">
              <img src={step1} alt="" />
              <img src={step2} alt="" />
              <img src={step3} alt="Three frames of the S unfolding" />
            </div>
            <h3 className="subtitle">Site intro</h3>
            <p>Five seconds of animation in 11 KB of code. No video file.</p>
            <button type="button" className="text-button" onClick={playAgain}>Play it again</button>
          </article>
        </div>
      </section>

      <Gallery />

      <section className="about-short">
        <div>
          <h2 className="statement">Self-taught web developer from Sri Lanka, living in Bydgoszcz, Poland.</h2>
          <p>I make websites, motion graphics and drawings. This is the one place where all of it lives.</p>
          <a href="/about/" className="text-button">More about me</a>
        </div>
        <Photo />
      </section>
    </>
  )
}
