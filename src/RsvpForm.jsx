import { Fragment, useState } from 'react'
import { ArrowRight, Heart, Minus, Plus } from 'lucide-react'
import config from '../rsvp.config.json'
import { canSend } from './rsvp-config.mjs'
import { createSender, makePayload } from './attendance'

const dev = import.meta.env.DEV
const send = createSender(dev ? 'http://127.0.0.1:3000/api/rsvp' : 'https://www.epozivnice.online/api/rsvp')

function Menu({ label, busy }) {
  if (!config.showMenu) return null
  return (
    <label>
      {label} <small>(opciono)</small>
      <select disabled={busy} name="menus" defaultValue="">
        <option value="">Izaberite meni</option>
        {config.menuOptions.map(item => <option key={item}>{item}</option>)}
      </select>
    </label>
  )
}

export default function RsvpForm({ wedding, onSent }) {
  const [attending, setAttending] = useState(true)
  const [count, setCount] = useState(0)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState('')
  const connected = canSend(config, wedding, window.location, dev)
  async function submit(event) {
    event.preventDefault()
    if (busy || !connected) return
    const form = event.currentTarget
    const data = new FormData(form)
    setFailure('')
    setBusy(true)
    try {
      await send(makePayload(config, data, attending, count))
      form.reset()
      setCount(0)
      setAttending(true)
      onSent()
    } catch (error) {
      setFailure(error.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit} aria-busy={busy}>
      {config.allowDecline && (
        <div className="attendance" role="group" aria-labelledby="attendance-label">
          <span id="attendance-label">Dolazim</span>
          {[true, false].map(value => (
            <button key={String(value)} type="button" disabled={busy}
              aria-pressed={attending === value} onClick={() => setAttending(value)}>
              {value ? 'Da' : 'Ne'}
            </button>
          ))}
        </div>
      )}
      <label>
        Ime i prezime
        <input name="name" autoComplete="name" placeholder="Vaše ime i prezime"
          required pattern=".*\S.*" maxLength={100} disabled={busy} />
      </label>
      {attending && <Menu busy={busy} label="Vaš meni" />}
      {attending && config.maxAdditionalGuests > 0 && (
        <div className="guests">
          <span id="guest-label">Broj dodatnih gostiju</span>
          <div role="group" aria-labelledby="guest-label">
            <button type="button" aria-label="Smanji broj gostiju" disabled={busy || !count}
              onClick={() => setCount(count - 1)}><Minus /></button>
            <output aria-live="polite">{count}</output>
            <button type="button" aria-label="Povećaj broj gostiju" disabled={busy || count >= config.maxAdditionalGuests}
              onClick={() => setCount(count + 1)}><Plus /></button>
          </div>
        </div>
      )}
      {attending && Array.from({ length: count }, (_, index) => (
        <Fragment key={index}>
          {config.showGuestNames && (
            <label>
              Dodatni gost {index + 1} {!config.requireGuestNames && <small>(opciono)</small>}
              <input name="guests" placeholder="Ime i prezime" autoComplete="off" maxLength={100}
                required={config.requireGuestNames} pattern={config.requireGuestNames ? '.*\\S.*' : undefined} disabled={busy} />
            </label>
          )}
          <Menu busy={busy} label={`Meni za gosta ${index + 1}`} />
        </Fragment>
      ))}
      {attending && config.showAllergies && (
        <label>
          Alergije na hranu <small>(opciono)</small>
          <textarea name="allergies" placeholder="Navedite za koga i na koju hranu" rows="2" maxLength={500} disabled={busy} />
        </label>
      )}
      {attending && config.showTransport && (
        <label>
          Da li vam je potreban prevoz? <small>(opciono)</small>
          <select name="transport" defaultValue="" disabled={busy}>
            <option value="">Izaberite odgovor</option>
            <option value="yes">Da</option>
            <option value="no">Ne</option>
          </select>
        </label>
      )}
      {config.showMessage && (
        <label>
          Poruka za mladence <small>(opciono)</small>
          <textarea name="message" rows="3" disabled={busy} maxLength={2000}
            placeholder={attending ? 'Napišite nam poruku…' : 'Žao mi je što ne mogu da dođem…'} />
        </label>
      )}
      {!connected && <p role="status">Pregled pozivnice. Slanje odgovora nije aktivno na ovoj adresi.</p>}
      {failure && <p role="alert">{failure}</p>}
      <button className="action" aria-busy={busy} disabled={busy || !connected}>
        {busy ? 'Šalje se…' : 'Pošalji odgovor'}
        {busy ? <span className="rsvp-spinner" aria-hidden="true"><Heart fill="currentColor" /></span> : <ArrowRight />}
      </button>
    </form>
  )
}
