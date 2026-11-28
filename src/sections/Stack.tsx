import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { stackLanes, toolbox, skillUseLabels, type SkillUse } from '../data/content'
import { SectionIntro } from './About'

function dotClass(u: SkillUse) {
  return u === 'work'
    ? 'inline-block h-2 w-2 shrink-0 rounded-full bg-accent'
    : 'inline-block h-2 w-2 shrink-0 rounded-full border border-accent'
}

export function Stack() {
  return (
    <section id="stack" className="border-b border-line py-20 md:py-28">
      <div className="container-edge">
        <SectionIntro
          label="04 / Stack in practice"
          title="Technologies in context."
          body="How the tools connect to real work - each lane pairs an engineering principle with the project that proves it."
        />

        <div className="mt-12 border-t border-line">
          {stackLanes.map((lane, i) => (
            <div
              key={lane.id}
              className="grid grid-cols-1 gap-5 border-b border-line py-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.35fr)] lg:gap-12"
            >
              {/* lane + principle */}
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-muted-2">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-[15px] font-extrabold uppercase tracking-[0.08em] text-ink">
                    {lane.title}
                  </h3>
                </div>
                <p className="label mt-1.5 pl-[26px] text-[10.5px]">{lane.use}</p>

                <div className="mt-5 pl-[26px]">
                  <p className="text-[16px] font-semibold text-ink">{lane.principle}</p>
                  <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-muted">{lane.body}</p>
                  <a
                    href={lane.proofHref}
                    data-cursor-hover
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.08em] underline-offset-4 hover:underline"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {lane.proof} <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* connected tech chain */}
              <ol
                className="flex flex-wrap items-center gap-x-2.5 gap-y-3 self-center pl-[26px] lg:pl-0"
                aria-label={`${lane.title} technologies, in order`}
              >
                {lane.chain.map((t, j) => (
                  <li key={t} className="flex items-center gap-2.5">
                    {j > 0 && (
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="shrink-0"
                        style={{ color: 'var(--color-accent)' }}
                      />
                    )}
                    <span className="rounded-[4px] border border-line-strong bg-bg-raised px-3 py-2 font-mono text-[12.5px] text-ink">
                      {t}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        {/* rest of the toolbox */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.35fr)] lg:gap-12">
          <div>
            <h3 className="font-display text-[15px] font-extrabold uppercase tracking-[0.08em] text-ink">
              Also in the toolbox
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2" aria-label="Legend">
              {(Object.keys(skillUseLabels) as SkillUse[]).map((u) => (
                <li key={u} className="flex items-center gap-2 font-mono text-[11px] text-muted">
                  <span className={dotClass(u)} aria-hidden="true" />
                  {skillUseLabels[u]}
                </li>
              ))}
            </ul>
          </div>
          <ul className="flex flex-wrap gap-2 self-center">
            {toolbox.map((item) => (
              <li
                key={item.name}
                className="inline-flex items-center gap-2 rounded-[4px] border border-line px-2.5 py-1.5 font-mono text-[11.5px] text-muted"
              >
                {item.use && <span className={dotClass(item.use)} aria-hidden="true" />}
                {item.name}
                {item.use && <span className="sr-only"> ({skillUseLabels[item.use]})</span>}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 text-[13px] text-muted-2">
          No skill ratings - the project and experience sections provide the evidence.
        </p>
      </div>
    </section>
  )
}
