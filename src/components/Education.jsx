import { Section, Reveal } from './Section'
import Icon from './Icon'
import { education, activities } from '../data'

export default function Education() {
  return (
    <Section id="education" index="04" title="Education & activities">
      <div className="edu-grid">
        <div>
          <h3 className="sub-head">
            <Icon name="grad" size={18} /> Education
          </h3>
          <ol className="timeline">
            {education.map((e, i) => (
              <Reveal as="li" key={e.title} delay={i * 90} className="tl-item">
                <span className="tl-dot" />
                <div className="tl-period">{e.period}</div>
                <h4>{e.title}</h4>
                <p>{e.place}</p>
                <span className="score">{e.score}</span>
              </Reveal>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="sub-head">
            <Icon name="award" size={18} /> Certifications & activities
          </h3>
          <ul className="acts">
            {activities.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 70} className="act">
                <span className="act-dot" />
                <div>
                  <b>{a.title}</b>
                  <span>{a.detail}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
