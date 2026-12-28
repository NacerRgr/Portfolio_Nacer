import { useState } from 'react'
import './HeroWorkflow.css'

const stages = ['Idea', 'Build', 'Launch', 'Impact']

export function HeroWorkflow() {
  const [run, setRun] = useState(0)

  return <figure className="hero-flow" onAnimationIteration={event => {
    if (event.target === event.currentTarget) setRun(n => n + 1)
  }}>
    <svg key={run} aria-label="Your idea becomes a working product. Once it’s live, automation takes routine tasks off your team’s plate." role="img" viewBox="0 0 480 310">
      <image href="/zellige-corner.svg" x="333" y="4" width="144" height="144" />
      <image href="/zellige-corner.svg" x="3" y="114" width="144" height="144" />

      <g className="idea-scene" stroke="currentColor" fill="none" strokeWidth="5" strokeLinecap="round">
        <circle cx="240" cy="127" r="95" fill="#f3f6ff" stroke="none"/>
        <path className="bulb" pathLength="1" d="M225 168C225 147 200 145 200 114a40 40 0 0 1 80 0C280 145 255 147 255 168Z M226 180h28 M234 192h12"/>
        <path className="rays" d="M240 48v10 M187 63l8 9 M285 72l8-9 M174 114h10 M296 114h10" />
        <path strokeWidth="3" d="M240 166v-42l-12-12 12 12 12-12" />
      </g>

      <g className="product-scene">
        <rect x="57" y="32" width="366" height="212" rx="16" stroke="#d3dcef" fill="white" />
        <g className="sketch" fill="none" stroke="#8da5da" strokeWidth="2" strokeDasharray="5 5">
          <rect x="76" y="49" width="87" height="22" rx="4"/>
          <rect x="76" y="103" width="187" height="118" rx="8"/>
          <path d="M76 103l187 118M76 221l187-118 M285 110h108 M285 144h108 M285 178h108 M285 212h108" />
        </g>
        <g className="interface">
          <rect x="76" y="48" width="28" height="28" rx="14" fill="currentColor"/>
          <image href="/nstudio-monogram.svg" x="82" y="54" width="16" height="16" />
          <path d="M118 62h60 M201 62h27" stroke="#dce4f7" strokeWidth="7" strokeLinecap="round"/>
          <path d="M57 89h366" stroke="#e4e9f2"/>
          <g className="launch-button">
            <rect x="305" y="45" width="99" height="34" fill="currentColor" rx="17"/>
            <text x="354" y="68" textAnchor="middle" fill="white" fontWeight="550">Launch ↑</text>
          </g>
          <g className="live-badge">
            <rect x="305" y="45" width="99" height="34" fill="#e1f7ee" rx="17"/>
            <circle cx="331" cy="62" r="4" fill="#08794d"/>
            <text x="344" y="68" fontWeight="600" fill="#08794d">Live</text>
          </g>
          <rect x="76" y="106" width="168" height="118" rx="10" fill="#eff4ff" />
          <circle cx="160" cy="165" r="37" fill="white" stroke="#ccdbff" strokeWidth="6"/>
          <circle className="clock-arc" cx="160" cy="165" r="37" pathLength="1" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" transform="rotate(-90 160 165)"/>
          <path className="clock-hand" d="M160 143v22l14 8" stroke="#17254c" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          {[124,165,206].map((y,i) => <g key={y} transform={`translate(274 ${y})`}>
            <circle r="11" fill="#ebeff6"/>
            <path d={`M24 0h${[95,70,83][i]}`} stroke="#dce4f7" strokeWidth="9" strokeLinecap="round"/>
            <g className="complete-task" style={{animationDelay: (3.45 + i * .29) + 's'}}>
              <circle r="11" fill="currentColor"/>
              <path d="M-5 0l3 3 7-7" stroke="white" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
            </g>
          </g>)}
          <path className="launch-cursor" d="M379 68l4 24 6-7 6 10 5-3-6-10 9-1Z" stroke="white" strokeWidth="2" fill="#17191f"/>
        </g>
      </g>

      <g textAnchor="middle" fontSize="22" fontWeight="600" letterSpacing="-.7" fill="#17191f">
        <text className="caption idea-caption" x="240" y="284">Start with your idea.</text>
        <text className="caption build-caption" x="240" y="284">Build a working product.</text>
        <text className="caption launch-caption" x="240" y="284">Put it in people’s hands.</text>
        <text className="impact-caption" x="240" y="284">Less manual work. More time.</text>
      </g>
    </svg>
    <div className="workflow-bar floating-pill">
      <ol key={run} aria-label="Project stages">
        {stages.map(label => <li key={label}>{label}</li>)}
      </ol>
    </div>
  </figure>
}
