import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiCalendar, FiGitBranch, FiPause, FiPlay } from 'react-icons/fi'
import { SiReact, SiSpringboot, SiDocker, SiNextdotjs, SiSupabase, SiJenkins } from 'react-icons/si'
import type { Panel } from './Consulting'
import dashboard from '../assets/projects/docomptia/01-dashboard.png'
import approvals from '../assets/projects/docomptia/04-approvals.png'
import exportsScreen from '../assets/projects/docomptia/06-exports.png'
import config from '../assets/projects/stm/03-job-config.jpg'
import jobs from '../assets/projects/stm/09-job-triggered.jpg'
import report from '../assets/projects/stm/10-report-ready.jpg'
import './Work.css'

const projects = [
  {
    name: 'Docomptia', label: 'BrainUp · Client project', panel: 'story',
    title: 'From invoice to accounting export, without retyping.',
    text: 'BrainUp needed a way to process supplier invoices. I built a workspace that reads each document, flags entries for review and prepares the accounting export.',
    stack: [[SiReact, 'React'], [SiSpringboot, 'Spring Boot'], [SiDocker, 'Docker']],
    screens: [[dashboard, 'Invoice dashboard'], [approvals, 'Review and approval'], [exportsScreen, 'Accounting exports']],
  },
  {
    name: 'Atlas Home', label: 'WhatsApp AI · Product demo', panel: 'demo',
    title: 'Support in three languages, in one WhatsApp chat.',
    text: 'Shoppers can check stock and track orders in English, French or Arabic. When they ask for a person, the AI pauses and an agent picks up with the full conversation.',
    stack: [[SiNextdotjs, 'Next.js'], [SiSupabase, 'Supabase'], [FiGitBranch, 'n8n']],
    screens: [['/work/atlas.png', 'Agent takeover']],
  },
  {
    name: 'STMicroelectronics', label: 'Engineering · Internal platform', panel: 'validation',
    title: '75% less time to run validation jobs.',
    text: 'Engineers used to switch between tools to validate a build. I brought job setup, live progress and reports into one interface that multiple teams adopted.',
    stack: [[SiReact, 'React'], [SiSpringboot, 'Spring Boot'], [SiJenkins, 'Jenkins']],
    screens: [[config, 'Configure a job'], [jobs, 'Launch multiple builds'], [report, 'Download the report']],
  },
] as const

type Project = typeof projects[number]
type Open = (panel: Panel) => void

function Preview({ project, open }: { project: Project, open: Open }) {
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [paused, pause] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [index, select] = useState(0)
  const { screens, name, panel } = project

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .35), { threshold: .35 })
    observer.observe(frame.current!)
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => pause(motion.matches)
    motion.addEventListener('change', update)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    const player = video.current
    if (!visible || paused) return
    if (player) {
      player.play().catch(error => { if (error.name !== 'AbortError') pause(true) })
      return () => player.pause()
    }
    const timer = window.setInterval(() => select(i => (i + 1) % screens.length), 3600)
    return () => window.clearInterval(timer)
  }, [visible, paused, screens])

  return <div ref={frame} className={'work-preview preview-' + panel}>
    <button className="work-screen" aria-label={'Open ' + name} onClick={() => open(panel)}>
      <span className="window-title">
        <i />
        {panel === 'story' ? (
          <span className="docomptia-wordmark" style={{ backgroundImage: 'url(' + dashboard + ')' }} />
        ) : (
          <span className="project-brand">
            <img src={panel === 'demo' ? '/work/atlas-icon.svg' : '/brands/st.svg'} alt="" />
            {name}
          </span>
        )}
        <FiArrowUpRight aria-hidden="true" />
      </span>
      <span className="screen-stack">
        {panel === 'demo'
          ? <video ref={video} muted loop playsInline preload="none" poster={screens[0][0]} src="/work/atlas-preview.mp4" />
          : screens.map(([src, alt], i) => <img key={src} src={src} alt={alt} loading="lazy" aria-hidden={i !== index} />)}
      </span>
    </button>
    <div className="preview-controls">
      <button aria-label={(paused ? 'Play ' : 'Pause ') + name + ' preview'} onClick={() => pause(!paused)}>
        {paused ? <FiPlay /> : <FiPause />}
      </button>
      {screens[index][1]}
      {screens.length > 1 && <div>{screens.map(([src, label], i) =>
        <button key={src} aria-label={label} aria-pressed={i === index} onClick={() => { select(i); pause(true) }} />)}</div>}
    </div>
  </div>
}

export function Work({ open }: { open: Open }) {
  return <section className="wrap section" id="work" aria-labelledby="work-title">
    <span className="eyebrow">Selected work</span>
    <h2 id="work-title">Real projects. Real business impact.</h2>
    {projects.map((project, i) => <article className="work-row" key={project.panel}>
      <div>
        <span className="eyebrow">0{i + 1} / {project.label}</span>
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        <div className="work-stack">{project.stack.map(([Icon, text]) =>
          <span key={text}><Icon aria-hidden="true" />{text}</span>)}</div>
        <button className="work-action" onClick={() => open(project.panel)}>
          {project.panel === 'demo' ? 'Watch the 58-second demo' : 'Read the case study'} <FiArrowUpRight />
        </button>
      </div>
      <Preview project={project} open={open} />
    </article>)}
    <div className="work-call">
      <div><h3>Have a similar challenge?</h3><p>Let’s talk through what’s slowing your team down.</p></div>
      <button className="primary" onClick={() => open('booking')}><FiCalendar />Book a free 30-min call</button>
    </div>
  </section>
}
