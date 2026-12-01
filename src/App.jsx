import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Training from './components/Training.jsx'
import Schedule from './components/Schedule.jsx'
import Competitions from './components/Competitions.jsx'
import Join from './components/Join.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Training />
        <Schedule />
        <Competitions />
        <Join />
      </main>
      <Footer />
    </>
  )
}
