import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import { profile } from './data'
import { useTheme } from './hooks'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  return (
    <>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="footer-note">Designed &amp; built with React</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
