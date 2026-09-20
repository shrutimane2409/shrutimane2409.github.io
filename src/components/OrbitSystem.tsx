import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const nodes = [
  { label: '.NET', x: 18, y: 28, tone: 'cyan' },
  { label: 'AI / LLM', x: 78, y: 18, tone: 'violet' },
  { label: 'EVENTS', x: 84, y: 64, tone: 'rose' },
  { label: 'CLOUD', x: 20, y: 72, tone: 'cyan' },
  { label: 'DATA', x: 50, y: 84, tone: 'violet' },
]

export function OrbitSystem() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!root.current) return
    const el = root.current
    const cleanup: (() => void)[] = []

    const rings = el.querySelectorAll('.orbit-ring')
    rings.forEach((ring, i) => {
      const tween = gsap.to(ring, {
        rotation: i % 2 === 0 ? 360 : -360,
        duration: 22 + i * 7,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      })
      cleanup.push(() => tween.kill())
    })

    const nodesEls = el.querySelectorAll('.orbit-node')
    const floatTween = gsap.to(nodesEls, {
      y: '+=5',
      duration: 2.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.22,
    })
    cleanup.push(() => floatTween.kill())

    const onMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      gsap.to(el, { '--mx': `${x * 18}px`, '--my': `${y * 14}px`, duration: 0.7, ease: 'power3.out' })
    }
    window.addEventListener('mousemove', onMove)
    cleanup.push(() => window.removeEventListener('mousemove', onMove))

    return () => cleanup.forEach((fn) => fn())
  }, [])

  return (
    <div ref={root} className="orbit-system" aria-label="Interactive system architecture visual">
      <div className="orbit-system__stars" />
      <div className="orbit-system__halo" />

      <svg className="orbit-system__svg" viewBox="0 0 600 600" aria-hidden="true">
        <defs>
          <linearGradient id="orbitCyan" x1="0" x2="1">
            <stop offset="0" stopColor="#5DE7FF" stopOpacity="0.05" />
            <stop offset="0.5" stopColor="#5DE7FF" stopOpacity="0.8" />
            <stop offset="1" stopColor="#5DE7FF" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="orbitViolet" x1="0" x2="1">
            <stop offset="0" stopColor="#A78BFA" stopOpacity="0.04" />
            <stop offset="0.5" stopColor="#A78BFA" stopOpacity="0.65" />
            <stop offset="1" stopColor="#A78BFA" stopOpacity="0.04" />
          </linearGradient>
          <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <ellipse className="orbit-ring" cx="300" cy="300" rx="250" ry="112" fill="none" stroke="url(#orbitCyan)" strokeWidth="1.2" />
        <ellipse className="orbit-ring" cx="300" cy="300" rx="210" ry="165" fill="none" stroke="url(#orbitViolet)" strokeWidth="1" transform="rotate(54 300 300)" />
        <ellipse className="orbit-ring" cx="300" cy="300" rx="185" ry="95" fill="none" stroke="rgba(255,122,144,.28)" strokeWidth="1" transform="rotate(-28 300 300)" />

        <path d="M95 165 C210 75 400 75 505 180" fill="none" stroke="rgba(255,255,255,.09)" strokeDasharray="2 10" />
        <path d="M90 430 C220 520 420 520 510 405" fill="none" stroke="rgba(255,255,255,.07)" strokeDasharray="2 12" />

        <circle cx="300" cy="300" r="118" fill="rgba(7,10,18,.62)" stroke="rgba(255,255,255,.12)" />
        <circle cx="300" cy="300" r="91" fill="rgba(10,16,28,.82)" stroke="rgba(93,231,255,.28)" />
        <circle cx="300" cy="300" r="68" fill="rgba(15,23,42,.85)" stroke="rgba(167,139,250,.22)" />

        <g filter="url(#softGlow)">
          <circle cx="300" cy="300" r="6" fill="#5DE7FF" />
          <circle cx="300" cy="300" r="16" fill="none" stroke="#5DE7FF" strokeOpacity=".22" />
        </g>

        {nodes.map((node) => (
          <g key={node.label} className="orbit-node" transform={`translate(${node.x * 6} ${node.y * 6})`}>
            <circle r="4" fill={node.tone === 'cyan' ? '#5DE7FF' : node.tone === 'violet' ? '#A78BFA' : '#FF7A90'} />
            <circle r="10" fill="none" stroke="rgba(255,255,255,.16)" />
          </g>
        ))}
      </svg>

      <div className="orbit-system__core">
        <span className="orbit-system__core-kicker">SYSTEM / 04</span>
        <strong>SHRUTI</strong>
        <span>BUILD · SCALE · OBSERVE</span>
      </div>

      {nodes.map((node) => (
        <div
          key={node.label}
          className={`orbit-system__label orbit-system__label--${node.tone}`}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          <i /> {node.label}
        </div>
      ))}

      <div className="orbit-system__readout">
        <span>ARCHITECTURE</span>
        <span>API → EVENTS → DATA → AI</span>
      </div>
    </div>
  )
}
