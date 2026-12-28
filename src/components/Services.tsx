import { services } from '../data/portfolio'
import { useState } from 'react'
import { FiArrowRight, FiArrowUpRight, FiCalendar, FiCheck, FiCode, FiFileText, FiGrid, FiLayers, FiMessageCircle, FiZap } from 'react-icons/fi'
import type { Panel } from './Consulting'
import './Services.css'

const icons = { launch: FiLayers, fix: FiCode, automate: FiZap, support: FiMessageCircle }

function Preview({ scene }: { scene: typeof services[number]['scene'] }) {
  return <div className="service-preview" aria-hidden="true">
    {scene === 'support' ? <div className="sample-chat">
      <span>Where’s my order?</span>
      <span>Your order shipped today. <FiCheck /></span>
    </div> : scene === 'automate' ? <div className="sample-export">
      <span><FiFileText />Invoice</span><FiArrowRight /><FiZap /><FiArrowRight /><span><FiGrid />Export</span>
    </div> : <div className={'sample-window ' + scene}>
      <div><i/><i/><i/></div>
      {scene === 'fix' ? <div className="sample-status">
        <span>Upload failed</span><span><FiCheck /> File uploaded</span>
      </div> : <div className="sample-product">
        <div><FiLayers /> Projects</div>
        <svg viewBox="0 0 124 48" fill="none">
          <path d="M1 43 L22 30 L44 36 L68 14 L89 21 L122 3" stroke="currentColor" strokeWidth="3" pathLength="1"/>
        </svg>
      </div>}
    </div>}
  </div>
}

export function Services({ open }: { open: (panel: Panel) => void }) {
  const [selected, select] = useState(0)
  const service = services[selected]
  return <section className="wrap services" id="services" aria-labelledby="needs">
    <div>
      <h2 id="needs">What’s holding your business back?</h2>
      <p>Choose your situation to see how I can help.</p>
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
    <article id="solution" aria-live="polite" aria-atomic="true">
      <Preview key={service.scene} scene={service.scene} />
      <h3>{service.title}</h3>
      <p>{service.detail}</p>
      <div className="service-links">
        <button className="primary" onClick={() => open('booking')}><FiCalendar aria-hidden="true" />Discuss my project</button>
        <button className="link" onClick={() => open(service.panel)}>{service.link}<FiArrowUpRight aria-hidden="true" /></button>
      </div>
    </article>
  </section>
}
