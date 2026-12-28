import { steps } from '../data/portfolio'
import { useEffect, useRef, useState } from 'react'
import { FiCalendar, FiCheck, FiCode, FiMessageCircle, FiFileText } from 'react-icons/fi'
import './Process.css'

function StepVisual({ stage }: { stage: typeof steps[number]['label'] }) {
  return <svg className="step-visual" aria-hidden="true" viewBox="0 0 400 240" fill="currentColor">
    <image href="/zellige-corner.svg" x="8" y="106" width="124" height="124"/>
    <image href="/zellige-corner.svg" x="268" y="10" width="124" height="124"/>
    <rect className="step-window" x="58" y="26" width="284" height="188" rx="17" fill="white" stroke="#dbe3f8"/>
    <path d="M58 70H342" stroke="#e2e8f6"/>
    <g fill="#c5d3f4">{[80,93,106].map(x => <circle key={x} cx={x} cy="48" r="3.5"/>)}</g>
    <text x="321" y="53" textAnchor="end" fontSize="15" fontWeight="600" fill="#263353">
      {{ Discovery: 'Consultation', Planning: 'Milestones', Development: 'Preview', Launch: 'Deployment' }[stage]}
    </text>
    {stage === 'Discovery' && <>
      {Array.from({ length: 21 }, (_, i) =>
        <rect key={i} x={78 + i % 7 * 36} y={84 + Math.floor(i / 7) * 37} width="28" height="28" rx="7"
          className={i === 10 ? 'step-pop' : ''} fill={i === 10 ? 'currentColor' : '#eef3ff'} />)}
      <path className="step-tick" d="M193 135l5 5 9-10" fill="none" stroke="white" strokeWidth="3" pathLength="1"/>
      <g className="step-result">
        <rect x="204" y="164" width="154" height="38" rx="19"/>
        <text x="281" y="188" fill="white" fontWeight="600" textAnchor="middle">30 min booked</text>
      </g>
    </>}
    {stage === 'Planning' && ['Build', 'Review', 'Launch'].map((label, i) =>
      <g key={label} transform={`translate(80 ${98 + i * 41})`}>
        <text y="6" fill="#465474" fontSize="15">{label}</text>
        <rect x="70" y="-8" width="170" height="16" rx="8" fill="#edf2ff"/>
        <rect className="step-grow" style={{ animationDelay: i * .42 + 's' }} x={[70,140,196][i]} y="-8" width={[80,68,44][i]} height="16" rx="8"/>
      </g>)}
    {stage === 'Development' && <>
      <g className="step-code" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M173 121l-22 20 22 20m54-40 22 20-22 20m-19-49-16 58"/>
      </g>
      <g className="step-result">
        <rect x="78" y="86" width="74" height="110" rx="8" fill="#edf2ff"/>
        <path d="M92 105h42m-42 17h30m-30 17h36" stroke="#b0c5ff" strokeWidth="6" strokeLinecap="round"/>
        <rect x="168" y="86" width="152" height="20" rx="6" fill="#edf2ff"/>
        {[26,50,37,62,74].map((h,i) => <rect className="step-grow" style={{animationDelay:'1.1s'}} key={h} x={172+i*30} y={195-h} width="22" height={h} rx="5"/>)}
      </g>
    </>}
    {stage === 'Launch' && <>
      <rect x="92" y="112" width="216" height="14" rx="7" fill="#edf2ff"/>
      <rect className="step-load" x="92" y="112" width="216" height="14" rx="7"/>
      <g className="step-result">
        <rect x="147" y="145" width="106" height="36" rx="18" fill="#ddf8ed"/>
        <circle cx="175" cy="163" r="5" fill="#08794d"/>
        <text x="191" y="169" fill="#08794d" fontWeight="600">Live</text>
      </g>
    </>}
  </svg>
}

