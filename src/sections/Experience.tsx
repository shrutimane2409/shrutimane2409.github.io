import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { experience, education, certifications, type ExperienceRole } from '../data/content'
import { SectionIntro } from './About'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Experience() {
  const railRef = useRef<HTMLDivElement>(null)
  const [fill, setFill] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      setFill(100)
      return
    }
    const onScroll = () => {
      const el = railRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const total = rect.height
      const visible = Math.min(vh * 0.75, Math.max(0, vh * 0.75 - rect.top))
      setFill(Math.max(0, Math.min(100, (visible / total) * 100)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reducedMotion])

  return (
    <section id="experience" className="border-b border-line py-20 md:py-28">
      <div className="container-edge">
        <SectionIntro label="03 / Career" title="Where I've worked and studied." />

        <div className="relative mt-14 pl-8 md:pl-10" ref={railRef}>
          <div className="absolute left-0 top-1 h-[calc(100%-0.25rem)] w-px bg-line-strong" />
          <div
            className="absolute left-0 top-1 w-px bg-accent transition-[height] duration-150 ease-linear"
            style={{ height: `${fill}%` }}
          />

          <div className="space-y-14">
            {experience.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-line pt-12 md:grid-cols-2">
          <div>
            <p className="label mb-4">Education</p>
            <div className="space-y-6">
              {education.map((e) => (
                <div key={e.school}>
                  <p className="font-display text-[15px] font-bold text-ink">{e.school}</p>
                  <p className="mt-1 text-[13.5px] text-muted">{e.degree}</p>
                  <p className="mt-1 font-mono text-[11.5px] text-muted-2">
                    {e.dates} - {e.location}
                    {e.extra ? ` - ${e.extra}` : ''}
                  </p>
                  {e.coursework && (
                    <p className="mt-2 text-[11.5px] leading-relaxed text-muted-2">Coursework: {e.coursework.join(', ')}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="label mb-4">Certifications</p>
            <ul className="space-y-2">
              {certifications.map((c) => (
                <li key={c} className="text-[13.5px] text-muted">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function JobCard({ job }: { job: ExperienceRole }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <span className="absolute -left-8 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full bg-accent md:-left-10" />

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-ink md:text-2xl">{job.company}</h3>
        <span className="font-mono text-[11.5px] text-muted-2">{job.dates}</span>
      </div>
      <p className="mt-1 font-mono text-[12.5px] text-accent">
        {job.title} / {job.focus}
      </p>
      <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted">{job.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {job.whatIWorkedOn.map((h) => (
          <span key={h} className="rounded-[2px] border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
            {h}
          </span>
        ))}
      </div>

      <button
        data-cursor-hover
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-5 inline-flex items-center gap-1.5 font-mono text-[12px] text-ink transition-colors duration-200 hover:text-accent"
      >
        {open ? 'Hide details' : 'See the full details'}
        <ChevronDown size={13} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <ul className="mt-4 max-w-2xl list-inside list-disc space-y-2 border-t border-line pt-4 text-[13.5px] leading-relaxed text-muted">
            {job.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
