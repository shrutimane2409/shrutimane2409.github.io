import { useState, type ReactNode } from 'react'
import { experience, education, certifications, type ExperienceRole } from '../data/content'
import { SectionIntro } from './About'

const CYAN = 'var(--tone-cyan)'
const VIOLET = 'var(--tone-violet)'

export function Experience() {
  return (
    <section id="experience" className="border-b border-line py-20 md:py-28">
      <div className="container-edge">
        <SectionIntro
          label="05 / Career"
          title="Experience & education."
          body="Three years in industry, from enterprise software at Capgemini to performance work at Amla Commerce, and now an MSc in Dublin."
        />

        <GroupLabel>Professional experience</GroupLabel>
        <Timeline tone={CYAN}>
          {experience.map((job) => (
            <JobEntry key={job.id} job={job} />
          ))}
        </Timeline>

        <GroupLabel>Education</GroupLabel>
        <Timeline tone={VIOLET}>
          {education.map((e) => (
            <li key={e.school} className="relative">
              <Dot tone={VIOLET} />
              <EntryHead title={e.title} when={e.when} />
              <p className="mt-2 text-[15px]" style={{ color: 'var(--tone-violet-soft)' }}>
                {e.sub}
              </p>
              {e.coursework && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Coursework">
                  {e.coursework.map((c) => (
                    <li
                      key={c}
                      className="rounded-[6px] border px-3 py-1.5 text-[13px] text-ink/90"
                      style={{ borderColor: 'color-mix(in srgb, var(--tone-violet) 35%, transparent)' }}
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </Timeline>

        <p className="mt-10 pl-10 text-[14px] leading-relaxed text-muted md:pl-12">
          <span className="mr-3 font-semibold text-ink">Certifications</span>
          {certifications.join(' · ')}
        </p>
      </div>
    </section>
  )
}

function GroupLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mt-14 mb-8 flex items-center gap-4">
      <p className="label whitespace-nowrap">{children}</p>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
    </div>
  )
}

function Timeline({ tone, children }: { tone: string; children: ReactNode }) {
  return (
    <div className="relative pl-10 md:pl-12">
      <span
        className="absolute bottom-6 left-[11px] top-3 w-px"
        style={{ background: `linear-gradient(to bottom, ${tone}, color-mix(in srgb, ${tone} 10%, transparent))` }}
        aria-hidden="true"
      />
      <ol className="space-y-12">{children}</ol>
    </div>
  )
}

function Dot({ tone }: { tone: string }) {
  return (
    <span
      className="absolute -left-10 top-1.5 h-[22px] w-[22px] rounded-full border-[3px] bg-bg md:-left-12"
      style={{ borderColor: tone, boxShadow: `0 0 12px color-mix(in srgb, ${tone} 55%, transparent)` }}
      aria-hidden="true"
    />
  )
}

function EntryHead({ title, when }: { title: string; when: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h3 className="text-[19px] font-semibold tracking-tight text-ink md:text-[22px]">{title}</h3>
      <span className="font-mono text-[13px] text-muted">{when.replace(' - ', ' – ')}</span>
    </div>
  )
}

function JobEntry({ job }: { job: ExperienceRole }) {
  const [open, setOpen] = useState(false)
  const detailsId = `role-${job.id}-details`

  return (
    <li className="relative">
      <Dot tone={CYAN} />
      <EntryHead title={`${job.displayTitle} · ${job.company}`} when={job.dates.replace('-', '–')} />
      <p className="mt-2 text-[15px]" style={{ color: CYAN }}>
        {job.headline}
      </p>
      <p className="mt-3 max-w-[64rem] text-[15px] leading-relaxed text-muted">{job.short}</p>

      <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Key results">
        {job.metrics.map((m) => (
          <li key={m.label} className="rounded-[6px] border border-line-strong px-4 py-2 font-mono text-[13px] text-ink">
            <span className="font-semibold" style={{ color: CYAN }}>
              {m.value}
            </span>{' '}
            {m.label}
          </li>
        ))}
      </ul>

      <button
        type="button"
        data-cursor-hover
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={detailsId}
        className="mt-5 font-mono text-[13px] tracking-wide transition-opacity hover:opacity-80"
        style={{ color: CYAN }}
      >
        {open ? 'Hide role details ↑' : 'View role details ↓'}
      </button>

      <div id={detailsId} hidden={!open}>
        <ul className="mt-4 max-w-[64rem] list-disc space-y-2 border-t border-line pt-4 pl-5 text-[14px] leading-relaxed text-muted marker:text-accent">
          {job.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="What I worked on">
          {job.whatIWorkedOn.map((h) => (
            <li key={h} className="rounded-[4px] border border-line px-2.5 py-1 font-mono text-[11.5px] text-muted">
              {h}
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}
