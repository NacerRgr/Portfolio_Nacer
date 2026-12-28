import { FiBookOpen, FiCalendar, FiGithub, FiGlobe, FiLinkedin, FiMapPin } from 'react-icons/fi'
import portrait from '../assets/portrait-natural.jpg'
import './About.css'

export function About({ book }: { book: () => void }) {
  return <section className="wrap section about" id="about" aria-labelledby="about-title">
    <div className="about-heading">
      <span className="eyebrow">Nacer Er-Ragragy</span>
      <h2 id="about-title">The engineer behind NStudio.</h2>
    </div>
    <div className="about-portrait">
      <img loading="lazy" src={portrait} width="416" height="416" alt="Nacer Er-Ragragy" />
      <span className="floating-pill">Available for new projects</span>
    </div>
    <div className="about-copy">
      <p>Hi, I’m Nacer. When you book a call with NStudio, you’ll talk to the same person who’ll write the code, launch your app and support it afterwards.</p>
      <p>At STMicroelectronics, I worked on frontend development, backend services and CI/CD as a full-stack engineer. At LesFurets, I kept live services running on Google Cloud. Today, I build and maintain BrainUp’s invoice platform.</p>
      <ul className="about-details">
        <li><FiMapPin aria-hidden="true" />Paris, France</li>
        <li><FiGlobe aria-hidden="true" />English, French and Arabic</li>
        <li><FiBookOpen aria-hidden="true" />Double degree in Computer Engineering and Web &amp; Mobile Engineering</li>
      </ul>
      <div className="about-links">
        <button className="primary" onClick={book}><FiCalendar aria-hidden="true" />Let’s talk</button>
        <a href="https://linkedin.com/in/nacererragragy" target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" />LinkedIn</a>
        <a href="https://github.com/NacerRgr" target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" />GitHub</a>
      </div>
    </div>
  </section>
}
