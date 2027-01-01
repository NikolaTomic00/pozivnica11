import RsvpForm from '../RsvpForm'
import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import { dateParts, wedding } from '../lib/wedding'
import WeddingLogo from '../components/WeddingLogo'
import '../rsvp.css'

export default function RSVPSection() {
  const dialog = useRef(null)
  const [status, setStatus] = useState('ready')
  const content =
    status === 'sent' ? (
      <div className="success" role="status">
        <WeddingLogo />
        <h3>Hvala Vam!</h3>
        <p>Vaš odgovor je poslat.</p>
      </div>
    ) : (
      <RsvpForm wedding={wedding} onSent={() => { if (dialog.current?.open) setStatus('sent') }} />
    )
  return (
    <section id="potvrda" className="rsvp block">
      <div className="reply-intro">
        <h2>Potvrda dolaska</h2>
        <p className="reply-instruction">Molimo Vas da nam javite da li dolazite.</p>
        <button
          className="confirm-attendance"
          aria-haspopup="dialog"
          onClick={() => dialog.current.showModal()}
        >
          <svg
            className="border-trace"
            viewBox="0 0 220 58"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="rsvp-gradient"
                x1="0"
                x2="220"
                y1="0"
                y2="58"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="var(--accent)" />
                <stop offset=".5" stopColor="var(--ink)" />
                <stop offset="1" stopColor="var(--swatch-paper)" />
              </linearGradient>
            </defs>
            <path
              d="M29 1 A28 28 0 0 0 1 29 A28 28 0 0 0 29 57 L191 57 A28 28 0 0 0 219 29 A28 28 0 0 0 191 1Z"
              fill="none"
              stroke="url(#rsvp-gradient)"
              strokeDasharray="370 560"
              strokeDashoffset="370"
              strokeLinecap="round"
              strokeWidth="2"
            />
          </svg>
          <svg width="24" height="22" viewBox="0 0 24 22" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
            <rect x="1" y="3" width="22" height="16" rx="2" />
            <path d="M2 4L12 12L22 4M2 18L9 11M22 18L15 11" />
            <path fill="currentColor" d="M12 14C3 8 10 6 12 9C14 6 21 8 12 14Z" />
          </svg>
          Potvrdi dolazak
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="reply-title"
        className="reply-card"
        onClose={() => {
          if (status === 'sent') setStatus('ready')
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="reply-sheet">
          <button
            type="button"
            className="dismiss"
            aria-label="Zatvori"
            onClick={() => dialog.current.close()}
          >
            <X size={19} />
          </button>
          <div className="caps">
            {wedding.names.join(' & ')} · {dateParts(wedding.day).join('.')}
          </div>
          <h3 id="reply-title" hidden={status === 'sent'}>Potvrda dolaska</h3>
          {content}
        </div>
      </dialog>
    </section>
  )
}
