import { Footer } from './components/Footer'
import { Faq } from './components/Faq'
import { Process } from './components/Process'
import { Services } from './components/Services'
import { FiArrowUpRight, FiCalendar } from 'react-icons/fi'
import { Navigation } from './components/Navigation'
import { HeroWorkflow } from './components/HeroWorkflow'
import { useState } from 'react'
import { CompanyCarousel, ProjectDialog, type Panel } from './components/Consulting'
import { Work } from './components/Work'
import { About } from './components/About'

export default function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const book = () => setPanel('booking')

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Navigation book={book} />
    <main id="main">
      <section className="wrap intro">
        <div>
          <span className="eyebrow">Available for new projects</span>
          <h1>Your technical partner,<br />from idea to impact.</h1>
          <p>Work directly with a software engineer who builds, automates and maintains your product.</p>
          <div className="actions">
            <button className="primary" onClick={book} aria-describedby="call-details"><FiCalendar aria-hidden="true" />Book a free 30-min call</button>
            <a href="#work">See client results <FiArrowUpRight aria-hidden="true" /></a>
            <small id="call-details">Google Meet · No commitment</small>
          </div>
        </div>
        <HeroWorkflow />
      </section>
      <CompanyCarousel />
      <Services open={setPanel} />
      <Work open={setPanel} />
      <Process book={book} />
      <About book={book} />
      <Faq open={setPanel} />
    </main>
    <Footer book={book} />
    {panel && <ProjectDialog key={panel} panel={panel} open={setPanel} close={() => setPanel(null)} />}
  </>
}
