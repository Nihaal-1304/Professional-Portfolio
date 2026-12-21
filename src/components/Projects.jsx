import { Section, Reveal } from './Section'
import Icon from './Icon'
import { projects } from '../data'

function ProjectCard({ p, index }) {
  const links = p.links.filter((l) => l.url)
  return (
    <article className={`project ${p.featured ? 'featured' : ''} ${p.wide ? 'wide' : ''}`}>
      <div className="project-top">
        <span className="project-no">{String(index + 1).padStart(2, '0')}</span>
        <span className="project-kind">{p.kind}</span>
      </div>
      <h3 className="project-title">{p.title}</h3>
      <p className="project-sub">{p.subtitle}</p>
      <p className="project-summary">{p.summary}</p>
      <ul className="project-points">
        {p.points.map((pt, i) => (
          <li key={i}>
            <Icon name="check" size={15} />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
      <ul className="chips chips-sm">
        {p.stack.map((t) => (
          <li key={t} className="chip chip-mono">
            {t}
          </li>
        ))}
      </ul>
      {links.length > 0 && (
        <div className="project-links">
          {links.map((l) => (
            <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="link-arrow">
              {l.icon && <Icon name={l.icon} size={16} />}
              {l.label} <Icon name="up" size={15} />
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      title="Selected projects"
      lead="Four projects spanning web, banking logic and embedded hardware."
    >
      <div className="projects-grid">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 100} className={p.featured || p.wide ? 'span-2' : ''}>
            <ProjectCard p={p} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
