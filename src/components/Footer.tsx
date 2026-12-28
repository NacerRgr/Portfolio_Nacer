import { useEffect, useState } from 'react'
import { FiArrowUp, FiArrowUpRight, FiCalendar, FiCheck, FiCopy, FiMapPin } from 'react-icons/fi'
import { InquiryForm, email } from './InquiryForm'
import './Footer.css'

const parisTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit',
})

function ContactDetails() {
  const [time, setTime] = useState(() => parisTime.format())
  const [status, setStatus] = useState('')

  useEffect(() => {
    const timer = window.setInterval(() => setTime(parisTime.format()), 10000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(''), 3500)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied')
    } catch {
      setStatus('Select the address to copy it manually.')
    }
  }

  return <div className="contact-details">
    <div><FiMapPin aria-hidden="true" /> Paris, France <span>·</span> {time}</div>
    <div>
      <a href={'mailto:' + email}>{email}</a>
      <button onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
        {status === 'Copied' ? <FiCheck /> : <FiCopy />}
      </button>
    </div>
    <span role="status">{status}</span>
  </div>
}

export function Footer({ book }: { book: () => void }) {
  return <footer id="contact">
    <div className="wrap">
      <section className="contact-grid" aria-labelledby="contact-title">
        <div>
          <span className="contact-availability">Available for new projects</span>
          <h2 id="contact-title">Have a project<br />in mind? Let’s talk.</h2>
          <p>Tell me what you’re building or where you’re stuck. We’ll use the call to work out a first step.</p>
          <button className="primary" onClick={book}><FiCalendar aria-hidden="true" />Book a free 30-min call</button>
          <ContactDetails />
        </div>
        <InquiryForm />
      </section>
      <div className="footer-nav">
        <a href="#main"><img src="/nstudio-white.svg" width="154" height="30" alt="NStudio home" /></a>
        <nav aria-label="Footer">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#process">Process</a>
          <a href="#about">About</a><a href="#faq">FAQ</a>
        </nav>
        <a className="back-top" href="#main">Back to top <FiArrowUp aria-hidden="true" /></a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} NStudio</span>
        <nav aria-label="Profiles">
          <a href="https://linkedin.com/in/nacererragragy">LinkedIn <FiArrowUpRight /></a>
          <a href="https://github.com/NacerRgr">GitHub <FiArrowUpRight /></a>
          <a href="https://www.upwork.com/freelancers/~01f01c9f64bc7e1901">Upwork <FiArrowUpRight /></a>
        </nav>
      </div>
    </div>
  </footer>
}
