import { dateParts, wedding } from '../lib/wedding'
import './invitation-details.css'

function Rings() {
  return (
    <svg
      className="rings"
      viewBox="0 0 86 66"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g transform="rotate(-24 33 38)">
        <circle cx="33" cy="38" r="19" />
        <path d="M17 39a16 16 0 0 1 15-17M21 49q4 4 9 4M33 19l-9-9 5-5h8l5 5Z M24 10h18M33 19l-4-9 4-5 4 5-4 9" />
      </g>
      <path d="M49 22a19 19 0 1 1-9 5M58 25a16 16 0 0 1 12 17M69 46l-2 3M53 10V3m7 11 5-6m-1 12 7-2M9 17l-4-4m7-1-1-6" />
    </svg>
  )
}

export default function InvitationDetailsSection() {
  return (
    <section className="invitation-details" aria-label="Poziv na venčanje">
      <div className="invitation-paper">
        <Rings />
        <p className="invitation-note">
          Pozivamo Vas da svojim prisustvom učinite naš dan posebnim.
        </p>
        <time className="invitation-day" dateTime={wedding.day}>
          {dateParts(wedding.day).join(' · ')}
        </time>
        <p className="invitation-venue">Hotel Moskva, Beograd</p>
        <p className="invitation-deadline">
          Molimo Vas da potvrdite dolazak najkasnije do{' '}
          <time dateTime={wedding.deadline}>{dateParts(wedding.deadline).join('.')}.</time>
        </p>
      </div>
    </section>
  )
}
