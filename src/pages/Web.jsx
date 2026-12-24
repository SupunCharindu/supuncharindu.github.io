import PageTop from '../components/PageTop.jsx'
import { projects } from '../content/projects.jsx'

function Project({ project, large }) {
  const { name, text, paper, Picture, image, alt, soon, links = [], facts = [] } = project
  const picture = Picture ? <Picture /> : <img src={image} alt={alt} />
  const pictureClass = `project-picture on-${paper}`

  return (
    <article className={large ? 'project project-large' : 'project'}>
      {/* the large picture repeats the first link, so the keyboard and screen readers skip it */}
      {large && links.length > 0 ? (
        <a href={links[0][1]} className={pictureClass} tabIndex="-1" aria-hidden="true">{picture}</a>
      ) : (
        <div className={pictureClass}>
          {picture}
          {soon && <span className="soon">{soon}</span>}
        </div>
      )}
      <div className="project-words">
        <h2 className={large ? 'heading' : 'title'}>{name}</h2>
        <p>{text}</p>
        {links.length > 0 && (
          <p className="project-links">
            {links.map(([label, href], i) => (
              <a key={href} href={href} className={large && i === 0 ? 'button' : 'text-button'}>{label}</a>
            ))}
          </p>
        )}
      </div>
      {facts.length > 0 && (
        <dl className="project-facts">
          {facts.map(([fact, value]) => (
            <div key={fact}>
              <dt>{fact}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  )
}

export default function Web() {
  const [first, ...others] = projects

  return (
    <>
      <PageTop
        title="Web"
        text="Sites and apps I design and build, from the first sketch to the live link."
        tone="red"
      />
      <section className="page-body" aria-label="Projects">
        <Project project={first} large />
        <div className="projects">
          {others.map((project) => <Project key={project.name} project={project} />)}
          <a href="#contact" className="your-site">
            <span className="your-site-mark" aria-hidden="true">?</span>
            <span className="your-site-words">Your site could be here.</span>
          </a>
        </div>
      </section>
    </>
  )
}
