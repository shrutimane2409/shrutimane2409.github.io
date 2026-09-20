import { useState } from 'react'
import { stackLayers } from '../data/content'
import { SectionIntro } from './About'

export function Stack() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section id="stack" className="border-b border-line py-20 md:py-28">
      <div className="container-edge">
        <SectionIntro label="04 / Stack" title="Tools that power my work." />

        <div className="mt-14 border-t border-line">
          {stackLayers.map((layer) => (
            <div
              key={layer.id}
              onMouseEnter={() => setHovered(layer.id)}
              onMouseLeave={() => setHovered(null)}
              className={`grid grid-cols-1 gap-2 border-b border-line py-5 transition-colors duration-200 sm:grid-cols-[220px_1fr] sm:items-center sm:gap-6 ${
                hovered === layer.id ? 'bg-bg-raised' : ''
              }`}
            >
              <p className={`font-display text-[15px] font-extrabold uppercase tracking-tight ${hovered === layer.id ? 'text-accent' : 'text-ink'}`}>
                {layer.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <span key={item} className="rounded-[2px] border border-line px-2.5 py-1 font-mono text-[11.5px] text-muted">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
