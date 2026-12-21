import { useState } from 'react'
import { Section, Reveal } from './Section'
import Icon from './Icon'
import { profile } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch (e) {
      /* clipboard blocked — the address is visible, user can select it */
    }
  }

  return (
    <Section id="contact" index="05" title="Let’s work together">
      <Reveal>
        <div className="contact-card">
          <div className="contact-copy">
            <h3>I’m looking for a junior developer role.</h3>
            <p>
              If you have an opening for a Java or full-stack developer, I’d love to hear about it.
              I’m based in {profile.location.split(',')[0]} and happy to relocate anywhere in India.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Icon name="mail" size={16} /> Email me
              </a>
              <button className="btn btn-ghost" onClick={copyEmail}>
                <Icon name={copied ? 'check' : 'copy'} size={16} />
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
          </div>
          <ul className="contact-list">
            <li>
              <span className="ci">
                <Icon name="mail" size={18} />
              </span>
              <div>
                <small>Email</small>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </li>
            <li>
              <span className="ci">
                <Icon name="phone" size={18} />
              </span>
              <div>
                <small>Phone</small>
                <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
              </div>
            </li>
            <li>
              <span className="ci">
                <Icon name="pin" size={18} />
              </span>
              <div>
                <small>Location</small>
                <span>{profile.location}</span>
              </div>
            </li>
            {profile.github && (
              <li>
                <span className="ci">
                  <Icon name="github" size={18} />
                </span>
                <div>
                  <small>GitHub</small>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    {profile.github.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </li>
            )}
            {profile.linkedin && (
              <li>
                <span className="ci">
                  <Icon name="linkedin" size={18} />
                </span>
                <div>
                  <small>LinkedIn</small>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    {profile.linkedin.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </li>
            )}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
