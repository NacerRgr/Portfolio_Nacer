import './HeroWorkflow.css'

const stages = [
  { label: 'Idea', start: 0, caption: 'Can we skip the data entry?' },
  { label: 'Build', start: 22, caption: 'Start with a supplier invoice.' },
  { label: 'Launch', start: 44, caption: 'One click fills in the details.' },
  { label: 'Impact', start: 71, caption: 'See how many invoices went through.' },
]

// Seek the existing CSS animations together, keeping the loop in sync.
function jumpToStage(button: HTMLButtonElement, start: number) {
  const figure = button.closest('figure')!
  for (const animation of figure.getAnimations({ subtree: true })) {
    const duration = animation.effect?.getTiming().duration
    if (typeof duration === 'number') animation.currentTime = duration * (start + 2) / 100
  }
}
const fields = [['Supplier', 'Cedar Co.'], ['Invoice', '#1042'], ['Total', '€840.00']]
const week = [4, 9, 8, 15, 24]

function Invoice() {
  return <g>
    <rect x="50" y="89" width="172" height="152" rx="10" fill="#eff3fc" />
    <g transform="rotate(-5 136 166)">
      <rect x="83" y="105" width="115" height="126" rx="5" fill="#dce4f7" />
      <rect x="79" y="100" width="115" height="126" rx="5" fill="white" stroke="#d7dfee" />
      <path d="M92 124l7-13 7 13z" fill="currentColor" />
      <text x="111" y="124" fontSize="14" fontWeight="700">Cedar Co.</text>
      <text x="92" y="147" fontSize="13">Invoice #1042</text>
      <path d="M93 161h48m20 0h18m-86 10h34m34 0h18m-86 15h86" stroke="#c7d0e0" strokeWidth="3" strokeLinecap="round" />
      <text x="180" y="210" fontWeight="700" fontSize="16" textAnchor="end">€840.00</text>
    </g>
    <g className="hf-scan">
      <rect x="57" y="68" width="158" height="28" fill="url(#hf-light)" />
      <path d="M58 96h156" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </g>
    {fields.map(([label, value], i) => <g key={label} transform={`translate(246 ${105 + 51 * i})`}>
      <text fill="#5b667b" fontSize="14">{label}</text>
      <rect x="0" y="10" width={90 - i * 10} height="11" rx="5" fill="#e9edf5" />
      <g className={`hf-field hf-field-${i}`}>
        <rect y="4" width="100" height="23" fill="white" />
        <text y="23" fontWeight="650" fontSize="19">{value}</text>
        <circle cx="168" cy="10" r="11" fill="#dcf6ec" />
        <path d="M163 10l3 3 6-7" stroke="#007950" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </g>)}
  </g>
}

function Results() {
  return <g className="hf-results">
    <text x="56" y="110" fontSize="16" fontWeight="600">Invoices processed</text>
    <text x="56" y="168" fontSize="50" fontWeight="650" letterSpacing="-2">24</text>
    <text x="56" y="192" fontSize="15" fill="#53617b">on Friday</text>
    <text x="56" y="232" fontSize="13" fill="#53617b">Demo data</text>
    <path d="M207 109h220m-220 51h220m-220 51h220" stroke="#e6ebf4" strokeDasharray="4 4" />
    {week.map((count, i) => <g key={i} transform={`translate(${214 + i * 44} 211)`}>
      <rect className="hf-bar" y={-count * 4.25} width="29" height={count * 4.25} rx="5"
        fill={i === 4 ? 'currentColor' : '#bfd1ff'} style={{ animationDelay: i * 0.095 + 's' }} />
      <text x="14" y="22" textAnchor="middle" fill="#53617b" fontSize="14">{'MTWTF'[i]}</text>
    </g>)}
  </g>
}

export function HeroWorkflow() {
  return <figure className="hero-flow">
    <svg role="img" aria-label="Invoice automation demo. A sketch becomes an app that reads a supplier invoice and tracks processed invoices." viewBox="0 0 480 310">
      <defs>
        <linearGradient id="hf-light" x2="0" y2="1">
          <stop stopColor="#245bff" stopOpacity="0" /><stop offset="1" stopColor="#245bff" stopOpacity=".25" />
        </linearGradient>
        <pattern id="hf-grid" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r=".9" fill="#d6e0f6" />
        </pattern>
      </defs>
      <image href="/zellige-corner.svg" x="336" width="144" height="144" />
      <image href="/zellige-corner.svg" y="132" width="144" height="144" />
      <rect className="hf-paper" x="31" y="16" width="418" height="242" rx="17" fill="white" stroke="#dce2ed" />
      <g className="hf-sketch">
        <rect x="32" y="17" width="416" height="240" rx="16" fill="url(#hf-grid)" />
        <g fill="none" stroke="#4565b1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M51 34l22 1-1 22-21-1zM86 46q52-3 104-1M335 32q49-2 94 0l-2 29-93-1zM42 75q172-3 393 0" />
          <path className="hf-pencil" pathLength="1" d="M52 91q82-3 170 0l-2 149-169-1zM82 106l108-6 7 120-111 6zM98 125l66-4m-65 19 75-4m-74 19 40-2m-36 45 70-3" />
          <path className="hf-lines" pathLength="1" d="M249 108l73-2m-73 19 127-1m-127 36 58-2m-58 20 110-2m-110 35 46-1m-46 17 95-1M403 118a10 10 0 1 0 20 0 10 10 0 1 0-20 0M403 169a10 10 0 1 0 20 0 10 10 0 1 0-20 0M403 220a10 10 0 1 0 20 0 10 10 0 1 0-20 0" />
        </g>
      </g>
      <g className="hf-app">
        <rect x="50" y="31" width="31" height="31" rx="8" fill="currentColor" />
        <image x="56" y="37" width="19" height="19" href="/nstudio-monogram.svg" />
        <text x="92" y="53" fontSize="19" fontWeight="670" letterSpacing="-.6">Invoice inbox</text>
        <path d="M32 76h416" stroke="#e4e9f2" />
        <g className="hf-action">
          <rect x="310" y="29" width="120" height="35" rx="9" fill="currentColor" />
          <text x="370" y="52" textAnchor="middle" fontSize="16" fill="white" fontWeight="600">Run import</text>
        </g>
        <g className="hf-done">
          <circle cx="363" cy="47" r="4" fill="#00855b" />
          <text x="375" y="52" fill="#007950" fontSize="16" fontWeight="600">Saved</text>
        </g>
        <g className="hf-invoice"><Invoice /></g>
        <Results />
        <path className="hf-pointer" d="M392 54l5 26 6-7 6 11 6-3-7-11 10-1Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
      </g>
      {stages.map(({ caption }, i) =>
        <text key={caption} className={`hf-caption hf-step-${i}`} x="240" y="294" textAnchor="middle" fontSize="20" fontWeight="600" letterSpacing="-.6">{caption}</text>)}
    </svg>
    <ol className="workflow-bar" aria-label="Invoice demo stages">
      {stages.map(({ label, start }) => <li key={label}>
        <button type="button" onClick={event => jumpToStage(event.currentTarget, start)}>
          {label}
        </button>
        <span>{label}</span>
      </li>)}
    </ol>
  </figure>
}
