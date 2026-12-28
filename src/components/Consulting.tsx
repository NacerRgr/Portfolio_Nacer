import { InquiryForm } from './InquiryForm'
import { useEffect, useRef } from 'react'
import dashboard from '../assets/projects/docomptia/01-dashboard.png'

const calendar = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2MQEpMyP0hZn73_2xq2Ll2QmKcIbAF7D-9_4yxc2qRe5MyFIM5WOQcg0IhwB8372sHIM_4Z82t'
const teams = [
  ['STMicroelectronics', null],
  ['Smart Code', 'smart.png'], ['LesFurets', 'lf.png'],
  ['BrainUp', 'brain.png'], ['Office des Changes', 'oc.jpg'], ['NVIT Solutions', 'nv.jpg'],
] as const

export function CompanyCarousel() {
  const belt = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = belt.current!
    const viewport = track.parentElement!
    let frame = 0
    let pointerOver = false

    // Change the speed of the existing loop without resetting its position.
    function easeSpeed() {
      cancelAnimationFrame(frame)
      const [loop] = track.getAnimations()
      if (!loop) return
      const stop = pointerOver || viewport.matches(':focus-visible')
      const from = loop.playbackRate
      const target = stop ? 0 : 1
      const start = performance.now()
      const duration = stop ? 440 : 700

      function tick(now: number) {
        const t = Math.max(0, Math.min(1, (now - start) / duration))
        const eased = t * t * (3 - 2 * t)
        loop.updatePlaybackRate(from + (target - from) * eased)
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    function enter() { pointerOver = true; easeSpeed() }
    function leave() { pointerOver = false; easeSpeed() }
    viewport.addEventListener('pointerenter', enter)
    viewport.addEventListener('pointerleave', leave)
    viewport.addEventListener('pointercancel', leave)
    viewport.addEventListener('focus', easeSpeed)
    viewport.addEventListener('blur', easeSpeed)
    track.addEventListener('animationstart', easeSpeed)
    return () => {
      cancelAnimationFrame(frame)
      viewport.removeEventListener('pointerenter', enter)
      viewport.removeEventListener('pointerleave', leave)
      viewport.removeEventListener('pointercancel', leave)
      viewport.removeEventListener('focus', easeSpeed)
      viewport.removeEventListener('blur', easeSpeed)
      track.removeEventListener('animationstart', easeSpeed)
    }
  }, [])

  return <section className="wrap clients" aria-labelledby="clients-title">
    <p id="clients-title">I’ve worked with <strong>{teams.length} teams</strong>, from LesFurets to STMicroelectronics.</p>
    <div className="logo-window" tabIndex={0} role="group" aria-label="Professional experience">
      <div ref={belt} className="belt">
        {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1}>
          {teams.map(([name, file]) => <li key={name}>
            {file ? <img src={'/brands/' + file} alt={name} /> : (
              <span className="team-wordmark"><strong>{name.slice(0, 2)}</strong>{name.slice(2)}</span>
            )}
          </li>)}
        </ul>)}
      </div>
    </div>
  </section>
}

const titles = { booking: 'Free consultation', demo: 'Atlas Home', story: 'Docomptia', brief: 'Tell me about your project.' }
export type Panel = keyof typeof titles

export function ProjectDialog({ panel, close, open }: { panel: Panel, close: () => void, open: (p: Panel) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className={panel} aria-labelledby="modal-title" onCancel={close}
    onClick={event => { if (event.target === event.currentTarget) close() }}>
    <div className="content">
      <div className="dialogHead"><h2 id="modal-title">{titles[panel]}</h2><button aria-label="Close" onClick={close}>Close ×</button></div>
      {panel === 'booking' && <>
        <p>30 minutes · Google Meet</p>
        <a className="link" href={calendar} target="_blank" rel="noopener noreferrer">Open Google Calendar ↗</a>
        <iframe title="Choose a consultation time" src={calendar + '?gv=true'} />
      </>}
      {panel === 'demo' && <video controls playsInline autoPlay poster="/work/atlas.png" src="/work/atlas.mp4">
        <track kind="captions" src="/work/atlas.vtt" srcLang="en" label="English" default />
      </video>}
      {panel === 'story' && <>
        <img src={dashboard} alt="Dashboard showing invoices and their processing status"/>
        <h3>From invoice to export</h3>
        <p>BrainUp needed a way to turn invoice files into accounting records. I built a workflow that reads the fields from each invoice and lets the team check them before approval.</p>
        <p>Approved entries are ready for accounting export without typing the same details again. I maintain the application and its Linux deployment.</p>
        <button className="primary" onClick={() => open('booking')}>Discuss a similar project</button>
      </>}
      {panel === 'brief' && <InquiryForm />}
    </div>
  </dialog>
}
