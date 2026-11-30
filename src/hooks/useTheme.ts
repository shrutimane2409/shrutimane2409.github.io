import { useCallback, useState } from 'react'

export type Theme = 'dark' | 'light'

const THEME_COLORS: Record<Theme, string> = { dark: '#070A12', light: '#F5F7FB' }

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

// The initial theme is set by an inline script in index.html before first paint,
// so this hook only reads it and handles switching.
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(currentTheme)

  const setTheme = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next])
    try {
      localStorage.setItem('theme', next)
    } catch {
      // storage unavailable (private mode etc.) - the choice just won't persist
    }
    setThemeState(next)
  }, [])

  const toggle = useCallback(() => setTheme(currentTheme() === 'dark' ? 'light' : 'dark'), [setTheme])

  return { theme, toggle }
}
