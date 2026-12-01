import { club, contact } from '../content.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-line">
          {club.name} ·{' '}
          <a href={`mailto:${contact.email}`}>{contact.displayEmail}</a>
        </p>
      </div>
    </footer>
  )
}
