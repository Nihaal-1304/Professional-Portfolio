import { Section, Reveal } from './Section'
import Icon from './Icon'
import { profile } from '../data'

const focus = [
  { icon: 'shield', title: 'Secure by design', text: 'JWT authentication and role-based access control on every API.' },
  { icon: 'database', title: 'Data you can trust', text: 'Transaction-safe schemas, serializable isolation and validated input.' },
  { icon: 'layers', title: 'End-to-end delivery', text: 'React front end, Spring Boot or ASP.NET back end, deployed to the cloud.' },
]

export default function About() {
  return (
    <Section id="about" index="01" title="About me">
      <div className="about-grid">
        <Reveal className="about-text">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>
        <div className="focus-list">
          {focus.map((f, i) => (
            <Reveal key={f.title} delay={i * 90}>
              <div className="focus">
                <span className="focus-icon">
                  <Icon name={f.icon} size={20} />
                </span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
