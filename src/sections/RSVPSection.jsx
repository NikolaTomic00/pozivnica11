import { connected, submitAttendance } from './attendance'
import { Fragment, useRef, useState } from 'react'
import { ArrowRight, Heart, Minus, Plus, X } from 'lucide-react'
import { dateParts, wedding } from '../lib/wedding'
import WeddingLogo from '../components/WeddingLogo'
import '../rsvp.css'

function Menu({ label }) {
  return (
    <label>
      {label} <small>(opciono)</small>
      <select name="menus" defaultValue="">
        <option value="">Izaberite meni</option>
        <option>Standardni</option>
        <option>Vegetarijanski</option>
        <option>Posni</option>
      </select>
    </label>
  )
}

const formEndpoint = 'https://docs.google.com/forms/d/e/1FAIpQLSdmWj9fsw7zgAPd_51eBlPMMvcSGrxClSnLJPzPWzSSJNHqAQ/formResponse'

// The original Google form stores first and last names separately and has no attendance field.
function formValues(data, attending) {
  const [firstName, ...surname] = data.get('name').trim().split(/\s+/)
  const values = new URLSearchParams({
    pageHistory: '0',
    'entry.627196986': firstName,
    'entry.867960471': surname.join(' '),
    'entry.906443455': data.getAll('guests').join('\n'),
    'entry.1244991425': [
      '[' + wedding.names.join(' i ') + '] ' + (attending ? 'Dolazim' : 'Ne dolazim'),
      data.get('message').trim(),
    ].join('\n').trim(),
  })
  if (attending) values.set('entry.486670380', data.get('count') === '0' ? 'samo ja' : data.get('count'))
  return values
}
export default function RSVPSection() {
  const dialog = useRef(null)
  const [attending, setAttending] = useState(true)
  const [count, setCount] = useState(0)
  const [status, setStatus] = useState('ready')
  const [failure, setFailure] = useState('')
  async function send(e) {
    e.preventDefault()
    if (status === 'busy') return
    const data = new FormData(e.currentTarget)
    if (!data.get('name').trim()) {
      e.currentTarget.elements.namedItem('name').focus()
      return
    }
    const values = formValues(data, attending)
    setStatus('busy')
    try {
      if (connected) await submitAttendance(data, attending, count)
      else await fetch(formEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        body: values,
        signal: AbortSignal.timeout(18000),
      })
      dialog.current?.querySelector('form')?.reset()
      setCount(0)
      setAttending(true)
      setStatus(dialog.current?.open ? 'sent' : 'ready')
    } catch (error) {
      setFailure(connected ? error.message : '')
      setStatus('error')
    }
  }
  const content =
    status === 'sent' ? (
      <div className="success" role="status">
        <WeddingLogo />
        <h3>Hvala Vam!</h3>
        <p>Vaš odgovor je poslat.</p>
      </div>
    ) : (
      <form onSubmit={send}>
        <div className="attendance" role="group" aria-labelledby="attendance-label">
          <span id="attendance-label">Dolazim</span>
          {[true, false].map((value) => (
            <button
              key={String(value)}
              type="button"
              aria-pressed={attending === value}
              onClick={() => setAttending(value)}
            >
              {value ? 'Da' : 'Ne'}
            </button>
          ))}
        </div>
        <label>
          Ime i prezime
          <input
            name="name"
            autoComplete="name"
            placeholder="Vaše ime i prezime"
            required
            pattern=".*\S.*"
            maxLength={100}
          />
        </label>
        {attending && <Menu label="Vaš meni" />}
        {attending && (
          <div className="guests">
            <span id="guest-label">Broj dodatnih gostiju</span>
            <div role="group" aria-labelledby="guest-label">
              <button
                type="button"
                aria-label="Smanji broj gostiju"
                disabled={!count}
                onClick={() => setCount(count - 1)}
              >
                <Minus />
              </button>
              <output aria-live="polite">{count}</output>
              <input type="hidden" name="count" value={count} />
              <button
                type="button"
                aria-label="Povećaj broj gostiju"
                disabled={count === 9}
                onClick={() => setCount(count + 1)}
              >
                <Plus />
              </button>
            </div>
          </div>
        )}
        {attending && Array.from({ length: count }, (_, index) => (
          <Fragment key={index}>
            <label>
              Dodatni gost {index + 1} <small>(opciono)</small>
              <input name="guests" placeholder="Ime i prezime" autoComplete="off" maxLength={100} />
            </label>
            <Menu label={`Meni za gosta ${index + 1}`} />
          </Fragment>
        ))}
        <label>
          Poruka za mladence <small>(opciono)</small>
          <textarea name="message" rows="3" placeholder={attending ? 'Napišite nam poruku…' : 'Žao mi je što ne mogu da dođem…'} maxLength={2000} />
        </label>
        {status === 'error' && (
          <p role="alert">{failure || 'Slanje nije uspelo. Proverite internet vezu i pokušajte ponovo.'}</p>
        )}
        <button className="action" aria-busy={status === 'busy'} disabled={status === 'busy'}>
          {status === 'busy' ? 'Šalje se…' : 'Pošalji odgovor'}
          {status === 'busy' ? <span className="rsvp-spinner" aria-hidden="true"><Heart fill="currentColor" /></span> : <ArrowRight />}
        </button>
      </form>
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
