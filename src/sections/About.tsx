import { principles } from '../data/content'

export function About() {
  return (
    <section className="border-b border-line py-20 md:py-28">
      <div className="container-edge">
        <p className="label mb-3">How I build</p>
        <h2 className="max-w-2xl font-display text-3xl font-extrabold uppercase tracking-tight text-ink md:text-4xl">
          Principles, not mottos.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
          {principles.map((p, i) => (
            <div key={p.id} className="border-t border-line pt-5">
              <span className="font-mono text-[12px] text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 font-display text-lg font-bold uppercase tracking-tight text-ink">{p.title}</h3>
              <p className="mt-2.5 max-w-md text-[14px] leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SectionIntro({ label, title, body }: { label: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="label mb-3">{label}</p>
      <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink md:text-4xl">{title}</h2>
      {body && <p className="mt-4 text-[15px] leading-relaxed text-muted">{body}</p>}
    </div>
  )
}
