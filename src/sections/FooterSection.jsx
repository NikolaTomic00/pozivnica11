import { Bouquet } from '../components/Florals'
import WeddingLogo from '../components/WeddingLogo'
import { dateParts, wedding } from '../lib/wedding'

export default function FooterSection() {
  return (
    <footer className="farewell">
      <Bouquet className="foot-west" />
      <Bouquet className="foot-east" />
      <div className="signature">
        <div className="flourish" aria-hidden="true">
          <svg width="68" height="32" viewBox="0 0 68 32" fill="none" stroke="currentColor">
            <path d="M34 22C18 22 9 2 4 11C-2 22 31 19 34 6C37 19 70 22 64 11C59 2 50 22 34 22Z"/>
            <path d="M34 18l3 6-3 6-3-6Z" fill="currentColor"/>
          </svg>
        </div>
        <p>Radujemo se vašem dolasku.</p>
        <WeddingLogo />
        <time className="caps" dateTime={wedding.day}>{dateParts(wedding.day).join(' · ')}</time>
      </div>
      <a href="https://epozivnice.online" target="_blank" rel="noreferrer">
        © 2027 epozivnice.online
      </a>
    </footer>
  )
}
