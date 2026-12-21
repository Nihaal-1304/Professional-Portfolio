import { useReveal } from '../hooks'

export function Reveal({ as: Tag = 'div', children, className = '', delay = 0 }) {
  const ref = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

export function Section({ id, index, title, lead, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <Reveal>
          <header className="section-head">
            <span className="section-no">{index}</span>
            <h2>{title}</h2>
            {lead && <p className="section-lead">{lead}</p>}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
