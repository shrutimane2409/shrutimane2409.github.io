import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { schoolWear, contentGen, compass, settleFlow, aiToolkit, type CaseStudy } from '../data/content'
import schoolWearCover from '../assets/covers/schoolwear.webp'
import contentGenCover from '../assets/covers/contentgen.webp'
import compassCover from '../assets/covers/compass.webp'
import settleFlowCover from '../assets/covers/settleflow.webp'
import aiToolkitCover from '../assets/covers/querypilot.webp'
import { Schematic } from '../components/Schematic'
import { SectionIntro } from './About'
import { useReducedMotion } from '../hooks/useReducedMotion'

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !ref.current) return

    const el = ref.current

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && el.classList.add('in-view')
        ),
      { threshold: 0.15 }
    )

    io.observe(el)

    return () => io.disconnect()
  }, [reducedMotion])

  return ref
}

export function Projects() {
  return (
    <>
      <section id="work" className="border-b border-line py-20 md:py-28">
        <div className="container-edge">
          <SectionIntro
            label="01 / Professional work"
            title="Systems I've shipped on the job."
            body="Two projects from my day-to-day work - an enterprise commerce platform under real production load, and a generative AI feature built into an existing product."
          />
        </div>

        <SchoolWearScene />
        <ContentGenScene />
      </section>

      <section className="border-b border-line py-20 md:py-28">
        <div className="container-edge">
          <SectionIntro
            label="02 / Independent engineering"
            title="What I build when no one's asking."
            body="Personal projects where I push past the day job - into distributed systems and AI, with the same engineering discipline."
          />
        </div>

        <CompassScene />
        <SettleFlowScene />
        <AiToolkitScene />
      </section>
    </>
  )
}

function ProjectCover({ src, alt }: { src: string; alt: string }) {
  return (
    <figure
      className="mb-10 overflow-hidden rounded-[6px] border"
      style={{
        borderColor: 'var(--color-line)',
        boxShadow: 'inset 0 2px 0 0 var(--color-accent), 0 24px 60px -30px rgba(93,231,255,0.25)',
      }}
    >
      <img
        src={src}
        alt={alt}
        width={1800}
        height={1013}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
      <figcaption className="border-t border-line bg-bg-raised px-4 py-2 text-right font-mono text-[10.5px] text-muted-2">
        Illustration - not a screenshot of the running app
      </figcaption>
    </figure>
  )
}

function SceneShell({
  number,
  tag,
  cover,
  coverAlt,
  children,
}: {
  number: string
  tag: string
  cover?: string
  coverAlt?: string
  children: ReactNode
}) {
  const ref = useReveal()

  return (
    <div
      ref={ref}
      className="reveal relative overflow-hidden border-t border-line py-16 md:py-20"
    >
      <div className="container-edge relative">
        <div className="mb-8 flex items-baseline gap-4">
          <span className="font-display text-4xl font-extrabold text-muted-2">
            {number}
          </span>

          <span>{tag}</span>
        </div>

        {cover && <ProjectCover src={cover} alt={coverAlt ?? ''} />}

        {children}
      </div>
    </div>
  )
}

function TechTags({
  tech,
  accent,
}: {
  tech: string[]
  accent: string
}) {
  return (
    <div className="mb-7 flex flex-wrap gap-2">
      {tech.map((t) => (
        <span
          key={t}
          className="rounded-[2px] border px-2.5 py-1.5 font-mono text-[11px] text-muted"
          style={{
            borderColor: 'var(--color-line)',
            boxShadow: `inset 0 -2px 0 -1px ${accent}`,
          }}
        >
          {t}
        </span>
      ))}
    </div>
  )
}

function KeyAreas({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((k) => (
        <li
          key={k}
          className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted"
        >
          <span className="font-mono text-accent">-</span>
          {k}
        </li>
      ))}
    </ul>
  )
}

