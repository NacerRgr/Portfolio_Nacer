import { useEffect, useRef, useState } from 'react'
import { FiArrowUp, FiArrowUpRight, FiBriefcase, FiCalendar, FiGrid, FiMessageCircle, FiRotateCcw, FiX } from 'react-icons/fi'
import type { Panel } from './Consulting'
import { about, questions } from '../data/portfolio'
import './StudioChat.css'

const topics = [
  { label: 'Explore services', icon: FiGrid },
  { label: 'See projects', icon: FiBriefcase },
  { label: 'Get an estimate', icon: FiMessageCircle },
  { label: 'Book a free call', icon: FiCalendar, book: true },
]

const actions = {
  story: 'See Docomptia',
  demo: 'Watch Atlas Home',
  brief: 'Write to Nacer',
  booking: 'Book a free call',
}

type Reply = { text: string, links: Panel[] }
type Turn = { question: string, reply: Reply }

const faqPatterns = [
  /\b(price|cost|pricing|budget|quote|how much)\b/,
  /\b(timeline|deadline|how long)\b/,
  /\b(existing|bug|fix)\b/,
  /\bidea\b/,
  /\b(ownership|own|source code)\b/,
  /\b(maintenance|after launch)\b/,
  /\b(stay in touch|updates|communication)\b/,
  /\bwhat happens on the free call\b/,
]

function guide(question: string): Reply {
  const q = question.toLowerCase().replace(/\s+/g, ' ')
  const faq = questions.find(([title]) => title.toLowerCase() === q)
    ?? questions[faqPatterns.findIndex(pattern => pattern.test(q))]
  if (faq) return { text: faq[1], links: ['brief', 'booking'] }
  if (/\b(st|stm|stmicroelectronics|st microelectronics|jenkins)\b/.test(q)) {
    return { text: 'Nacer worked as a full-stack engineer at STMicroelectronics, covering frontend, backend and CI/CD.', links: ['brief', 'booking'] }
  }
  if (/\b(book|call|calendar|meeting|schedule|consultation)\b/.test(q)) {
    return { text: 'Choose a time for a free 30-minute Google Meet with Nacer. Bring an idea or a problem you’d like to solve.', links: ['booking'] }
  }
  if (/\b(estimate|estimates)\b/.test(q)) {
    return { text: 'For a written estimate, tell Nacer what you want to build, what you already have and your target date. You can send a brief or discuss it on a free call.', links: ['brief', 'booking'] }
  }
  if (/\b(whatsapp|atlas|chatbots?|support|ai)\b/.test(q)) {
    return { text: 'Atlas Home shows how AI can answer WhatsApp questions, check orders and hand a conversation to a person. See it in 58 seconds.', links: ['demo', 'booking'] }
  }
  if (/\b(invoice|invoices|docomptia|brainup|automation|automate)\b/.test(q)) {
    return { text: 'Nacer built Docomptia for BrainUp. It reads invoices and prepares accounting exports so the team can review entries without retyping them.', links: ['story', 'brief'] }
  }
  if (/\b(projects?|portfolio|examples|work|demos?)\b/.test(q)) {
    return { text: 'Would you like to see how Docomptia handles invoices or watch Atlas Home answer WhatsApp questions?', links: ['story', 'demo'] }
  }
  if (/\b(services|build|app|website|saas|software|improve)\b/.test(q)) {
    return { text: 'Nacer builds SaaS products, improves existing apps and automates repetitive work. What would you like to change in your business?', links: ['brief', 'booking'] }
  }
  if (/\b(contact|email|talk|human|message)\b/.test(q)) {
    return { text: 'You can write to Nacer by email or choose a time to talk.', links: ['brief', 'booking'] }
  }
  if (/\b(nacer|languages?|location|based|experience)\b/.test(q)) {
    return { text: 'Nacer is based in ' + about.location + ' and speaks ' + about.languages + '. ' + about.experience, links: ['brief', 'booking'] }
  }
  return { text: 'I can help with services, projects, estimates or booking. For a specific question, you can write directly to Nacer.', links: ['brief'] }
}

export function StudioChat({ open }: { open: (panel: Panel) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const firstTopic = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [turns, setTurns] = useState<Turn[]>([])
  const [draft, setDraft] = useState('')

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [turns])

  function showQuestions() {
    firstTopic.current?.focus({ preventScroll: true })
    if (log.current && firstTopic.current) log.current.scrollTop = firstTopic.current.offsetTop - 12
  }

  function reset() {
    setTurns([])
    setDraft('')
    input.current?.focus()
  }

  function ask(value: string) {
    const question = value.trim()
    if (!question) return
    const reply = guide(question)
    setTurns(previous => [...previous, { question, reply }])
  }

  function goTo(panel: Panel) {
    dialog.current?.close()
    open(panel)
  }

  return <>
    <button className="chat-launcher" aria-label="Open NStudio chat" aria-haspopup="dialog"
      onClick={() => dialog.current?.showModal()}>
      <img src="/nstudio-monogram.svg" width="26" height="25" alt="" />
      <span>Chat</span>
    </button>
    <dialog className="studio-chat" ref={dialog} aria-labelledby="chat-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="chat-shell">
        <div className="chat-head">
          <img src="/nstudio-mark.svg" width="34" height="33" alt="" />
          <div><h2 id="chat-title">NStudio guide</h2><span>Automated replies</span></div>
          {turns.length > 0 && <button aria-label="Start over" title="Start over"
            onClick={reset}><FiRotateCcw /></button>}
          <button aria-label="Close chat" onClick={() => dialog.current?.close()}><FiX /></button>
        </div>
        <div className="chat-thread" ref={log}>
          <div className="chat-welcome">
            <h3>How can I help?</h3>
            <p>Explore Nacer’s work or plan a first call.</p>
          </div>
          <div className="chat-topics" id="chat-topics">
            {topics.map(({ label, icon: Icon, book }, index) => <button key={label} ref={index === 0 ? firstTopic : undefined}
              onClick={() => book ? goTo('booking') : ask(label)}>
              <Icon aria-hidden="true" />{label}
            </button>)}
          </div>
          <div role="log" aria-label="Conversation" aria-live="polite">
            {turns.map(({ question, reply }, index) => <div className="chat-turn" key={index}>
              <p className="chat-question" dir="auto">{question}</p>
              <p className="chat-reply" dir="auto">{reply.text}</p>
              {reply.links.map(key => <button key={key} onClick={() => goTo(key)}>{actions[key]}<FiArrowUpRight /></button>)}
            </div>)}
          </div>
        </div>
        <form className="chat-compose" onSubmit={event => { event.preventDefault(); ask(draft); setDraft('') }}>
          <button type="button" className="chat-questions" aria-controls="chat-topics" onClick={showQuestions}>
            <FiGrid aria-hidden="true" />Show questions
          </button>
          <div>
            <input ref={input} aria-label="Your question" placeholder="Ask about NStudio…" value={draft}
              autoComplete="off" maxLength={500} dir="auto" onChange={event => setDraft(event.target.value)} />
            <button type="submit" disabled={!draft.trim()} aria-label="Send question"><FiArrowUp /></button>
          </div>
          <small>Chat stays in this tab and clears on reload.</small>
        </form>
      </div>
    </dialog>
  </>
}
