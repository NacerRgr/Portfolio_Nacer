import { projectCopy } from '../data/portfolio'
import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiCalendar, FiGitBranch, FiPause, FiPlay, FiMaximize2, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { SiReact, SiSpringboot, SiDocker, SiNextdotjs, SiSupabase } from 'react-icons/si'
import type { Panel } from './Consulting'
import dashboard from '../assets/projects/docomptia/01-dashboard.png'
import approvals from '../assets/projects/docomptia/04-approvals.png'
import exportsScreen from '../assets/projects/docomptia/06-exports.png'
import './Work.css'

const stackIcons = { React: SiReact, 'Spring Boot': SiSpringboot, Docker: SiDocker, 'Next.js': SiNextdotjs, Supabase: SiSupabase, n8n: FiGitBranch }
const slides = [dashboard, approvals, exportsScreen]
const chapters = {
  story: ['Dashboard', 'Approvals', 'Exports'],
  demo: ['Handoff', 'Orders', 'Analytics'],
}
const chapterSeconds = 6
const projects = projectCopy.map(project => ({
  ...project,
  stack: project.stack.map(name => [stackIcons[name], name] as const),
}))

type Project = typeof projects[number]
type Open = (panel: Panel) => void

function Preview({ project, open }: { project: Project, open: Open }) {
  const swipeStart = useRef<number | null>(null)
  const swiped = useRef(false)
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const zoom = useRef<HTMLDialogElement>(null)
  const [visible, setVisible] = useState(false)
  const [paused, pause] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [index, select] = useState(0)
  const { name, panel } = project
  const labels = chapters[panel]
  const playing = visible && !paused

  function visit(next: number) {
    const target = (next + labels.length) % labels.length
    select(target)
    if (video.current) {
      const player = video.current
      if (player.networkState === player.NETWORK_EMPTY) player.load()
      player.currentTime = target * chapterSeconds
    } else {
      pause(true)
    }
  }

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
    if (!playing || !player) return
    player.play().catch(error => { if (error.name !== 'AbortError') pause(true) })
    return () => player.pause()
  }, [playing])

  return <div ref={frame} className={'work-preview preview-' + panel}
    onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      visit(index + (event.key === 'ArrowRight' ? 1 : -1))
    }}>
    <button className="work-screen" aria-label={panel === 'story' ? 'Enlarge Docomptia ' + labels[index] : 'Watch full Atlas Home demo'}
      aria-haspopup="dialog"
      onPointerMove={event => {
        if (event.pointerType !== 'mouse') return
        const screen = event.currentTarget
        const box = screen.getBoundingClientRect()
        const x = (event.clientX - box.left) / box.width - .5
        const y = (event.clientY - box.top) / box.height - .5
        screen.style.setProperty('--tilt-x', -y * 4 + 'deg')
        screen.style.setProperty('--tilt-y', x * 5 + 'deg')
      }}
      onPointerDown={event => {
        swiped.current = false
        swipeStart.current = event.pointerType === 'touch' ? event.clientX : null
      }}
      onPointerCancel={() => { swipeStart.current = null }}
      onPointerUp={event => {
        if (swipeStart.current === null) return
        const delta = event.clientX - swipeStart.current
        swipeStart.current = null
        if (Math.abs(delta) < 40) return
        swiped.current = true
        visit(index + (delta < 0 ? 1 : -1))
      }}
      onClick={event => {
        if (swiped.current && event.detail !== 0) return
        pause(true)
        if (panel === 'story') zoom.current?.showModal()
        else open(panel)
      }}>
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
        {panel === 'story' ? <FiMaximize2 aria-hidden="true" /> : <FiArrowUpRight aria-hidden="true" />}
      </span>
      <span className="screen-stack">
        {panel === 'demo'
          ? <video ref={video} muted loop playsInline preload="none" poster="/work/atlas.png" src="/work/atlas-preview.mp4"
              onTimeUpdate={({ currentTarget }) => {
                const time = currentTarget.currentTime
                select(Math.min(labels.length - 1, Math.floor(time / chapterSeconds)))
                frame.current?.style.setProperty('--played', String(time % chapterSeconds / chapterSeconds))
              }} />
          : slides.map((src, i) => <img key={src} src={src} alt={labels[i]} loading="lazy" aria-hidden={i !== index} />)}
      </span>
    </button>
    <div className="preview-controls" role="group" aria-label={name + ' preview controls'}>
      <button aria-label={(paused ? 'Play ' : 'Pause ') + name + ' preview'} onClick={() => pause(!paused)}>
        {paused ? <FiPlay /> : <FiPause />}
      </button>
      {labels.map((label, i) =>
        <button key={label} aria-pressed={i === index} onClick={() => visit(i)}>
          {label}
          {i === index && <span className="chapter-progress" aria-hidden="true"
            style={{ animationPlayState: playing ? 'running' : 'paused' }}
            onAnimationEnd={() => select((i + 1) % labels.length)} />}
        </button>)}
    </div>
    {panel === 'story' && <dialog ref={zoom} className="work-zoom" aria-label="Docomptia screenshots"
      onClick={event => { if (event.target === event.currentTarget) zoom.current?.close() }}>
      <div>
        <div className="zoom-controls">
          <button aria-label="Previous screenshot" onClick={() => visit(index - 1)}><FiChevronLeft /></button>
          <button aria-label="Next screenshot" onClick={() => visit(index + 1)}><FiChevronRight /></button>
          <strong aria-live="polite">{labels[index]} · {index + 1}/{labels.length}</strong>
          <button aria-label="Close screenshots" onClick={() => zoom.current?.close()}><FiX /></button>
        </div>
        <img src={slides[index]} alt={'Docomptia ' + labels[index]} />
      </div>
    </dialog>}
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
