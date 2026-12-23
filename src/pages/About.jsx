import Photo from '../components/Photo.jsx'

const services = [
  ['Websites', 'Planned, designed and built from the first sketch to the live link.'],
  ['Motion', 'Logo animations, motion graphics and short videos.'],
  ['Art', 'Drawing, on paper and on screen.'],
]

export default function About() {
  return (
    <>
      <section className="about-top">
        <div>
          <h1 className="display">I'm<br />Supun.</h1>
          <p className="lead">I grew up in Sri Lanka and came to Poland in 2018. I live in Bydgoszcz and taught myself web development.</p>
          <p>I like work that makes people look twice: a letter that unfolds, a page that moves the way you did not expect.</p>
        </div>
        <Photo />
      </section>

      <section className="fold fold-black services">
        <h2>What I do</h2>
        <ul>
          {services.map(([name, text]) => (
            <li key={name}>
              <span className="heading">{name}</span>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="tools">
        <div>
          <h2 className="subtitle">Tools</h2>
          <p>HTML, CSS, JavaScript, React, SVG animation</p>
        </div>
        <div>
          <h2 className="subtitle">Languages</h2>
          <p>Sinhala, English, some Polish</p>
        </div>
      </section>
    </>
  )
}
