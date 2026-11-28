import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile, heroStats } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { OrbitSystem } from '../components/OrbitSystem'
import { GithubMark, LinkedinMark } from '../components/icons'

export function Hero() {
  const reducedMotion = useReducedMotion()
  const scopeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion || !scopeRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07, delay: 0.15 }
      )
    }, scopeRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <header id="top" className="relative overflow-hidden border-b border-line pt-24 pb-20 md:pb-24" ref={scopeRef}>
      <div className="container-edge grid grid-cols-1 items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-8">
        <div>
          <div className="hero-reveal mb-6 flex items-center gap-2.5">
            <span className="h-px w-7 bg-accent" />
            <span className="label">{profile.role}</span>
          </div>

          <h1 className="hero-reveal font-display text-[8.6vw] font-extrabold uppercase leading-[1.02] tracking-tight sm:text-5xl md:text-[2.9rem] lg:text-[3.4rem]">
            {profile.headline.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="hero-reveal mt-6 max-w-[34rem] text-[16.5px] leading-relaxed text-muted">
            {profile.tagline}
          </p>

          <div className="hero-reveal mt-9 flex flex-wrap gap-3">
            <a
              href="#work"
              data-cursor-hover
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 bg-accent px-6 py-3.5 font-mono text-[12.5px] tracking-wide text-[#100b03] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-accent-bright"
            >
              View my work &rarr;
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              className="inline-flex items-center gap-2 border border-line-strong px-6 py-3.5 font-mono text-[12.5px] tracking-wide text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
          </div>

          <dl className="hero-reveal mt-11 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {heroStats.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-[10px] uppercase tracking-wide text-muted-2">{s.label}</dt>
                <dd className="mt-1 font-display text-[1.4rem] font-bold text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="hero-reveal mt-9 flex items-center gap-6">
            <a href={profile.github} target="_blank" rel="noreferrer" data-cursor-hover className="flex items-center gap-1.5 font-mono text-[12px] text-muted transition-colors hover:text-ink">
              <GithubMark size={14} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" data-cursor-hover className="flex items-center gap-1.5 font-mono text-[12px] text-muted transition-colors hover:text-ink">
              <LinkedinMark size={14} /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} data-cursor-hover className="font-mono text-[12px] text-muted transition-colors hover:text-ink">
              Email
            </a>
          </div>

          <p className="hero-reveal mt-8 font-mono text-[12px] text-muted-2">{profile.comment}</p>
        </div>

        <div className="hero-reveal relative mx-auto w-full max-w-[440px]">
          <OrbitSystem />
        </div>
      </div>
    </header>
  )
}
