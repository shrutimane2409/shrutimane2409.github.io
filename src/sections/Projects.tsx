import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Check, ChevronRight } from 'lucide-react'
import {
  schoolWear,
  contentGen,
  compass,
  settleFlow,
  aiToolkit,
  type CaseStudy,
  type ProjectLink,
} from '../data/content'
import { Schematic } from '../components/Schematic'
import { SectionIntro } from './About'
import { useReducedMotion } from '../hooks/useReducedMotion'
import schoolWearCover from '../assets/covers/schoolwear.webp'
import contentGenCover from '../assets/covers/contentgen.webp'
import compassCover from '../assets/covers/compass.webp'
import settleFlowCover from '../assets/covers/settleflow.webp'
import aiToolkitCover from '../assets/covers/querypilot.webp'
import schoolWearCoverLight from '../assets/covers/light/schoolwear.webp'
import contentGenCoverLight from '../assets/covers/light/contentgen.webp'
import compassCoverLight from '../assets/covers/light/compass.webp'
import settleFlowCoverLight from '../assets/covers/light/settleflow.webp'
import aiToolkitCoverLight from '../assets/covers/light/querypilot.webp'

const ACCENT = 'var(--color-accent)'

interface CardProject {
  id: string
  name: string
  kind: string
  positioning: string
  summary: string
  highlights: string[]
  techShort: string[]
  links: ProjectLink[]
  privateNote?: string
  keyAreas: string[]
  caseStudy?: CaseStudy
}

export function Projects() {
  return (
    <>
      <section id="work" className="border-b border-line py-20 md:py-28">
        <div className="container-edge">
          <SectionIntro
            label="01 / Professional work"
            title="Work I've delivered for real customers."
            body="A global online store I helped make faster and more reliable, and an AI writing tool built into an existing product."
          />
          <div className="mt-12 grid gap-6">
            <ProjectCard
              project={schoolWear}
              cover={schoolWearCover}
              coverLight={schoolWearCoverLight}
              coverAlt="School Wear eCommerce platform illustration"
              visual={<SchoolWearVisual />}
            />
            <ProjectCard
              project={contentGen}
              cover={contentGenCover}
              coverLight={contentGenCoverLight}
              coverAlt="ContentGen generative AI illustration"
              visual={<ContentGenVisual />}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line py-20 md:py-28">
        <div className="container-edge">
          <SectionIntro
            label="02 / Independent engineering"
            title="Projects I've built on my own."
            body="Each one tackles a real problem end to end, with links to try it or read the code."
          />
          <div className="mt-12 grid gap-6">
            <ProjectCard
              project={compass}
              cover={compassCover}
              coverLight={compassCoverLight}
              coverAlt="Compass study-abroad counsellor illustration"
              visual={<CompassVisual />}
            />
            <ProjectCard
              project={settleFlow}
              cover={settleFlowCover}
              coverLight={settleFlowCoverLight}
              coverAlt="SettleFlow event-driven payment illustration"
              visual={<SettleFlowVisual />}
            />
            <ProjectCard
              project={aiToolkit}
              cover={aiToolkitCover}
              coverLight={aiToolkitCoverLight}
              coverAlt="QueryPilot natural language to SQL illustration"
              visual={<QueryPilotVisual />}
              extra={<QueryPilotRoadmap />}
            />
          </div>
        </div>
      </section>
    </>
  )
}

// ----------------------------------------------------------------------------
// Card
// ----------------------------------------------------------------------------

