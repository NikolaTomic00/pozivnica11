import { validateConfig } from './rsvp-config.mjs'

export function makePayload(config, data, attending, count) {
  validateConfig(config)
  const { eventId, slug } = config
  if (config.mode === 'draft') throw Error('Pozivnica još nije povezana.')
  const name = String(data.get('name') || '').trim()
  if (!name || name.length > 100) throw Error('Unesite ime i prezime.')
  if (!attending && !config.allowDecline) throw Error('Proverite dolazak.')
  if (!Number.isInteger(count) || count < 0 || count > config.maxAdditionalGuests)
    throw Error('Proverite broj dodatnih gostiju.')
  const names = data.getAll('guests')
  const guests = Array.from({ length: attending ? count : 0 }, (_, i) =>
    config.showGuestNames ? (names[i] || '').trim() : '')
  if (guests.some(n => n.length > 100 || (!n && config.requireGuestNames)))
    throw Error('Unesite ime za svakog pratioca.')
  const message = config.showMessage ? (data.get('message') || '').trim() : ''
  const payload = { eventId, slug, name, attending, guests, message }
  if (!attending) return payload
  if (config.showMenu) {
    const menus = data.getAll('menus')
    if (menus.length !== count + 1 || menus.some(m => m && !config.menuOptions.includes(m)))
      throw Error('Proverite izbor menija.')
    payload.menus = menus
  }
  if (config.showAllergies) payload.allergies = (data.get('allergies') || '').trim()
  if (config.showTransport && data.get('transport')) payload.transport = data.get('transport') === 'yes'
  return payload
}

// Retain the request ID only for retries of this exact answer.
export function createSender(endpoint) {
  let pending
  return async payload => {
    const key = JSON.stringify(payload)
    if (pending?.key !== key) pending = { key, requestId: crypto.randomUUID() }
    let response
    try {
      response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, requestId: pending.requestId }),
        signal: AbortSignal.timeout(18000),
      })
    } catch { throw Error('Proverite vezu i pokušajte ponovo.') }
    const result = await response.json().catch(() => null)
    if (!response.ok || result?.ok !== true)
      throw Error(result?.error || 'Odgovor nije potvrđen. Pokušajte ponovo.')
    pending = null
  }
}
