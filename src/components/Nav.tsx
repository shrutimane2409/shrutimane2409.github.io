import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../data/content'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { GithubMark } from './icons'
import { ThemeToggle } from './ThemeToggle'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const active = useScrollSpy(nav.map((n) => n.id))

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const h = document.documentElement
      const scrollable = h.scrollHeight - h.clientHeight
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-line bg-bg/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="absolute inset-x-0 bottom-0 h-px bg-line-strong/40">
        <div className="h-full bg-accent transition-[width] duration-150 ease-linear" style={{ width: `${progress * 100}%` }} />
      </div>

      <nav className="container-edge flex h-16 items-center justify-between" aria-label="Primary">
        <a
          href="#top"
          data-cursor-hover
          className="font-display text-sm font-extrabold tracking-tight text-ink"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          SHRUTI<span className="text-accent">.</span>MANE
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <button
                data-cursor-hover
                onClick={() => handleNavClick(item.id)}
                className={`font-mono text-[12px] uppercase tracking-wide transition-colors duration-200 ${
                  active === item.id ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
                aria-current={active === item.id ? 'true' : undefined}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="hidden items-center gap-1.5 border border-line-strong px-3.5 py-1.5 font-mono text-[12px] text-ink transition-colors duration-200 hover:border-accent hover:text-accent md:flex"
          >
            <GithubMark size={13} />
            GitHub
          </a>
          <button
            data-cursor-hover
            className="border border-line p-2 text-ink md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg/95 backdrop-blur-md md:hidden">
          <ul className="container-edge flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full py-2.5 text-left font-mono text-sm uppercase tracking-wide ${
                    active === item.id ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="pt-2">
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-mono text-sm text-ink">
                <GithubMark size={15} /> GitHub
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