function ProjectCard({
  project,
  cover,
  coverLight,
  coverAlt,
  visual,
  extra,
}: {
  project: CardProject
  cover: string
  coverLight: string
  coverAlt: string
  visual: ReactNode
  extra?: ReactNode
}) {
  const titleId = `pc-${project.id}-title`
  const detailsId = `pc-${project.id}-details`
  const [open, setOpen] = useState(false)

  return (
    <article
      id={`project-${project.id}`}
      aria-labelledby={titleId}
      className="scroll-mt-24 rounded-[14px] border border-line bg-bg-raised/70 p-5 backdrop-blur-[2px] transition-colors duration-300 hover:border-line-strong sm:p-7 lg:p-9"
    >
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-[300px_1fr] lg:gap-9">
        {/* cover thumbnail */}
        <figure className="overflow-hidden rounded-[10px] border border-line lg:self-start">
          {/* one cover per theme; CSS hides the other, and lazy-loading skips the hidden one */}
          <img
            src={cover}
            alt={coverAlt}
            width={1800}
            height={1013}
            loading="lazy"
            decoding="async"
            className="dark-only block h-auto w-full"
          />
          <img
            src={coverLight}
            alt={coverAlt}
            width={1800}
            height={1013}
            loading="lazy"
            decoding="async"
            className="light-only block h-auto w-full"
          />
          <figcaption className="sr-only">Illustration, not a screenshot of the running app</figcaption>
        </figure>

        <div className="min-w-0">
          {/* top line: kind + actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className="rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em]"
              style={{
                color: ACCENT,
                borderColor: 'color-mix(in srgb, var(--color-accent) 30%, transparent)',
                background: 'color-mix(in srgb, var(--color-accent) 7%, transparent)',
              }}
            >
              {project.kind}
            </span>

            {project.links.length > 0 ? (
              <div className="flex flex-wrap gap-2.5" aria-label={`${project.name} links`}>
                {project.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-hover
                    className={
                      l.primary
                        ? 'inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2.5 text-[14px] font-medium text-on-accent transition-colors hover:bg-accent-bright'
                        : 'inline-flex items-center gap-1.5 rounded-md border border-line-strong px-4 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-accent hover:text-accent'
                    }
                  >
                    {l.label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : (
              project.privateNote && (
                <span className="font-mono text-[11px] text-muted-2">{project.privateNote}</span>
              )
            )}
          </div>

          {/* name + tagline */}
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
            <h3 id={titleId} className="font-display text-[1.75rem] font-extrabold tracking-tight text-ink">
              {project.name}
            </h3>
            <p className="text-[15px] leading-snug" style={{ color: 'var(--color-accent-bright)' }}>
              {project.positioning}
            </p>
          </div>

          <p className="mt-3 max-w-[62rem] text-[15.5px] leading-relaxed text-muted">{project.summary}</p>

          {/* highlights */}
          <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
            {project.highlights.map((h) => (
              <li key={h} className="relative pl-5 text-[14px] leading-relaxed text-ink/90">
                <span
                  className="absolute left-0 top-[0.58em] h-[6px] w-[6px] rounded-full"
                  style={{ background: ACCENT }}
                  aria-hidden="true"
                />
                {h}
              </li>
            ))}
          </ul>

          {/* bottom: tech + details toggle */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-line pt-5">
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {project.techShort.map((t) => (
                <li
                  key={t}
                  className="rounded-[4px] border border-line-strong px-2.5 py-1.5 font-mono text-[11.5px] text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
            <button
              type="button"
              data-cursor-hover
              aria-expanded={open}
              aria-controls={detailsId}
              onClick={() => setOpen((o) => !o)}
              className="ml-auto inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-medium transition-colors hover:text-accent"
              style={{ color: open ? ACCENT : 'var(--color-ink)' }}
            >
              <ChevronRight
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
              />
              Engineering details
            </button>
          </div>

          <div id={detailsId} hidden={!open}>
            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <div className="min-w-0">{visual}</div>
              <div className="min-w-0">
                <p className="label mb-3" style={{ color: ACCENT }}>
                  In more detail
                </p>
                <ul className="grid gap-2.5">
                  {project.keyAreas.map((k) => (
                    <li key={k} className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted">
                      <span className="font-mono" style={{ color: ACCENT }}>
                        -
                      </span>
                      {k}
                    </li>
                  ))}
                </ul>
                {extra}
              </div>
            </div>

            {project.caseStudy && <CaseStudyNotes study={project.caseStudy} />}
          </div>
        </div>
      </div>
    </article>
  )
}

function CaseStudyNotes({ study }: { study: CaseStudy }) {
  const cols = [
    { label: 'What I owned', body: study.role },
    { label: 'Key decision & trade-off', body: study.decision },
    { label: 'Failure handling & safety', body: study.safeguard },
  ]

  return (
    <div className="mt-6 rounded-[10px] border border-line">
      <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {cols.map((c) => (
          <div key={c.label} className="p-5">
            <p className="label mb-2.5" style={{ color: ACCENT }}>
              {c.label}
            </p>
            <p className="text-[13.5px] leading-relaxed text-muted">{c.body}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-line p-5">
        <p className="label mb-3" style={{ color: ACCENT }}>
          Evidence
        </p>
        <ul className="flex flex-wrap gap-2">
          {study.evidence.map((e) => (
            <li
              key={e}
              className="rounded-[4px] border px-2.5 py-1.5 font-mono text-[12px] text-ink"
              style={{
                borderColor: 'color-mix(in srgb, var(--color-accent) 35%, transparent)',
                background: 'color-mix(in srgb, var(--color-accent) 6%, transparent)',
              }}
            >
              {e}
            </li>
          ))}
        </ul>
        {study.evidenceNote && (
          <p className="mt-3 text-[12.5px] leading-relaxed text-muted-2">{study.evidenceNote}</p>
        )}
      </div>
    </div>
  )
}

function VisualFrame({
  children,
  caption,
}: {
  children: ReactNode
  caption?: { left: string; right: string }
}) {
  return (
    <div
      className="relative overflow-hidden rounded-[10px] border border-line bg-bg p-5 md:p-6"
      style={{ boxShadow: `inset 0 2px 0 0 ${ACCENT}` }}
    >
      {children}
      {caption && (
        <div className="mt-5 flex justify-between gap-4 font-mono text-[10.5px] text-muted-2">
          <span>{caption.left}</span>
          <span>{caption.right}</span>
        </div>
      )}
    </div>
  )
}

// ----------------------------------------------------------------------------
// Per-project visuals (shown inside "Engineering details")
// ----------------------------------------------------------------------------

function SchoolWearVisual() {
  return (
    <VisualFrame caption={{ left: 'ENTERPRISE DATA FLOW', right: 'B2B / B2C' }}>
      <Schematic
        accent={schoolWear.accent}
        accentGlow={schoolWear.accentGlow}
        viewBox="0 0 460 300"
        nodes={[
          { id: 'catalog', label: 'CATALOG', x: 10, y: 20, w: 100, h: 38 },
          { id: 'erp', label: 'ERP SYNC', x: 10, y: 90, w: 100, h: 38 },
          { id: 'io', label: 'IMPORT/EXPORT', x: 10, y: 161, w: 100, h: 38 },
          { id: 'api', label: 'API LAYER', x: 180, y: 20, w: 100, h: 38 },
          { id: 'search', label: 'SEARCH', x: 180, y: 161, w: 100, h: 38 },
          { id: 'elastic', label: 'ELASTICSEARCH', x: 180, y: 231, w: 100, h: 38, defaultActive: true },
          { id: 'storefront', label: 'STOREFRONT', x: 350, y: 161, w: 100, h: 38 },
        ]}
        edgePaths={[
          'M60,58 L60,90',
          'M60,128 L60,161',
          'M60,161 L230,161 L230,90',
          'M230,90 L230,58',
          'M230,161 L230,231',
          'M230,250 L400,250 L400,199',
        ]}
      />
    </VisualFrame>
  )
}

function ContentGenVisual() {
  const [output, setOutput] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const full = 'High-quality, brand-aligned\nproduct description,\nready to publish.'

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let started = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting || started) return
          started = true
          if (reducedMotion) {
            setOutput(full)
            return
          }
          let i = 0
          const tick = () => {
            i += 2
            setOutput(full.slice(0, i))
            if (i < full.length) timer = setTimeout(tick, 18)
          }
          tick()
        })
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (timer) clearTimeout(timer)
    }
  }, [reducedMotion])

  return (
    <VisualFrame caption={{ left: 'GENERATION PIPELINE', right: 'OPENAI' }}>
      <div ref={ref}>
        <Schematic
          accent={contentGen.accent}
          accentGlow={contentGen.accentGlow}
          viewBox="0 0 460 130"
          nodes={[
            { id: 'in', label: 'USER INPUT', x: 10, y: 45, w: 100, h: 40 },
            { id: 'api', label: 'API', x: 150, y: 45, w: 80, h: 40 },
            { id: 'llm', label: 'LLM', x: 310, y: 45, w: 80, h: 40, defaultActive: true },
          ]}
          edgePaths={['M110,65 L150,65', 'M230,65 L310,65']}
        />
        <div className="mt-6 border-t border-line pt-5 font-mono text-[12.5px] leading-relaxed text-ink">
          <span className="text-muted-2">// generated output</span>
          <br />
          {output.split('\n').map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
          <span className="inline-block h-3 w-1.5 animate-pulse" style={{ background: ACCENT }} />
        </div>
      </div>
    </VisualFrame>
  )
}

function CompassVisual() {
  return (
    <VisualFrame caption={{ left: 'CODE DECIDES FACTS. AI EXPLAINS.', right: '.NET + PYTHON' }}>
      <div className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-[var(--color-line)] font-mono text-[11.5px]">
        <p className="bg-bg-raised px-3 py-2.5 text-[10px] uppercase tracking-wide text-muted-2">
          Decided by code (.NET)
        </p>
        <p className="bg-bg-raised px-3 py-2.5 text-[10px] uppercase tracking-wide" style={{ color: ACCENT }}>
          Done by AI (Python)
        </p>
        {compass.split.map((row) => (
          <div key={row.code} className="contents">
            <p className="flex items-center gap-1.5 bg-bg-raised px-3 py-2.5 text-ink">
              <Check size={12} aria-hidden="true" /> {row.code}
            </p>
            <p
              className="px-3 py-2.5 text-muted"
              style={{ background: 'color-mix(in srgb, var(--color-accent) 5%, var(--color-bg-raised))' }}
            >
              {row.ai}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[13px] leading-relaxed text-muted">
        The AI can reorder courses through the fit score. It can never change whether a student is
        eligible or what a course costs.
      </p>
    </VisualFrame>
  )
}

function SettleFlowVisual() {
  const [activeIdx, setActiveIdx] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const t = setInterval(() => setActiveIdx((i) => (i + 1) % settleFlow.pipeline.length), 1500)
    return () => clearInterval(t)
  }, [reducedMotion])

  return (
    <VisualFrame>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="grid gap-2">
          {settleFlow.pipeline.map((stage, i) => (
            <div
              key={stage.id}
              className="border px-3.5 py-2.5 transition-colors duration-300"
              style={
                i === activeIdx
                  ? { borderColor: ACCENT, background: 'color-mix(in srgb, var(--color-accent) 12%, transparent)' }
                  : { borderColor: 'var(--color-line)' }
              }
            >
              <span
                className="font-mono text-[11.5px]"
                style={{ color: i === activeIdx ? ACCENT : 'var(--color-ink)' }}
              >
                {stage.label}
              </span>
            </div>
          ))}
        </div>
        <div className="border border-line p-4 font-mono text-[11px] leading-loose text-muted">
          <p className="mb-2 text-[10px] uppercase tracking-wide text-muted-2">Activity feed</p>
          {settleFlow.pipeline.map((stage, i) => (
            <p key={stage.id} style={{ color: i === activeIdx ? ACCENT : undefined }}>
              {stage.status}
            </p>
          ))}
        </div>
      </div>
      <p className="mt-5 font-mono text-[10.5px] text-muted-2">{settleFlow.illustrativeNote}</p>
    </VisualFrame>
  )
}

function QueryPilotVisual() {
  return (
    <VisualFrame caption={{ left: 'NATURAL LANGUAGE TO SQL', right: 'ILLUSTRATIVE EXAMPLE' }}>
      <p className="font-mono text-[11px] text-muted-2">QUESTION</p>
      <p className="mt-1.5 border border-line px-3 py-2.5 font-mono text-[12.5px] text-ink">
        "{aiToolkit.demoQuestion}"
      </p>
      <p className="mt-4 font-mono text-[11px] text-muted-2">GENERATED SQL</p>
      <pre className="mt-1.5 whitespace-pre-wrap border border-line px-3 py-2.5 font-mono text-[12px]">
        {aiToolkit.demoSql}
      </pre>
      <p className="mt-4 font-mono text-[11px] text-muted-2">SQL VALIDATOR</p>
      <div
        className="mt-1.5 grid gap-1.5 border px-3 py-2.5"
        style={{
          borderColor: 'color-mix(in srgb, var(--color-accent) 40%, transparent)',
          background: 'color-mix(in srgb, var(--color-accent) 6%, transparent)',
        }}
      >
        {aiToolkit.demoChecks.map((c) => (
          <span key={c} className="flex items-center gap-1.5 font-mono text-[11.5px] text-ink">
            <Check size={12} aria-hidden="true" /> {c}
          </span>
        ))}
      </div>
      <p className="mt-4 font-mono text-[11px] text-muted-2">RESULT</p>
      <div className="mt-1.5 overflow-x-auto border border-line">
        <table className="w-full min-w-[340px] border-collapse font-mono text-[11px]">
          <thead>
            <tr className="border-b border-line text-muted-2">
              {['id', 'name', 'country', 'created_at'].map((h) => (
                <th key={h} className="px-2.5 py-1.5 text-left font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {aiToolkit.demoResult.map((row) => (
              <tr key={row.id} className="border-b border-line/60 text-ink last:border-0">
                <td className="px-2.5 py-1.5">{row.id}</td>
                <td className="px-2.5 py-1.5">{row.name}</td>
                <td className="px-2.5 py-1.5">{row.country}</td>
                <td className="px-2.5 py-1.5">{row.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualFrame>
  )
}

function QueryPilotRoadmap() {
  return (
    <div className="mt-5 rounded-[8px] border border-dashed border-line-strong p-4">
      <p className="label mb-2">Next on the roadmap</p>
      <ul className="space-y-1 text-[13px] text-muted">
        {aiToolkit.exploring.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  )
}
