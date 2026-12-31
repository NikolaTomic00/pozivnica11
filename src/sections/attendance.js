const local = import.meta.env.DEV
export const connected = local || Boolean(import.meta.env.VITE_EVENT_ID)
let pending
export async function submitAttendance(data, attending, count) {
  const guests = attending && count ? String(data.get('guests') || '').split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : []
  if (attending && guests.length !== count) throw new Error('Unesite po jedno ime za svakog dodatnog gosta, odvojeno zarezom ili novim redom.')
  const payload = { eventId: local ? 'pozivnica11' : import.meta.env.VITE_EVENT_ID, name: data.get('name').trim(), attending, guests, message: data.get('message').trim() }
  const key = JSON.stringify(payload)
  if (pending?.key !== key) pending = { key, requestId: crypto.randomUUID() }
  const endpoint = local ? 'http://127.0.0.1:3000/api/rsvp' : import.meta.env.VITE_RSVP_API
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
