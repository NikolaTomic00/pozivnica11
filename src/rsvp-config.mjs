const demos = {
  pozivnica1: ['whisperoflove', 'epozivnica1.vercel.app', 'Sofija i Luka', '2027-06-12'],
  pozivnica2: ['velvetromance', 'epozivnica2.vercel.app', 'Nina i Filip', '2027-08-21'],
  pozivnica11: ['royalelegance', 'pozivnica11.vercel.app', 'Milica i Dušan', '2027-10-07'],
}
const flags = ['allowDecline', 'showGuestNames', 'requireGuestNames', 'showMessage', 'showMenu', 'showTransport', 'showAllergies']
const fields = ['mode', 'eventId', 'slug', 'couple', 'day', 'maxAdditionalGuests', 'menuOptions', ...flags]

export function validateConfig(c, wedding) {
  if (!c || Object.keys(c).some(k => !fields.includes(k)) || fields.some(k => !Object.hasOwn(c, k)))
    throw Error('Nepotpuna ili nepoznata RSVP podešavanja.')
  if (typeof c.slug !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug)) throw Error('Neispravan slug.')
  if (typeof c.couple !== 'string' || !c.couple.trim() || !/^\d{4}-\d\d-\d\d$/.test(c.day) ||
      !Number.isFinite(Date.parse(c.day)) || new Date(c.day).toISOString().slice(0,10) !== c.day)
    throw Error('Proverite imena i datum.')
  if (wedding && (wedding.names.join(' i ') !== c.couple || wedding.day !== c.day))
    throw Error('Imena ili datum pozivnice se razlikuju od RSVP konfiguracije.')
  const demo = Object.hasOwn(demos, c.slug) && demos[c.slug]
  if (!['draft', 'demo', 'client'].includes(c.mode) || !!demo !== (c.mode === 'demo') ||
      (demo && (c.couple !== demo[2] || c.day !== demo[3])) ||
      (!demo && Object.values(demos).some(([path]) => path === c.slug)))
    throw Error('Novi par mora imati svoj slug. Pokrenite rsvp:draft u kopiji.')
  if (c.mode === 'draft' ? c.eventId !== null : !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(c.eventId))
    throw Error('Proverite Event ID. Nacrt koristi null.')
  if (flags.some(k => typeof c[k] !== 'boolean') || !Number.isInteger(c.maxAdditionalGuests) ||
      c.maxAdditionalGuests < 0 || c.maxAdditionalGuests > 9 || (c.requireGuestNames && !c.showGuestNames))
    throw Error('Proverite opcije i broj pratilaca (0–9).')
  if (!Array.isArray(c.menuOptions) || (c.showMenu && !c.menuOptions.length) ||
      new Set(c.menuOptions).size !== c.menuOptions.length ||
      c.menuOptions.some(m => typeof m !== 'string' || !m || m.trim() !== m || m.length > 100))
    throw Error('Proverite opcije menija.')
}

export function canSend(c, wedding, location, dev) {
  try { validateConfig(c, wedding) } catch { return false }
  if (c.mode === 'draft') return false
  if (dev) return ['127.0.0.1','localhost'].includes(location.hostname)
  const demo = c.mode === 'demo' && demos[c.slug]
  if (demo && location.hostname === demo[1]) return true
  return ['www.epozivnice.online','epozivnice.online'].includes(location.hostname) &&
    location.pathname.replace(/\/+$/, '') === '/' + (demo ? demo[0] : c.slug)
}
