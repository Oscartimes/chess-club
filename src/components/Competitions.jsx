import { competitions } from '../content.js'

export default function Competitions() {
  return (
    <section
      id="competitions"
      className="section"
      aria-labelledby="competitions-heading"
    >
      <div className="container">
        <p className="overline">Competitions</p>
        <h2 id="competitions-heading">Competitions outside of school</h2>
        <div className="measure">
          <p className="section-body">
            Playing against other players is the quickest way to improve. The club
            regularly takes part in these events, and you can join whichever ones
            you like.
          </p>
        </div>
        <ul className="card-grid">
          {competitions.map((item) => (
            <li key={item.name} className="card">
              <div className="card-head">
                <h3>{item.name}</h3>
                {item.tag ? <span className="chip">{item.tag}</span> : null}
              </div>
              <p className="card-meta">{item.when}</p>
              <p>{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