export function Process({ book }: { book: () => void }) {
  const [active, select] = useState(0)
  const [started, start] = useState(false)
  const runway = useRef<HTMLDivElement>(null)
  const timeline = useRef<HTMLDivElement>(null)
  const manual = useRef<number | null>(null)
  const step = steps[active]

  function choose(index: number) {
    manual.current = index
    select(index)
    runway.current?.style.setProperty('--progress', String(index / (steps.length - 1)))
  }

  useEffect(() => {
    const area = runway.current!
    const card = timeline.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previous = 0
    let distance = 0
    let inset = 0

    function update() {
      frame = 0
      const top = area.getBoundingClientRect().top
      if (top > window.innerHeight || top + area.offsetHeight < 0) return
      if (top < window.innerHeight * .8) start(true)
      if (!distance) return

      const progress = Math.min(1, Math.max(0, (inset - top) / distance))
      const next = Math.min(steps.length - 1, Math.floor(progress * (steps.length - 1)))
      if (next !== previous) {
        previous = next
        manual.current = null
        select(next)
      }
      if (manual.current === null) area.style.setProperty('--progress', String(progress))
    }

    function measure() {
      const room = window.innerHeight - card.offsetHeight
      inset = Math.max(100, (room + 84) / 2)
      distance = !motion.matches && room >= 120
        ? Math.round(Math.min(360, window.innerHeight * .38)) * (steps.length - 1)
        : 0
      area.style.setProperty('--panel-height', card.offsetHeight + 'px')
      // Leave room to read the last step before the panel scrolls away.
      area.style.setProperty('--travel', Math.round(distance * 1.18) + 'px')
      area.style.setProperty('--inset', inset + 'px')
      area.classList.toggle('is-scrolling', distance > 0)
      if (!distance) area.style.setProperty('--progress', String((manual.current ?? previous) / (steps.length - 1)))
      schedule()
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(card)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    motion.addEventListener('change', measure)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      motion.removeEventListener('change', measure)
    }
  }, [])

  return <section id="process" className="process section" aria-labelledby="process-title">
    <div className="wrap">
      <span className="eyebrow">How we’ll work together</span>
      <h2 id="process-title">From our first call to your first launch.</h2>
      <p>You’ll know what we’re building, what it costs and how it’s progressing.</p>
      <div className="step-runway" ref={runway}>
        <div className="step-sticky" ref={timeline}>
          <div className="step-track" role="tablist" aria-label="Project stages">
            {steps.map(({label}, i) =>
              <button key={label} role="tab" id={'stage-' + i} aria-selected={i === active}
                aria-controls="stage-details" tabIndex={active === i ? 0 : -1}
                onClick={() => choose(i)} onKeyDown={event => {
                  const keys = { ArrowRight: (i+1) % steps.length, ArrowLeft: (i+steps.length-1) % steps.length, Home: 0, End: steps.length-1 }
                  const next = keys[event.key as keyof typeof keys]
                  if (next === undefined) return
                  event.preventDefault()
                  choose(next)
                  document.getElementById('stage-' + next)?.focus({ preventScroll: true })
                }}>
                <span aria-hidden="true" className={i < active ? 'step-done' : undefined}>
                  {i < active ? <FiCheck /> : '0' + (i + 1)}
                </span>{label}
              </button>)}
          </div>
          <div className={started ? 'stage-panel started' : 'stage-panel'} id="stage-details" role="tabpanel" aria-labelledby={'stage-' + active}>
            <StepVisual key={step.label} stage={step.label} />
            <div className="stage-copy">
              {steps.map((item, i) => <div key={item.label} aria-hidden={i !== active}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="step-outcome"><FiCheck aria-hidden="true"/>{item.outcome}</div>
              </div>)}
              <button className="primary" onClick={book}><FiCalendar aria-hidden="true"/>Book a free 30-min call</button>
            </div>
          </div>
        </div>
      </div>
      <div className="commitments">
        <span><FiMessageCircle/>Direct communication</span>
        <span><FiFileText/>Transparent pricing</span>
        <span><FiCode/>You own your code</span>
      </div>
    </div>
  </section>
}
