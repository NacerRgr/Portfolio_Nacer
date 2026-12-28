import { useState } from 'react'
import { FiArrowUpRight, FiCalendar } from 'react-icons/fi'
import type { Panel } from './Consulting'
import './Faq.css'

const questions = [
  ['How much will my project cost?', 'It depends on what you need and what’s already built. After our call, I’ll outline the first milestone and give you a written estimate. If you have a budget in mind, we can prioritize what fits.'],
  ['How long will it take?', 'A small fix and a new product follow different timelines. Share your target date and I’ll tell you when I can start, what I can deliver by then and what could wait.'],
  ['Can you work on my existing app?', 'Yes. I’ll review how your app works and how you deploy it. Then I can fix a bug, add a feature or connect a new service alongside your team.'],
  ['I only have an idea. Where do we start?', 'Tell me who you want to help and what they’re trying to do. We’ll pick one task to build and test with them first. A rough sketch or a few sentences are enough.'],
  ['Will I own the source code?', 'Yes. We’ll put ownership and handover terms in the proposal. You’ll get the source code and setup instructions. Third-party tools and libraries keep their own licenses.'],
  ['Do you offer support after launch?', 'Yes. We can agree on a separate plan for maintenance, fixes and updates. If your team will take over, I’ll walk them through the code and deployment process.'],
  ['How will we stay in touch?', 'You’ll work directly with me. We’ll choose a channel and update schedule together. At each milestone, I’ll show you what’s working and ask for feedback.'],
  ['What happens on the free call?', 'We’ll spend 30 minutes on Google Meet discussing your goals, what’s in place and what’s getting in the way. I’ll suggest a first step. There’s no obligation to hire me.'],
]

export function Faq({ open }: { open: (panel: Panel) => void }) {
  const [active, setActive] = useState<number | null>(0)

  return <section id="faq" className="wrap section faq" aria-labelledby="faq-title">
    <div className="faq-intro">
      <span className="eyebrow">Frequently asked questions</span>
      <h2 id="faq-title">Questions before we get started?</h2>
      <p>Still have a question? Let’s talk it through.</p>
      <div className="faq-actions">
        <button className="primary" onClick={() => open('booking')}><FiCalendar aria-hidden="true" />Book a free call</button>
        <button className="link" onClick={() => open('brief')}>Send a message <FiArrowUpRight aria-hidden="true" /></button>
      </div>
    </div>
    <div className="faq-list">
      {questions.map(([question, answer], i) => {
        const expanded = active === i
        return <div key={question} className="faq-item">
          <h3>
            <button aria-expanded={expanded} aria-controls={'answer-' + i}
              onClick={() => setActive(expanded ? null : i)}>
              {question}<span aria-hidden="true" />
            </button>
          </h3>
          <div className="faq-answer" id={'answer-' + i} aria-hidden={!expanded}>
            <div><p>{answer}</p></div>
          </div>
        </div>
      })}
    </div>
  </section>
}
