import { useId, useState, type CSSProperties } from 'react'
import './ZelligeMark.css'

const mark = 'M0 100V0H39L75 36V0H100V100H61L25 64V100Z M50 30L44.142 35.858H35.858V44.142L30 50L35.858 55.858V64.142H44.142L50 70L55.858 64.142H64.142V55.858L70 50L64.142 44.142V35.858H55.858Z'

// Stars sit at the centers of 20-unit squares. The second shape fills the gaps at their corners.
const star = 'M0 -10 L2.929 -7.071 H7.071 V-2.929 L10 0 7.071 2.929 V7.071 H2.929 L0 10 -2.929 7.071 H-7.071 V2.929 L-10 0 -7.071 -2.929 V-7.071 H-2.929Z'
const join = 'M0 -10 L2.929 -7.071 V-2.929 H7.071 L10 0 7.071 2.929 H2.929 V7.071 L0 10 -2.929 7.071 V2.929 H-7.071 L-10 0 -7.071 -2.929 H-2.929 V-7.071Z'

function grid(count: number, offset: number, path: string) {
  return Array.from({ length: count ** 2 }, (_, index) => {
    const x = offset + (index % count) * 20
    const y = offset + Math.floor(index / count) * 20
    const style = {
      '--dx': (x - 50) * 0.32 + 'px',
      '--dy': (y - 50) * 0.32 + 'px',
      '--turn': path === star ? '32deg' : '-32deg',
      animationDelay: 4 * (x + 100 - y) + (path === star ? 0 : 160) + 'ms',
    } as CSSProperties
    return { x, y, path, style }
  })
}
const tiles = [...grid(5, 10, star), ...grid(6, 0, join)]

export function ZelligeMark() {
  const id = useId()
  const [replay, setReplay] = useState(0)
  return <div className="zellige">
    <svg key={replay} aria-hidden="true" viewBox="0 0 460 420">
      <image href="/zellige-corner.svg" x="266" y="14" width="168" height="168" />
      <image href="/zellige-corner.svg" x="26" y="238" width="168" height="168" opacity=".7" />
      <g transform="translate(85 65) scale(2.9)">
        <defs><clipPath id={id}><path d={mark} clipRule="evenodd" /></clipPath></defs>
        <g className="mosaic">
          {tiles.map(({ x, y, path, style }) =>
            <g key={x + '-' + y} className="tile" style={style}>
              <g clipPath={`url(#${id})`}>
                <path d={path} transform={`translate(${x} ${y})`} fill={path === star ? 'var(--blue)' : '#7395ef'} />
              </g>
            </g>
          )}
        </g>
        <path className="monogram" d={mark} fill="var(--blue)" fillRule="evenodd" />
      </g>
    </svg>
    <button type="button" aria-label="Replay NStudio animation" onClick={() => setReplay(n => n + 1)}>
      <span aria-hidden="true">↻</span> Replay
    </button>
  </div>
}
