import { questions } from '../data/portfolio'
import { useState } from 'react'
import { FiArrowUpRight, FiCalendar } from 'react-icons/fi'
import type { Panel } from './Consulting'
import './Faq.css'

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
        return <div key={question} className="faq-item" data-open={expanded}>
          <h3>
            <button id={'question-' + i} aria-expanded={expanded} aria-controls={'answer-' + i}
              onKeyDown={event => {
                const count = questions.length
                const targets = { ArrowDown: (i + 1) % count, ArrowUp: (i + count - 1) % count, Home: 0, End: count - 1 }
                const next = targets[event.key as keyof typeof targets]
                if (typeof next !== 'number') return
                event.preventDefault()
                document.getElementById('question-' + next)?.focus()
              }}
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
