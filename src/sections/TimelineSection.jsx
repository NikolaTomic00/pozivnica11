import { MapPin } from 'lucide-react'
import { wedding } from '../lib/wedding'
import { assetPath } from '../lib/assetPath'

export default function TimelineSection() {
  return (
    <section className="program" aria-label="Raspored događaja">
      {wedding.events.map(([time, title, place, city], index) => {
        const address = [place, city].join(', ')
        return (
          <article className="program-stop" key={title}>
            <div className="event-medallion">
              <img src={assetPath('3.' + (index + 1) + '.png')} alt="" />
            </div>
            <time dateTime={wedding.day + 'T' + time}>{time}</time>
            <h2>{title}</h2>
            <p>{address}</p>
            <a
              className="line-link"
              href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={'Pogledaj na mapi · ' + title + ', ' + address}
            >
              <MapPin aria-hidden="true" />
              Pogledaj na mapi
            </a>
          </article>
        )
      })}
    </section>
  )
}
