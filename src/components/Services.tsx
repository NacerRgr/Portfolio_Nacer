import { useState } from 'react'
import { FiArrowRight, FiArrowUpRight, FiCalendar, FiCheck, FiCode, FiFileText, FiGrid, FiLayers, FiMessageCircle, FiZap } from 'react-icons/fi'
import type { Panel } from './Consulting'
import './Services.css'

const services = [
  {
    label: 'I want to launch a product', icon: FiLayers, scene: 'launch', short: 'Launch a product',
    title: 'Get your first version into customers’ hands.',
    detail: 'We’ll pick the one thing your customers need most. I’ll build it, put it online and help you test it with real users.',
    link: 'See what I built for BrainUp', panel: 'story',
  },
  {
    label: 'My app needs fixing or improving', icon: FiCode, scene: 'fix', short: 'Improve an app',
    title: 'Fix what’s getting in your customers’ way.',
    detail: 'Show me where people get stuck. I’ll trace the issue, make the change and test the release against the parts your team relies on.',
    link: 'Describe the issue', panel: 'brief',
  },
  {
    label: 'My team repeats the same tasks', icon: FiZap, scene: 'automate', short: 'Automate tasks',
    title: 'Stop entering the same data twice.',
    detail: 'I’ll connect your tools so information moves between them automatically. For BrainUp, that meant turning invoices into accounting exports.',
    link: 'See the invoice workflow', panel: 'story',
  },
  {
    label: 'We answer the same questions every day', icon: FiMessageCircle, scene: 'support', short: 'AI support',
    title: 'Give customers faster answers on WhatsApp.',
    detail: 'An AI assistant checks your catalog and order data to answer routine questions. Your team can take over the same chat whenever needed.',
    link: 'Watch the Atlas Home demo', panel: 'demo',
  },
] as const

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
        {services.map(({ label, short, icon: Icon }, index) =>
          <button key={label} aria-pressed={index === selected} aria-controls="solution" onClick={() => select(index)}>
            <Icon aria-hidden="true" /><span className="wide-label">{label}</span><span className="short-label">{short}</span><FiArrowRight aria-hidden="true" />
          </button>)}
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
