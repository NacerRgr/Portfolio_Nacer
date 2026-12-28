import { services } from '../data/portfolio'
import { useState } from 'react'
import { FiArrowRight, FiArrowUpRight, FiCalendar, FiCode, FiLayers, FiMessageCircle, FiZap } from 'react-icons/fi'
import type { Panel } from './Consulting'
import { ServiceDemo } from './ServiceDemos'
import './Services.css'

const icons = { launch: FiLayers, fix: FiCode, automate: FiZap, support: FiMessageCircle }

export function Services({ open }: { open: (panel: Panel) => void }) {
  const [selected, select] = useState(0)
  const service = services[selected]
  return <section className="wrap services" id="services" aria-labelledby="needs">
    <div>
      <h2 id="needs">What’s holding your business back?</h2>
      <p>Choose your situation, then try the demo.</p>
      <div className="situations">
        {services.map(({ label, short, scene }, index) => {
          const Icon = icons[scene]
          return (
          <button key={label} aria-pressed={index === selected} aria-controls="solution" onClick={() => select(index)}>
            <Icon aria-hidden="true" /><span className="wide-label">{label}</span><span className="short-label">{short}</span><FiArrowRight aria-hidden="true" />
          </button>)
        })}
      </div>
    </div>
    <article id="solution">
      <ServiceDemo scene={service.scene} />
      <h3 aria-live="polite">{service.title}</h3>
      <p key={service.scene} className="try-enter">{service.detail}</p>
      <div className="service-links">
        <button className="primary" onClick={() => open('booking')}><FiCalendar aria-hidden="true" />Discuss my project</button>
        <button className="link" onClick={() => open(service.panel)}>{service.link}<FiArrowUpRight aria-hidden="true" /></button>
      </div>
    </article>
  </section>
}
