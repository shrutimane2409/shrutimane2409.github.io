export function SectionIntro({ label, title, body }: { label: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="label mb-3">{label}</p>
      <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink md:text-4xl">{title}</h2>
      {body && <p className="mt-4 text-[15px] leading-relaxed text-muted">{body}</p>}
    </div>
  )
}
