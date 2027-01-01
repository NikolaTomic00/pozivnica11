import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { canSend, validateConfig } from '../src/rsvp-config.mjs'
import { makePayload, createSender } from '../src/attendance.js'

const current = JSON.parse(readFileSync(new URL('../rsvp.config.json',import.meta.url),'utf8'))
const wedding = { names: current.couple.split(' i '), day: current.day }
const c = { ...current, mode: 'client', slug: 'test-par', eventId: crypto.randomUUID(),
  showMessage: true, showGuestNames: true, requireGuestNames: false, allowDecline: true,
  maxAdditionalGuests: 2, showMenu: true, menuOptions: ['A','B'], showTransport: true, showAllergies: true }
const address = new URL('https://www.epozivnice.online/test-par/')
assert.equal(canSend(c,wedding,address,false),true)
assert.equal(canSend(current,wedding,new URL('https://kopija.vercel.app'),false),false)
assert.equal(canSend(c,wedding,new URL('https://www.epozivnice.online/whisperoflove'),false),false)
assert.equal(canSend(c,{ ...wedding, names:['Novi','Par','Test'] },address,false),false)
assert.equal(canSend({ ...c, mode:'draft', eventId:null },wedding,address,false),false)
assert.throws(() => validateConfig({ ...c, slug:'pozivnica11' }))
assert.throws(() => validateConfig({ ...c, maxAdditionalGuests:10 }))
assert.throws(() => validateConfig({ ...c, menuOptions:[] }))

const f = new FormData()
for (const [name,value] of [['name',' Ana '],['guests',''],['guests',' B B '],['menus','A'],['menus',''],['menus','B'],
  ['allergies','TEST'],['transport','no'],['message','OK']]) f.append(name,value)
const payload = makePayload(c,f,true,2)
assert.deepEqual(payload.guests,['','B B'])
assert.deepEqual(payload.menus,['A','','B'])
assert.equal(payload.transport,false)
assert.equal(payload.allergies,'TEST')
assert.deepEqual(makePayload(c,f,false,2), {eventId:c.eventId,slug:c.slug,name:'Ana',attending:false,message:'OK',guests:[]})
assert.throws(() => makePayload({ ...c, requireGuestNames:true },f,true,2))
assert.throws(() => makePayload(c,f,true,3))
assert.throws(() => makePayload({ ...c, allowDecline:false },f,false,0))
const hidden = makePayload({ ...c, showGuestNames:false, showMenu:false, showMessage:false, showAllergies:false, showTransport:false },f,true,2)
assert.deepEqual(hidden,{eventId:c.eventId,slug:c.slug,name:'Ana',attending:true,message:'',guests:['','']})

const request = globalThis.fetch
const requests = []
try {
  globalThis.fetch = async (_,opts) => {
    requests.push(JSON.parse(opts.body))
    return Response.json({ ok: requests.length !== 1 })
  }
  const send = createSender('http://localhost/api/rsvp')
  await assert.rejects(send(payload))
  await send(payload)
  await send(hidden)
  assert.equal(requests[0].requestId,requests[1].requestId)
  assert.notEqual(requests[1].requestId,requests[2].requestId)
} finally { globalThis.fetch = request }
console.log('RSVP OK: binding, draft, guests, decline, menus, optional fields, retry')
