import { useState } from 'react'
import { stackLayers, skillUseLabels, type SkillUse } from '../data/content'
import { SectionIntro } from './About'

function dotClass(u: SkillUse) {
  return u === 'work'
    ? 'inline-block h-2 w-2 shrink-0 rounded-full bg-accent'
    : 'inline-block h-2 w-2 shrink-0 rounded-full border border-accent'
}

export function Stack() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section id="stack" className="border-b border-line py-20 md:py-28">
      <div className="container-edge">
        <SectionIntro label="04 / Stack" title="Tools that power my work." />

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Legend">
          {(Object.keys(skillUseLabels) as SkillUse[]).map((u) => (
            <li key={u} className="flex items-center gap-2 font-mono text-[11.5px] text-muted">
              <span className={dotClass(u)} aria-hidden="true" />
              {skillUseLabels[u]}
            </li>
          ))}
        </ul>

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
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-[2px] border border-line px-2.5 py-1 font-mono text-[11.5px] text-muted"
                  >
                    {item.use && <span className={dotClass(item.use)} aria-hidden="true" />}
                    {item.name}
                    {item.use && <span className="sr-only"> ({skillUseLabels[item.use]})</span>}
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
