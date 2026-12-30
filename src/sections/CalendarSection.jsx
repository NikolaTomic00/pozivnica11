import { Heart } from 'lucide-react'
import { wedding } from '../lib/wedding'
import { assetPath } from '../lib/assetPath'
import './calendar.css'

const [year, month, day] = wedding.day.split('-').map(Number)
const date = new Date(year, month - 1, day)
const first = (new Date(year, month - 1, 1).getDay() + 6) % 7
const days = new Date(year, month, 0).getDate()
const weekdays = ['Pon', 'Uto', 'Sre', 'Čet', 'Pet', 'Sub', 'Ned']
const monthName = date.toLocaleDateString('sr-Latn', { month: 'long' })
const weekday = date.toLocaleDateString('sr-Latn', { weekday: 'long' })

export default function CalendarSection() {
  return (
    <section className="wedding-calendar" aria-labelledby="month-title">
      <div className="calendar-paper">
        <div className="ring-portrait">
          <img src={assetPath('4.1.png')} alt="Verenički prsten na ruci mlade" />
          <time dateTime={wedding.day}>{weekday} · {String(day).padStart(2, '0')}.{String(month).padStart(2, '0')}.{year}.</time>
        </div>
        <h2 id="month-title">
          <span>{monthName}</span>
          <small>{year}</small>
        </h2>
        <div className="month-grid">
          {weekdays.map(label => <b key={label}>{label}</b>)}
          {Array.from({ length: days }, (_, index) => {
            const n = index + 1
            return (
              <div key={n} style={index === 0 ? { gridColumnStart: first + 1 } : undefined}>
                {n === day ? (
                  <time dateTime={wedding.day} aria-label={'Venčanje, ' + day + '. ' + monthName}>
                    <Heart fill="currentColor" strokeWidth={1} aria-hidden="true" />
                    <span>{day}</span>
                  </time>
                ) : n}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}



