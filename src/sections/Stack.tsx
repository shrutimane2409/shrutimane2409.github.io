import { stackGroups } from '../data/content'
import { SectionIntro } from './About'

export function Stack() {
  return (
    <section id="stack" className="border-b border-line py-20 md:py-28">
      <div className="container-edge">
        <SectionIntro label="04 / Stack" title="Tools I work with." />

        <p className="mt-6 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: 'var(--tone-green)', boxShadow: '0 0 10px color-mix(in srgb, var(--tone-green) 70%, transparent)' }}
            aria-hidden="true"
          />
          Used at work · built in projects
        </p>

        <div className="mt-10 grid gap-5">
          {stackGroups.map((g, i) => (
            <article
              key={g.id}
              aria-labelledby={`stack-${g.id}`}
              className="rounded-[14px] border border-line bg-bg-raised/70 p-5 sm:p-7"
              style={{
                backgroundImage: `radial-gradient(ellipse at 100% 100%, color-mix(in srgb, ${g.tone} 6%, transparent), transparent 55%)`,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-[10px] border font-mono text-[15px]"
                    style={{
                      color: g.tone,
                      borderColor: `color-mix(in srgb, ${g.tone} 40%, transparent)`,
                      background: `color-mix(in srgb, ${g.tone} 8%, transparent)`,
                    }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3
                    id={`stack-${g.id}`}
                    className="font-display text-[16px] font-extrabold uppercase tracking-[0.1em] text-ink sm:text-[18px]"
                  >
                    {g.title}
                  </h3>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-2">{g.scope}</span>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2.5">
                {g.items.map((item, j) => {
                  const anchor = j < g.anchors
                  return (
                    <li
                      key={item}
                      className="rounded-[6px] border px-4 py-2.5 font-mono text-[13px] text-ink"
                      style={
                        anchor
                          ? {
                              borderColor: `color-mix(in srgb, ${g.tone} 45%, transparent)`,
                              background: `color-mix(in srgb, ${g.tone} 10%, var(--color-bg-raised))`,
                            }
                          : { borderColor: 'var(--color-line-strong)', background: 'var(--color-bg-raised)' }
                      }
                    >
                      {item}
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
