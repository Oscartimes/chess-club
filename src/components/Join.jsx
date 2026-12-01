import { contact } from '../content.js'

export default function Join() {
  const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    contact.subject
  )}`

  return (
    <section id="join" className="section section-surface" aria-labelledby="join-heading">
      <div className="container">
        <div className="measure">
          <p className="overline">Join</p>
          <h2 id="join-heading">Join a session</h2>
          <p className="section-body">
            There is nothing to sign up for and nothing to pay. Send us a short
            email to say you are coming, or just turn up on the night and look for
            the chess boards.
          </p>
          <a className="btn btn-primary join-btn" href={mailtoHref}>
            Email us to join
          </a>
          <p className="join-contact">
            Or email us directly at{' '}
            <a href={`mailto:${contact.email}`}>{contact.displayEmail}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
