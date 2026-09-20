import profilePhoto from '../assets/profile.jpg'
import { aboutMe } from '../data/content'

export function AboutMe() {
  return (
    <section id="about" className="border-b border-line py-20 md:py-28">
      <div className="container-edge grid grid-cols-1 items-center gap-14 md:grid-cols-[minmax(0,300px)_1fr] md:gap-16">
        <div className="mx-auto w-full max-w-[280px] md:mx-0">
          <div className="relative">
<div className="relative overflow-hidden border border-line-strong bg-bg-raised">
              <img
                src={profilePhoto}
                alt="Portrait of Shruti Mane"
                className="aspect-[3/4] w-full object-cover grayscale-[15%] contrast-[1.04]"
                loading="lazy"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/10" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-accent" />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wide text-muted-2">// portrait / 00.01</p>
          </div>
        </div>

        <div className="max-w-2xl">
          <p className="label mb-3">{aboutMe.label}</p>
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink md:text-4xl">
            {aboutMe.heading}
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/90">{aboutMe.intro}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{aboutMe.body}</p>
        </div>
      </div>
    </section>
  )
}
