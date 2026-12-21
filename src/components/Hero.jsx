import Icon from './Icon'
import { profile, stats } from '../data'

function CodeCard() {
  return (
    <div className="code-card" aria-hidden="true">
      <div className="code-bar">
        <span className="dot d1" />
        <span className="dot d2" />
        <span className="dot d3" />
        <span className="code-file">Developer.java</span>
      </div>
      <pre className="code">
        <span className="c-kw">public record</span> <span className="c-ty">Developer</span>
        {'(\n'}
        {'    '}
        <span className="c-ty">String</span> name,{'\n'}
        {'    '}
        <span className="c-ty">String</span> role,{'\n'}
        {'    '}
        <span className="c-ty">List</span>&lt;<span className="c-ty">String</span>&gt; stack,{'\n'}
        {'    '}
        <span className="c-ty">boolean</span> openToWork{'\n'}
        {') {}\n\n'}
        <span className="c-ty">Developer</span> me = <span className="c-kw">new</span>{' '}
        <span className="c-ty">Developer</span>
        {'(\n'}
        {'    '}
        <span className="c-st">"Mohammed Nihaal S M"</span>,{'\n'}
        {'    '}
        <span className="c-st">"Java Full Stack Developer"</span>,{'\n'}
        {'    '}
        <span className="c-ty">List</span>.of(<span className="c-st">"Java"</span>,{' '}
        <span className="c-st">"Spring Boot"</span>,{'\n'}
        {'        '}
        <span className="c-st">"React"</span>, <span className="c-st">"MySQL"</span>),{'\n'}
        {'    '}
        <span className="c-kw">true</span>
        {'\n);'}
        <span className="caret" />
      </pre>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="status">
            <span className="pulse" /> Available for junior roles · {profile.relocate}
          </span>
          <h1>
            Java full-stack developer who ships <em>secure, reliable</em> web apps.
          </h1>
          <p className="hero-intro">
            Hi, I’m <strong>{profile.name}</strong>. {profile.intro}
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View projects <Icon name="right" size={16} />
            </a>
            <a className="btn btn-ghost" href="/Mohammed-Nihaal-FullStack-Developer (1)" download="Mohammed-Nihaal-Resume.pdf">
             ⭳ Download my resume
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in touch
            </a>
            {profile.resume && (
              <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
                <Icon name="file" size={16} /> Resume
              </a>
            )}
          </div>
          <ul className="hero-meta">
            <li>
              <Icon name="pin" size={15} /> {profile.location}
            </li>
            {profile.github && (
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Icon name="github" size={15} /> GitHub
                </a>
              </li>
            )}
            {profile.linkedin && (
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Icon name="linkedin" size={15} /> LinkedIn
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="hero-visual">
          <CodeCard />
          <div className="stat-row">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
