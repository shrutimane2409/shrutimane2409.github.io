import { ArrowUpRight } from 'lucide-react'
import { contact, profile } from '../data/content'
import { GithubMark, LinkedinMark } from '../components/icons'

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container-edge">
        <p className="label mb-4">05 / Contact</p>
        <h2 className="max-w-xl font-display text-4xl font-extrabold uppercase tracking-tight text-ink md:text-5xl">
          {contact.heading}
        </h2>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">{contact.body}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${contact.email}`}
            data-cursor-hover
            className="inline-flex items-center gap-2 bg-accent px-6 py-3.5 font-mono text-[12.5px] text-on-accent transition-transform duration-200 hover:-translate-y-0.5 hover:bg-accent-bright"
          >
            {contact.email}
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="inline-flex items-center gap-1.5 border border-line-strong px-6 py-3.5 font-mono text-[12.5px] text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <GithubMark size={14} /> GitHub
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="inline-flex items-center gap-1.5 border border-line-strong px-6 py-3.5 font-mono text-[12.5px] text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <LinkedinMark size={14} /> LinkedIn <ArrowUpRight size={13} />
          </a>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[11.5px] text-muted-2">
            {profile.name} - {new Date().getFullYear()}
          </p>
          <p className="font-mono text-[11.5px] text-muted-2">Built with React, TypeScript and GSAP</p>
        </div>
      </div>
    </section>
  )
}
