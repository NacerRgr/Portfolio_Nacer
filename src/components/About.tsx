import { useEffect, useRef } from 'react'
import { about } from '../data/portfolio'
import { FiBookOpen, FiCalendar, FiGithub, FiGlobe, FiLinkedin, FiMapPin } from 'react-icons/fi'
import { SiWhatsapp, SiN8N, SiSupabase } from 'react-icons/si'
import portrait from '../assets/portrait-blue.png?w=900&quality=88&format=webp'
import './About.css'

function Portrait() {
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = frame.current!
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const photo = element.querySelector('img')!
    let cancelled = false
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .22) return
      observer.disconnect()
      // Keep the reveal in sync with the lazy-loaded portrait on slower connections.
      photo.decode().catch(() => undefined).then(() => {
        if (!cancelled) element.classList.remove('waiting')
      })
    }, { threshold: .22 })
    element.classList.add('waiting')
    observer.observe(element)
    return () => {
      cancelled = true
      observer.disconnect()
      element.classList.remove('waiting')
    }
  }, [])

  return <div className="about-portrait" ref={frame}>
    {['top', 'bottom'].map(corner =>
      <div className={'portrait-tiles ' + corner} key={corner} aria-hidden="true">
        {[0, 1, 2, 3, 1, 2, 3].map((distance, i) =>
          <i key={i} style={{ transitionDelay: 160 + distance * 95 + (corner === 'bottom' ? 100 : 0) + 'ms' }} />)}
      </div>)}
    <div className="portrait-frame">
      <img loading="lazy" src={portrait} width="900" height="900" alt="Nacer Er-Ragragy" />
    </div>
    <div className="floating-pill portrait-flow" role="img" aria-label="Atlas Home order tracking with WhatsApp, n8n and Supabase">
      <span><SiWhatsapp />WhatsApp</span>
      <i />
      <span><SiN8N />n8n</span>
      <i />
      <span><SiSupabase />Supabase</span>
    </div>
  </div>
}

export function About({ book }: { book: () => void }) {
  return <section className="wrap section about" id="about" aria-labelledby="about-title">
    <div className="about-heading">
      <span className="eyebrow">{about.name}</span>
      <h2 id="about-title">The engineer behind NStudio.</h2>
    </div>
    <Portrait />
    <div className="about-copy">
      <p>Hi, I’m Nacer, a software engineer based in Paris. I help businesses build web applications, automate repetitive work and get their products into production.</p>
      <p>{about.experience}</p>
      <p>When you work with me, you deal directly with the engineer responsible for your project, from our first conversation to deployment and beyond.</p>
      <ul className="about-details">
        <li><FiMapPin aria-hidden="true" />{about.location}</li>
        <li><FiGlobe aria-hidden="true" />{about.languages}</li>
        <li><FiBookOpen aria-hidden="true" />{about.degree}</li>
      </ul>
      <div className="about-links">
        <button className="primary" onClick={book}><FiCalendar aria-hidden="true" />Let’s talk</button>
        <a href="https://linkedin.com/in/nacererragragy" target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" />LinkedIn</a>
        <a href="https://github.com/NacerRgr" target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" />GitHub</a>
      </div>
    </div>
  </section>
}