function CaseStudyNotes({ study }: { study: CaseStudy }) {
  const cols = [
    { label: 'What I owned', body: study.role },
    { label: 'Key decision & trade-off', body: study.decision },
    { label: 'Failure handling & safety', body: study.safeguard },
  ]

  return (
    <div className="mt-12 border border-line bg-bg-raised/60">
      <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {cols.map((c) => (
          <div key={c.label} className="p-5 md:p-6">
            <p className="label mb-2.5" style={{ color: 'var(--color-accent)' }}>{c.label}</p>
            <p className="text-[13.5px] leading-relaxed text-muted">{c.body}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-line p-5 md:p-6">
        <p className="label mb-3" style={{ color: 'var(--color-accent)' }}>Evidence</p>
        <ul className="flex flex-wrap gap-2">
          {study.evidence.map((e) => (
            <li
              key={e}
              className="border px-2.5 py-1.5 font-mono text-[12px] text-ink"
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

function ProjectLinks({
  links,
  accent,
}: {
  links: { href?: string; label: string }[]
  accent: string
}) {
  return (
    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
      {links
        .filter((l) => l.href)
        .map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-ink underline-offset-4 transition-colors hover:underline"
            onMouseEnter={(e) => (e.currentTarget.style.color = accent)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '')}
          >
            {l.label} <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ))}
    </div>
  )
}

function SceneVisual({
  children,
  caption,
  accent,
}: {
  children: ReactNode
  caption?: { left: string; right: string }
  accent: string
}) {
  return (
    <div
      className="relative overflow-hidden border bg-bg-raised p-6 md:p-8"
      style={{
        borderColor: 'var(--color-line)',
        boxShadow: `inset 0 2px 0 0 ${accent}`,
      }}
    >
      {children}

      {caption && (
        <div className="mt-5 flex justify-between font-mono text-[10.5px] text-muted-2">
          <span>{caption.left}</span>
          <span>{caption.right}</span>
        </div>
      )}
    </div>
  )
}

function SchoolWearScene() {
  const accent = schoolWear.accent

  return (
    <SceneShell
      number={schoolWear.number}
      tag={schoolWear.category}
      cover={schoolWearCover}
      coverAlt="School Wear eCommerce platform: product catalogue with search and load-test results"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink md:text-3xl">
            {schoolWear.name}
          </h3>

          <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink/90">
            {schoolWear.positioning}
          </p>

          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
            {schoolWear.description}
          </p>

          <div className="mt-6">
            <TechTags tech={schoolWear.tech} accent={accent} />
            <KeyAreas items={schoolWear.keyAreas} />
          </div>
        </div>

        <SceneVisual
          accent={accent}
          caption={{
            left: 'ENTERPRISE DATA FLOW',
            right: 'B2B / B2C',
          }}
        >
          <Schematic
            accent={accent}
            accentGlow={schoolWear.accentGlow}
            viewBox="0 0 460 300"
            nodes={[
              {
                id: 'catalog',
                label: 'CATALOG',
                x: 10,
                y: 20,
                w: 100,
                h: 38,
              },
              {
                id: 'erp',
                label: 'ERP SYNC',
                x: 10,
                y: 90,
                w: 100,
                h: 38,
              },
              {
                id: 'io',
                label: 'IMPORT/EXPORT',
                x: 10,
                y: 161,
                w: 100,
                h: 38,
              },
              {
                id: 'api',
                label: 'API LAYER',
                x: 180,
                y: 20,
                w: 100,
                h: 38,
              },
              {
                id: 'search',
                label: 'SEARCH',
                x: 180,
                y: 161,
                w: 100,
                h: 38,
              },
              {
                id: 'elastic',
                label: 'ELASTICSEARCH',
                x: 180,
                y: 231,
                w: 100,
                h: 38,
                defaultActive: true,
              },
              {
                id: 'storefront',
                label: 'STOREFRONT',
                x: 350,
                y: 161,
                w: 100,
                h: 38,
              },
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
        </SceneVisual>
      </div>

      <CaseStudyNotes study={schoolWear.caseStudy} />
    </SceneShell>
  )
}

function ContentGenScene() {
  const accent = contentGen.accent
  const [output, setOutput] = useState('')
  const ref = useReveal()
  const reducedMotion = useReducedMotion()

  const full =
    'High-quality, brand-aligned\nproduct description,\nready to publish.'

  useEffect(() => {
    const el = ref.current

    if (!el) return

    if (reducedMotion) {
      setOutput(full)
      return
    }

    let started = false

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            started = true

            let i = 0

            const tick = () => {
              i += 2
              setOutput(full.slice(0, i))

              if (i < full.length) {
                setTimeout(tick, 18)
              }
            }

            tick()
          }
        })
      },
      { threshold: 0.4 }
    )

    io.observe(el)

    return () => io.disconnect()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  return (
    <div
      ref={ref}
      className="reveal relative overflow-hidden border-t border-line py-16 md:py-20"
    >
      <div className="container-edge relative">
        <div className="mb-8 flex items-baseline gap-4">
          <span className="font-display text-4xl font-extrabold text-muted-2">
            {contentGen.number}
          </span>

          <span>{contentGen.category}</span>
        </div>

        <ProjectCover
          src={contentGenCover}
          alt="ContentGen: a prompt flowing through an LLM into publish-ready copy"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink md:text-3xl">
              {contentGen.name}
            </h3>

            <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink/90">
              {contentGen.positioning}
            </p>

            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
              {contentGen.description}
            </p>

            <div className="mt-6">
              <TechTags tech={contentGen.tech} accent={accent} />
              <KeyAreas items={contentGen.keyAreas} />
            </div>
          </div>

          <SceneVisual
            accent={accent}
            caption={{
              left: 'GENERATION PIPELINE',
              right: 'OPENAI',
            }}
          >
            <Schematic
              accent={accent}
              accentGlow={contentGen.accentGlow}
              viewBox="0 0 460 130"
              nodes={[
                {
                  id: 'in',
                  label: 'USER INPUT',
                  x: 10,
                  y: 45,
                  w: 100,
                  h: 40,
                },
                {
                  id: 'api',
                  label: 'API',
                  x: 150,
                  y: 45,
                  w: 80,
                  h: 40,
                },
                {
                  id: 'llm',
                  label: 'LLM',
                  x: 310,
                  y: 45,
                  w: 80,
                  h: 40,
                  defaultActive: true,
                },
              ]}
              edgePaths={[
                'M110,65 L150,65',
                'M230,65 L310,65',
              ]}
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

              <span
                className="inline-block h-3 w-1.5 animate-pulse"
                style={{ background: accent }}
              />
            </div>
          </SceneVisual>
        </div>
      </div>
    </div>
  )
}

function CompassScene() {
  const accent = compass.accent

  return (
    <SceneShell
      number={compass.number}
      tag={compass.category}
      cover={compassCover}
      coverAlt="Compass: a compass rose on the route from India to Ireland beside a ranked course shortlist"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink md:text-3xl">
            {compass.name}
          </h3>

          <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink/90">
            {compass.positioning}
          </p>

          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
            {compass.description}
          </p>

          <div className="mt-6">
            <TechTags tech={compass.tech} accent={accent} />
            <KeyAreas items={compass.keyAreas} />
          </div>

          <ProjectLinks
            accent={accent}
            links={[
              { href: compass.live, label: 'Live demo' },
              { href: compass.github, label: 'Source on GitHub' },
              { href: compass.docs, label: 'System design' },
            ]}
          />
        </div>

        <SceneVisual
          accent={accent}
          caption={{
            left: 'CODE DECIDES FACTS. AI EXPLAINS.',
            right: '.NET + PYTHON',
          }}
        >
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-[var(--color-line)] font-mono text-[11.5px]">
            <p className="bg-bg-raised px-3 py-2.5 text-[10px] uppercase tracking-wide text-muted-2">
              Decided by code (.NET)
            </p>
            <p
              className="px-3 py-2.5 text-[10px] uppercase tracking-wide"
              style={{ background: 'var(--color-bg-raised)', color: accent }}
            >
              Done by AI (Python)
            </p>

            {compass.split.map((row) => (
              <div key={row.code} className="contents">
                <p className="flex items-center gap-1.5 bg-bg-raised px-3 py-2.5 text-ink">
                  <Check size={12} /> {row.code}
                </p>
                <p
                  className="bg-bg-raised px-3 py-2.5 text-muted"
                  style={{
                    background: `color-mix(in srgb, ${accent} 5%, var(--color-bg-raised))`,
                  }}
                >
                  {row.ai}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[13px] leading-relaxed text-muted">
            The AI can reorder courses through the fit score. It can never change whether a
            student is eligible or what a course costs.
          </p>
        </SceneVisual>
      </div>

      <CaseStudyNotes study={compass.caseStudy} />
    </SceneShell>
  )
}

function SettleFlowScene() {
  const accent = settleFlow.accent
  const [activeIdx, setActiveIdx] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    const t = setInterval(
      () =>
        setActiveIdx(
          (i) => (i + 1) % settleFlow.pipeline.length
        ),
      1500
    )

    return () => clearInterval(t)
  }, [reducedMotion])

  return (
    <SceneShell
      number={settleFlow.number}
      tag={settleFlow.category}
      cover={settleFlowCover}
      coverAlt="SettleFlow: a card payment moving through a Kafka event bus to fraud, settlement and notification services"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink md:text-3xl">
            {settleFlow.name}
          </h3>

          <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink/90">
            {settleFlow.positioning}
          </p>

          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
            {settleFlow.description}
          </p>

          <div className="mt-6">
            <TechTags tech={settleFlow.tech} accent={accent} />
            <KeyAreas items={settleFlow.keyAreas} />
          </div>

          <ProjectLinks
            accent={accent}
            links={[
              { href: settleFlow.github, label: 'Source on GitHub' },
              { href: settleFlow.docs, label: settleFlow.docsLabel },
            ]}
          />
        </div>

        <SceneVisual accent={accent}>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-[1fr_1fr]">
            <div className="grid gap-2">
              {settleFlow.pipeline.map((stage, i) => (
                <div
                  key={stage.id}
                  className="border px-3.5 py-2.5 transition-colors duration-300"
                  style={
                    i === activeIdx
                      ? {
                          borderColor: accent,
                          background: `color-mix(in srgb, ${accent} 12%, transparent)`,
                        }
                      : {
                          borderColor: 'var(--color-line)',
                        }
                  }
                >
                  <span
                    className="font-mono text-[11.5px]"
                    style={{
                      color:
                        i === activeIdx
                          ? accent
                          : 'var(--color-ink)',
                    }}
                  >
                    {stage.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="border border-line p-4 font-mono text-[11px] leading-loose text-muted">
              <p className="mb-2 text-[10px] uppercase tracking-wide text-muted-2">
                Activity feed
              </p>

              {settleFlow.pipeline.map((stage, i) => (
                <p
                  key={stage.id}
                  style={{
                    color: i === activeIdx ? accent : undefined,
                  }}
                >
                  {stage.status}
                </p>
              ))}
            </div>
          </div>

          <p className="mt-5 font-mono text-[10.5px] text-muted-2">
            {settleFlow.illustrativeNote}
          </p>
        </SceneVisual>
      </div>

      <CaseStudyNotes study={settleFlow.caseStudy} />
    </SceneShell>
  )
}

function AiToolkitScene() {
  const accent = aiToolkit.accent

  return (
    <SceneShell
      number={aiToolkit.number}
      tag={aiToolkit.category}
      cover={aiToolkitCover}
      coverAlt="QueryPilot: a plain-English question turned into validated SQL and query results"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink md:text-3xl">
            {aiToolkit.name}
          </h3>

          <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink/90">
            {aiToolkit.positioning}
          </p>

          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
            {aiToolkit.description}
          </p>

          <div className="mt-6">
            <TechTags tech={aiToolkit.tech} accent={accent} />
            <KeyAreas items={aiToolkit.keyAreas} />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="border border-line p-4">
              <p className="label mb-2">Used in this project</p>

              <ul className="space-y-1 text-[12.5px] text-muted">
                {aiToolkit.usedInProject.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="border border-dashed border-line-strong p-4">
              <p className="label mb-2">Next on the roadmap</p>

              <ul className="space-y-1 text-[12.5px] text-muted">
                {aiToolkit.exploring.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <ProjectLinks
            accent={accent}
            links={[{ href: aiToolkit.github, label: 'Source on GitHub' }]}
          />
        </div>

        <SceneVisual
          accent={accent}
          caption={{
            left: 'NATURAL LANGUAGE TO SQL',
            right: 'ILLUSTRATIVE EXAMPLE',
          }}
        >
          <p className="font-mono text-[11px] text-muted-2">
            QUESTION
          </p>

          <p className="mt-1.5 border border-line px-3 py-2.5 font-mono text-[12.5px] text-ink">
            "{aiToolkit.demoQuestion}"
          </p>

          <p className="mt-4 font-mono text-[11px] text-muted-2">
            GENERATED SQL
          </p>

          <pre className="mt-1.5 whitespace-pre-wrap border border-line px-3 py-2.5 font-mono text-[12px]">
            {aiToolkit.demoSql}
          </pre>

          <p className="mt-4 font-mono text-[11px] text-muted-2">
            SQL VALIDATOR
          </p>

          <div
            className="mt-1.5 grid gap-1.5 border px-3 py-2.5"
            style={{
              borderColor: `color-mix(in srgb, ${accent} 40%, transparent)`,
              background: `color-mix(in srgb, ${accent} 6%, transparent)`,
            }}
          >
            {aiToolkit.demoChecks.map((c) => (
              <span
                key={c}
                className="flex items-center gap-1.5 font-mono text-[11.5px] text-ink"
              >
                <Check size={12} /> {c}
              </span>
            ))}
          </div>

          <p className="mt-4 font-mono text-[11px] text-muted-2">
            RESULT
          </p>

          <div className="mt-1.5 overflow-x-auto border border-line">
            <table className="w-full min-w-[360px] border-collapse font-mono text-[11px]">
              <thead>
                <tr className="border-b border-line text-muted-2">
                  <th className="px-2.5 py-1.5 text-left font-normal">
                    id
                  </th>
                  <th className="px-2.5 py-1.5 text-left font-normal">
                    name
                  </th>
                  <th className="px-2.5 py-1.5 text-left font-normal">
                    city
                  </th>
                  <th className="px-2.5 py-1.5 text-left font-normal">
                    created_at
                  </th>
                </tr>
              </thead>

              <tbody>
                {aiToolkit.demoResult.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-line/60 text-ink last:border-0"
                  >
                    <td className="px-2.5 py-1.5">{row.id}</td>
                    <td className="px-2.5 py-1.5">{row.name}</td>
                    <td className="px-2.5 py-1.5">{row.city}</td>
                    <td className="px-2.5 py-1.5">
                      {row.created_at}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SceneVisual>
      </div>

      <CaseStudyNotes study={aiToolkit.caseStudy} />
    </SceneShell>
  )
}
