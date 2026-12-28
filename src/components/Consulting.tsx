import { InquiryForm } from './InquiryForm'
import job from '../assets/projects/stm/03-job-config.jpg'
import { useEffect, useRef } from 'react'
import dashboard from '../assets/projects/docomptia/01-dashboard.png'

const calendar = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2MQEpMyP0hZn73_2xq2Ll2QmKcIbAF7D-9_4yxc2qRe5MyFIM5WOQcg0IhwB8372sHIM_4Z82t'
const clients = [
  ['STMicroelectronics', 'st.svg'], ['Smart Code', 'smart.png'], ['LesFurets', 'lf.png'],
  ['BrainUp', 'brain.png'], ['Office des Changes', 'oc.jpg'], ['NVIT Solutions', 'nv.jpg'],
]

export function CompanyCarousel() {
  return <section className="wrap clients" aria-labelledby="clients-title">
    <p id="clients-title">Trusted by teams at</p>
    <div className="logo-window" tabIndex={0} role="group" aria-label="Company logos">
      <div className="belt">
        {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1}>
          {clients.map(([name, file]) => <li key={name}><img src={'/brands/' + file} alt={name} /></li>)}
        </ul>)}
      </div>
    </div>
  </section>
}

const titles = { validation: 'STMicroelectronics', booking: 'Free consultation', demo: 'Atlas Home', story: 'Docomptia', brief: 'Tell me about your project.' }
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
      {panel === 'validation' && <>
        <img src={job} alt="Job configuration and build targets in the validation tool" />
        <h3>One place to run and track builds</h3>
        <p>Engineers had to move between tools to set parameters, launch builds and find reports. I built a React interface and a Spring Boot API that let them configure several Jenkins jobs together.</p>
        <p>Live updates show the status of each build. Engineers can return to the job history to retrieve a report. Validation job execution time fell by 75%, and several teams adopted the platform.</p>
        <button className="primary" onClick={() => open('booking')}>Discuss a similar project</button>
      </>}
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
