import { useEffect, useRef, type CSSProperties } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

export interface SchemNode {
  id: string
  x: number
  y: number
  w: number
  h: number
  label: string
  defaultActive?: boolean
}

export interface SchematicProps {
  viewBox: string
  nodes: SchemNode[]
  edgePaths: string[]
  caption?: { left: string; right: string }
  className?: string
  accent?: string
  accentGlow?: string
}

export function Schematic({ viewBox, nodes, edgePaths, caption, className = '', accent, accentGlow }: SchematicProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const svg = svgRef.current
    if (!svg || reducedMotion) return

    const nodeEls = Array.from(svg.querySelectorAll<SVGGElement>('.schem-node'))

    const onMove = (evt: PointerEvent) => {
      const rect = svg.getBoundingClientRect()
      const vb = svg.viewBox.baseVal
      const scaleX = vb.width / rect.width
      const scaleY = vb.height / rect.height
      const x = (evt.clientX - rect.left) * scaleX
      const y = (evt.clientY - rect.top) * scaleY

      for (const el of nodeEls) {
        const rectEl = el.querySelector('rect')
        if (!rectEl) continue
        const bx = parseFloat(rectEl.getAttribute('x') || '0') + parseFloat(rectEl.getAttribute('width') || '0') / 2
        const by = parseFloat(rectEl.getAttribute('y') || '0') + parseFloat(rectEl.getAttribute('height') || '0') / 2
        const dist = Math.hypot(bx - x, by - y)
        el.classList.toggle('active', dist < 70 || el.dataset.defaultActive === 'true')
      }
    }

    const onLeave = () => {
      for (const el of nodeEls) {
        el.classList.toggle('active', el.dataset.defaultActive === 'true')
      }
    }

    svg.addEventListener('pointermove', onMove)
    svg.addEventListener('pointerleave', onLeave)
    return () => {
      svg.removeEventListener('pointermove', onMove)
      svg.removeEventListener('pointerleave', onLeave)
    }
  }, [reducedMotion])

  return (
    <div
      className={`relative ${className}`}
      style={{ '--schem-accent': accent, '--schem-glow': accentGlow } as CSSProperties}
    >
      <svg ref={svgRef} viewBox={viewBox} className="h-full w-full overflow-visible" aria-hidden="true">
        {edgePaths.map((d, i) => (
          <path key={i} className="schem-line flow" d={d} />
        ))}
        {nodes.map((n) => (
          <g key={n.id} className={`schem-node${n.defaultActive ? ' active' : ''}`} data-default-active={n.defaultActive ? 'true' : 'false'}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} />
            <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 3} textAnchor="middle">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      {caption && (
        <div className="mt-3 flex justify-between font-mono text-[10.5px] text-muted-2">
          <span>{caption.left}</span>
          <span>{caption.right}</span>
        </div>
      )}
    </div>
  )
}
