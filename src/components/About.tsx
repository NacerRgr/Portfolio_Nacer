import { about } from '../data/portfolio'
import { FiBookOpen, FiCalendar, FiGithub, FiGlobe, FiLinkedin, FiMapPin } from 'react-icons/fi'
import portrait from '../assets/portrait-natural.jpg'
import './About.css'

export function About({ book }: { book: () => void }) {
  return <section className="wrap section about" id="about" aria-labelledby="about-title">
    <div className="about-heading">
      <span className="eyebrow">{about.name}</span>
      <h2 id="about-title">The engineer behind NStudio.</h2>
    </div>
    <div className="about-portrait">
      <img loading="lazy" src={portrait} width="416" height="416" alt="Nacer Er-Ragragy" />
      <span className="floating-pill">Available for new projects</span>
    </div>
    <div className="about-copy">
      <p>Hi, I’m Nacer. When you book a call with NStudio, you’ll talk to the same person who’ll write the code, launch your app and support it afterwards.</p>
      <p>{about.experience}</p>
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
