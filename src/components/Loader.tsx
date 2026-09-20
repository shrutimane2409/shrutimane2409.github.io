import { useEffect, useState } from 'react'

const STEPS = ['LOADING ARCHITECTURE', 'LOADING PROJECTS', 'SYSTEM READY']

export function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const start = performance.now()
    const duration = 1100
    let raf = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const pct = Math.min(elapsed / duration, 1)
      setProgress(Math.round(pct * 100))
      setStepIndex(Math.min(STEPS.length - 1, Math.floor(pct * STEPS.length)))
      if (pct < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setLeaving(true)
        setTimeout(onDone, 320)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-bg transition-opacity duration-300 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="w-[min(88vw,360px)] font-mono text-xs text-muted">
        <div className="mb-4 flex items-center justify-between text-accent">
          <span>INITIALIZING</span>
          <span>{progress}%</span>
        </div>
        <div className="h-px w-full bg-line-strong">
          <div className="h-full bg-accent transition-[width] duration-150 ease-linear" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-5 space-y-1.5">
          {STEPS.map((step, i) => (
            <div key={step} className={`transition-colors duration-200 ${i <= stepIndex ? 'text-ink' : 'text-muted-2'}`}>
              {i < stepIndex ? '[x] ' : i === stepIndex ? '[.] ' : '[ ] '}
              {step}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
