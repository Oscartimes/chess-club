import { club } from '../content.js'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <div className="measure">
          <h1 id="hero-heading">{club.name}</h1>
          <p className="hero-tagline">{club.tagline}</p>
          <a className="btn btn-primary" href="#join">
            Join a session
          </a>
        </div>
      </div>
    </section>
  )
}
