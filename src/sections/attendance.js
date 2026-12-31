const local = import.meta.env.DEV
export const connected = true
let pending
export async function submitAttendance(data, attending, count) {
  const guests = attending && count ? String(data.get('guests') || '').split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : []
  if (attending && guests.length !== count) throw new Error('Unesite po jedno ime za svakog dodatnog gosta, odvojeno zarezom ili novim redom.')
  const payload = { eventId: import.meta.env.VITE_EVENT_ID || '3a902256-192d-4d26-ae62-338ca462d0a8', slug: import.meta.env.VITE_EVENT_SLUG || 'pozivnica11', name: data.get('name').trim(), attending, guests, message: data.get('message').trim() }
  const key = JSON.stringify(payload)
  if (pending?.key !== key) pending = { key, requestId: crypto.randomUUID() }
  const endpoint = local ? 'http://127.0.0.1:3000/api/rsvp' : import.meta.env.VITE_RSVP_API || 'https://www.epozivnice.online/api/rsvp'
  if (!endpoint) throw new Error('Nedostaje adresa za potvrde.')
  let response
  try {
    response = await fetch(endpoint, {method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({...payload, requestId: pending.requestId}), signal: AbortSignal.timeout(18000)})
  } catch { throw new Error('Proverite vezu i pokušajte ponovo.') }
  const result = await response.json().catch(() => null)
  if (!response.ok || !result?.ok) throw new Error(result?.error || 'Odgovor nije potvrđen. Pokušajte ponovo.')
  pending = null
}
