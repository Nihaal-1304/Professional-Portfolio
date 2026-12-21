import { Section, Reveal } from './Section'
import Icon from './Icon'
import { skills } from '../data'

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      title="Technical skills"
      lead="The tools I use to design, build and deploy full-stack applications."
    >
      <div className="skills-grid">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 80}>
            <article className="skill-card">
              <div className="skill-title">
                <span className="skill-icon">
                  <Icon name={s.icon} size={18} />
                </span>
                <h3>{s.group}</h3>
              </div>
              <ul className="chips">
                {s.items.map((it) => (
                  <li key={it} className="chip">
                    {it}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
