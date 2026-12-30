import { useEffect, useState } from 'react'
import { CalendarPlus } from 'lucide-react'
import { startTime, wedding } from '../lib/wedding'

function Countdown() {
  const [now, setNow] = useState(Date.now)
  const remaining = Math.floor((startTime - now) / 1000)
  const finished = remaining <= 0
  useEffect(() => {
    if (finished) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [finished])

  if (finished) return <h3>Naš dan je stigao!</h3>
  return (
    <div className="countdown" role="timer">
      {[
        ['Dani', 86400, Infinity],
        ['Sati', 3600, 24],
        ['Minuti', 60, 60],
        ['Sekunde', 1, 60],
      ].map(([label, unit, base]) => (
        <div key={label} className="countdown-box">
          <span>{String(Math.floor(remaining / unit) % base).padStart(2, '0')}</span>
          <small className="caps">{label}</small>
        </div>
      ))}
    </div>
  )
}
function GoogleCalendarLink() {
  const start = startTime
  const end = new Date(+start + 10 * 3600000)
  const utc = (date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const title = 'Venčanje – ' + wedding.names.join(' i ')
  const location = wedding.events[0].slice(2, 4).join(', ')
  const details = wedding.events.map(([time, event, place, address]) =>
    time + ' ' + event + ' – ' + place + ', ' + address
  ).join('\n')
  const google = new URLSearchParams({
    action: 'TEMPLATE', text: title, dates: utc(start) + '/' + utc(end), location, details,
    ctz: 'Europe/Belgrade',
  })
  return (
    <a
      className="line-link"
      href={'https://calendar.google.com/calendar/render?' + google}
      target="_blank"
      rel="noopener noreferrer"
    >
      <CalendarPlus /> Dodaj u Google kalendar
    </a>
  )
}

export default function CountdownSection() {
  return (
    <section className="dates" aria-label="Odbrojavanje do venčanja">
      <div className="counter">
        <h2>Do našeg dana</h2>
        <Countdown />
        <GoogleCalendarLink />
      </div>
    </section>
  )
}

