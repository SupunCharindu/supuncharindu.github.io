import { useCallback, useEffect, useRef, useState } from 'react'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { playIntro } from './intro/intro.js'
import IntroLoader from './intro/IntroLoader.jsx'
import About from './pages/About.jsx'
import Art from './pages/Art.jsx'
import CaseStudy from './pages/CaseStudy.jsx'
import Home from './pages/Home.jsx'
import Motion from './pages/Motion.jsx'
import NotFound from './pages/NotFound.jsx'
import Web from './pages/Web.jsx'
import './App.css'

const pages = {
  home: Home,
  web: Web,
  motion: Motion,
  art: Art,
  'case-study': CaseStudy,
  about: About,
  'not-found': NotFound,
}

// Each html file says which page it is with data-page="..."
// A link such as /#work goes straight to its section, without the intro
const target = location.hash.slice(1)

export default function App({ page }) {
  const Page = pages[page]
  const logo = useRef(null)
  const [ready, setReady] = useState(page !== 'home' || target !== '')
  const reveal = useCallback(() => setReady(true), [])

  useEffect(() => {
    if (target) document.getElementById(target)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  const playAgain = () => {
    scrollTo({ top: 0, behavior: 'instant' })
    setReady(false)
    playIntro({ logo: logo.current, onReveal: reveal })
  }

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header logoRef={logo} page={page} />
      {/* after Header, so the logo is there for the intro to fly to */}
      {page === 'home' && !target && <IntroLoader logoRef={logo} onReveal={reveal} />}
      <main id="main">
        <Page ready={ready} playAgain={playAgain} />
      </main>
      <Footer />
    </>
  )
}
