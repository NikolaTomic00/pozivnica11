import { readFileSync, writeFileSync } from 'node:fs'
import { validateConfig } from '../src/rsvp-config.mjs'
import { wedding } from '../src/lib/wedding.js'

const path = new URL('../rsvp.config.json', import.meta.url)
const config = JSON.parse(readFileSync(path, 'utf8'))
if (process.argv[2] === '--draft') {
  const slug = process.argv[3]
  const draft = { ...config, mode: 'draft', eventId: null, slug, couple: wedding.names.join(' i '), day: wedding.day }
  validateConfig(draft, wedding)
  writeFileSync(path, JSON.stringify(draft, null, 2) + '\n')
  console.log('Nacrt je odvojen od baze. Proverite opcije u rsvp.config.json.')
} else {
  validateConfig(config, wedding)
  if (process.argv.includes('--release') && config.mode === 'draft') throw Error('Povežite događaj pre objave.')
  console.log('RSVP', config.mode, config.slug, config.day)
}
