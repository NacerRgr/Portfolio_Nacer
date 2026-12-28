import { projectCopy } from '../data/portfolio'
import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiCalendar, FiGitBranch, FiPause, FiPlay } from 'react-icons/fi'
import { SiReact, SiSpringboot, SiDocker, SiNextdotjs, SiSupabase } from 'react-icons/si'
import type { Panel } from './Consulting'
import dashboard from '../assets/projects/docomptia/01-dashboard.png'
import approvals from '../assets/projects/docomptia/04-approvals.png'
import exportsScreen from '../assets/projects/docomptia/06-exports.png'
import './Work.css'

const stackIcons = { React: SiReact, 'Spring Boot': SiSpringboot, Docker: SiDocker, 'Next.js': SiNextdotjs, Supabase: SiSupabase, n8n: FiGitBranch }
const galleries = {
  story: [[dashboard, 'Invoice dashboard'], [approvals, 'Review and approval'], [exportsScreen, 'Accounting exports']],
  demo: [['/work/atlas.png', 'Agent takeover']],
} as const
const projects = projectCopy.map(project => ({
  ...project,
  stack: project.stack.map(name => [stackIcons[name], name] as const),
  screens: galleries[project.panel],
}))

type Project = typeof projects[number]
type Open = (panel: Panel) => void

function Thumbnail({ project }: { project: Project }) {
  const story = project.panel === 'story'
  const src = project.screens[0][0]
  return <span className="work-cover" aria-hidden="true">
    <span className="cover-logo" style={{ backgroundImage: 'url(' + src + ')' }} />
    <span className="cover-summary">{story ? 'Invoice automation' : 'Multilingual WhatsApp support'}</span>
    <FiArrowUpRight />
    <img className="cover-screen" src={src} loading="lazy" alt="" />
    <span className="cover-detail"><img src={src} loading="lazy" alt="" /></span>
  </span>
}

function Preview({ project, open }: { project: Project, open: Open }) {
  const swipeStart = useRef<number | null>(null)
  const swiped = useRef(false)
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState<'cover' | 'hover' | 'play' | 'paused'>('cover')
  const touch = useRef(false)
  const playing = mode === 'hover' || mode === 'play'
  const covered = mode === 'cover'
  const [index, select] = useState(0)
  const { screens, name, panel } = project

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .35), { threshold: .35 })
    observer.observe(frame.current!)
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setMode('cover')
    motion.addEventListener('change', update)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    const player = video.current
    if (!visible || !playing) return
    if (player) {
      player.play().catch(error => { if (error.name !== 'AbortError') setMode('paused') })
      return () => player.pause()
    }
    const timer = window.setInterval(() => select(i => (i + 1) % screens.length), 3600)
    return () => window.clearInterval(timer)
  }, [visible, playing, screens])

  return <div ref={frame} className={'work-preview preview-' + panel} data-covered={covered}
    onPointerLeave={() => setMode(current => current === 'hover' ? 'cover' : current)}>
    <button className="work-screen" aria-label={'Open ' + name}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse' && covered && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setMode('hover')
        }
      }}
      onPointerDown={event => {
        touch.current = event.pointerType === 'touch'
        swiped.current = false
        swipeStart.current = event.pointerType === 'touch' && screens.length > 1 ? event.clientX : null
      }}
      onPointerCancel={() => { swipeStart.current = null }}
      onPointerUp={event => {
        if (swipeStart.current === null) return
        const delta = event.clientX - swipeStart.current
        swipeStart.current = null
        if (Math.abs(delta) < 40) return
        swiped.current = true
        setMode('paused')
        select(i => (i + (delta < 0 ? 1 : -1) + screens.length) % screens.length)
      }}
      onClick={event => {
        if (swiped.current && event.detail !== 0) return
        if (touch.current && event.detail !== 0 && covered) {
          setMode('play')
          return
        }
        setMode('cover')
        open(panel)
      }}>
      <Thumbnail project={project} />
      <span className="window-title">
        <i />
        {panel === 'story' ? (
          <span className="docomptia-wordmark" style={{ backgroundImage: 'url(' + dashboard + ')' }} />
        ) : (
          <span className="project-brand">
            <img src="/work/atlas-icon.svg" alt="" />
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
      <button className="preview-toggle" aria-label={(playing ? 'Pause ' : 'Play ') + name + ' preview'}
        onClick={() => setMode(playing ? 'paused' : 'play')}>
        {playing ? <FiPause /> : <FiPlay />}
        {covered ? 'Play preview' : screens[index][1]}
      </button>
      {screens.length > 1 && <div>{screens.map(([src, label], i) =>
        <button key={src} aria-label={label} aria-pressed={!covered && i === index} onClick={() => { select(i); setMode('paused') }} />)}</div>}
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
