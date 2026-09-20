import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    setEnabled(canHover)
    if (!canHover) return

    let x = 0
    let y = 0
    let raf = 0

    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      setHidden(false)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
    }

    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement
      setHovering(!!target.closest('[data-cursor-hover]'))
    }

    const leaveWindow = () => setHidden(true)

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    window.addEventListener('pointerleave', leaveWindow)
    document.body.classList.add('no-cursor')

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerleave', leaveWindow)
      document.body.classList.remove('no-cursor')
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,opacity,border-color] duration-150 ease-out ${
        hidden ? 'opacity-0' : 'opacity-100'
      } ${
        hovering
          ? 'h-9 w-9 border-accent bg-accent/10'
          : 'h-2.5 w-2.5 border-ink/60 bg-ink/80'
      }`}
      style={{ willChange: 'transform' }}
    />
  )
}
