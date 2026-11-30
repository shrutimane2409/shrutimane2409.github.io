import { ArrowUpRight, GitMerge } from 'lucide-react'
import { openSource } from '../data/content'
import { SectionIntro } from './About'

export function OpenSource() {
  return (
    <section id="opensource" className="border-b border-line py-20 md:py-28">
      <div className="container-edge">
        <SectionIntro
          label="03 / Open source"
          title="Fixes merged upstream."
          body="Small, reviewed changes to widely used projects - working through maintainers' review, CI and contribution rules."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {openSource.map((c) => (
            <li key={c.id}>
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="group flex h-full flex-col border border-line bg-bg-raised p-6 transition-colors duration-200 hover:border-accent md:p-7"
                style={{ boxShadow: 'inset 0 2px 0 0 var(--color-accent)' }}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-lg font-extrabold uppercase tracking-tight text-ink">
                    {c.project}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[11px]"
                    style={{ color: 'var(--tone-green)', borderColor: 'color-mix(in srgb, var(--tone-green) 45%, transparent)' }}
                  >
                    <GitMerge size={12} aria-hidden="true" /> {c.merged}
                  </span>
                </div>

                <p className="mt-4 font-mono text-[12.5px] leading-relaxed text-ink">
                  <span className="text-accent">PR {c.pr}</span> - {c.title}
                </p>

                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted">{c.summary}</p>

                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[12px] text-muted transition-colors group-hover:text-accent">
                  View pull request ({c.lang}) <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
