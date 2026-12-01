import { training } from '../content.js'

export default function Training() {
  return (
    <section id="training" className="section" aria-labelledby="training-heading">
      <div className="container">
        <p className="overline">Training</p>
        <h2 id="training-heading">What a session looks like</h2>
        <div className="measure">
          <p className="section-body">
            Every session combines a little teaching with a lot of playing. Come
            along to any part of it that suits you.
          </p>
        </div>
        <ul className="card-grid">
          {training.map((item) => (
            <li key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
