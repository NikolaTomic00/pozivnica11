import CalendarSection from './sections/CalendarSection'
import { wedding } from './lib/wedding'
import './celebration.css'
import InvitationDetailsSection from './sections/InvitationDetailsSection'
import CountdownSection from './sections/CountdownSection'
import FooterSection from './sections/FooterSection'
import ProfilePictureSection from './sections/ProfilePictureSection'
import RSVPSection from './sections/RSVPSection'
import TimelineSection from './sections/TimelineSection'
import { useState } from 'react'
import Opening from './Opening'
import Sound from './Sound'

function App() {
  const [sealed, setSealed] = useState(true)
  return (
    <>
      <Sound />
      {sealed && <Opening design={wedding} onOpen={() => setSealed(false)} />}
      <div className="invitation-page motion-page" inert={sealed}>
        <main
          className="min-h-svh overflow-x-hidden bg-[image:var(--bg)]"
          aria-label="Wedding invitation"
        >
          <ProfilePictureSection />
          <InvitationDetailsSection />
          <CalendarSection />
          <div className="closing">
            <TimelineSection />
            <CountdownSection />
            <RSVPSection />
            <FooterSection />
          </div>
        </main>
      </div>
    </>
  )
}

export default App
