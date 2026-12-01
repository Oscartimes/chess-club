import { club } from '../content.js'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="measure">
          <p className="overline">About</p>
          <h2 id="about-heading">About the club</h2>
          {club.description.map((paragraph) => (
            <p key={paragraph} className="section-body">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
