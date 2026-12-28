import { useEffect, useState } from 'react'
import { FiArrowRight, FiCalendar, FiCheck, FiDownload, FiFileText, FiMessageCircle, FiRefreshCw, FiUploadCloud } from 'react-icons/fi'

function Booking() {
  const [time, setTime] = useState('')
  const [booked, setBooked] = useState(false)
  return <>
    <div className="try-line" role="status">
      <strong>{booked ? 'Seat reserved' : 'Pottery workshop'}</strong>
      <span>{booked ? 'Saturday · ' + time : 'Saturday · 1 hr'}</span>
    </div>
    {booked ? <div className="try-success try-enter"><FiCheck /> Sample booking confirmed</div> :
      <div className="try-options">
        {['10:00', '13:00', '16:00'].map(t =>
          <button key={t} aria-pressed={t === time} onClick={() => setTime(t)}>{t}</button>)}
      </div>}
    <button className="try-action" disabled={!time} onClick={() => setBooked(!booked)}>
      {booked ? 'Change time' : time ? 'Reserve ' + time : 'Choose a time'} <FiArrowRight />
    </button>
  </>
}

function Upload() {
  const [state, setState] = useState<'stopped' | 'running' | 'done'>('stopped')
  useEffect(() => {
    if (state !== 'running') return
    const id = setTimeout(() => setState('done'), 1300)
    return () => clearTimeout(id)
  }, [state])
  return <>
    <div className="try-line"><strong>Lookbook.pdf</strong><span>10 MB</span></div>
    <div className={'try-upload ' + state}>
      <div><i /></div>
      <span role="status">{state === 'stopped' ? 'Connection lost at 60%' : state === 'running' ? 'Resuming from 60%…' : 'Upload complete · 100%'}</span>
    </div>
    <button className="try-action" disabled={state === 'running'} onClick={() => setState(state === 'done' ? 'stopped' : 'running')}>
      <FiRefreshCw /> {state === 'done' ? 'Try again' : state === 'running' ? 'Uploading…' : 'Resume upload'}
    </button>
  </>
}

const invoices = [['1042', 'Cedar Co.', 840], ['1043', 'Safi Studio', 360], ['1044', 'Atlas Print', 125]]
const csv = ['Invoice,Supplier,EUR', ...invoices.map(row => row.join(','))].join('\r\n')

function ExportInvoices() {
  const [exported, setExported] = useState(false)
  return <>
    <div className="try-invoices" key={String(exported)} aria-live="polite">
      {invoices.map(([id, name, amount]) => <div key={id} className="try-line">
        {exported ? <FiCheck className="try-tick" /> : <FiFileText />}
        <span>#{id}</span><strong>{name}</strong><span>€{amount}</span>
      </div>)}
    </div>
    {exported ? <div className="try-line try-enter">
      <a className="try-action" href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)} download="sample-invoices.csv"><FiDownload /> Download CSV</a>
      <button className="try-reset" aria-label="Reset invoice demo" onClick={() => setExported(false)}><FiRefreshCw /></button>
    </div> : <button className="try-action" onClick={() => setExported(true)}>Combine into one CSV <FiArrowRight /></button>}
  </>
}

const prompts = [
  ['Order', 'Where’s order #2048?', 'Shipped today. Delivery is due Friday.'],
  ['Stock', 'Is the blue mug in stock?', 'Yes, we have 8 blue mugs left.'],
  ['Agent', 'Can I talk to someone?', 'AI paused. An agent can now take over.'],
]

function Support() {
  const [choice, setChoice] = useState<number | null>(null)
  return <>
    <div className="try-chat" aria-live="polite" key={choice}>
      {choice === null ? <span>Hi! Pick a question to try the chat.</span> : <>
        <span>{prompts[choice][1]}</span>
        <span>{prompts[choice][2]}</span>
      </>}
    </div>
    <div className="try-options">
      {prompts.map(([name, question], i) => <button key={name} title={question} aria-pressed={i === choice} onClick={() => setChoice(i)}>{name}</button>)}
    </div>
  </>
}

const demos = {
  launch: { title: 'Booking app', icon: FiCalendar, component: Booking },
  fix: { title: 'Resumable upload', icon: FiUploadCloud, component: Upload },
  automate: { title: 'Invoice export', icon: FiFileText, component: ExportInvoices },
  support: { title: 'Atlas Home', icon: FiMessageCircle, component: Support },
}

export function ServiceDemo({ scene }: { scene: keyof typeof demos }) {
  const { title, icon: Icon, component: Demo } = demos[scene]
  return <div className="service-preview">
    <div className="try-card try-enter" key={scene} role="group" aria-label={title + ' demo'}>
      <div className="try-header"><Icon />{title}<span>Demo</span></div>
      <Demo />
    </div>
  </div>
}
