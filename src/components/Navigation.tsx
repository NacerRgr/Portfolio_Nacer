import { useEffect, useRef, useState } from 'react'
import { FiCalendar, FiMenu, FiX } from 'react-icons/fi'
import './Navigation.css'

const sections = ['services', 'work', 'process', 'about', 'faq', 'contact']

export function Navigation({ book }: { book: () => void }) {
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState('')
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktop = matchMedia('(min-width: 981px)')
    const collapse = () => setExpanded(false)
    desktop.addEventListener('change', collapse)
    const targets = sections.map(id => document.getElementById(id)!)
    function update() {
      const current = targets.find(target => {
        const { top, bottom } = target.getBoundingClientRect()
        return top <= 115 && bottom > 115
      })
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'contact' : current?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      desktop.removeEventListener('change', collapse)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!expanded) return
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setExpanded(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [expanded])

  return <header className="masthead floating-pill" data-section={active} ref={header} onKeyDown={event => {
    if (event.key === 'Escape' && expanded) {
      setExpanded(false)
      toggle.current?.focus()
    }
  }}>
    <div className="nav-row">
      <a aria-label="NStudio home" href="#main" onClick={() => setExpanded(false)}>
        <img src={active === 'contact' ? '/nstudio-white.svg' : '/nstudio.svg'} width="144" height="28" alt="" />
      </a>
      <button className="menu-toggle" ref={toggle} aria-label={expanded ? 'Close menu' : 'Open menu'}
        aria-controls="sections" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? <FiX /> : <FiMenu />}
      </button>
      <nav id="sections" aria-label="Main" className={expanded ? 'expanded' : ''}>
        {sections.map(id => <a key={id} href={'#' + id}
          aria-current={active === id ? 'location' : undefined}
          onClick={() => setExpanded(false)}>
          {id === 'faq' ? 'FAQ' : id[0].toUpperCase() + id.slice(1)}
        </a>)}
      </nav>
      <button className="primary" onClick={() => { setExpanded(false); book() }}>
        <FiCalendar aria-hidden="true" />Book a free call
      </button>
    </div>
  </header>
}
