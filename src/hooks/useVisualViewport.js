import { useEffect } from 'react'

/**
 * Tracks the real visible viewport height (excluding the mobile virtual keyboard)
 * and writes it to CSS custom properties `--app-height` and `--app-offset-top`.
 * This keeps chat shells, input bars, and bottom sheets pinned cleanly without
 * stretching or shifting behind the on-screen keyboard on iOS & Android.
 */
export function useVisualViewport() {
  useEffect(() => {
    const root = document.documentElement

    function update() {
      const vv = window.visualViewport
      const height = vv ? vv.height : window.innerHeight
      const offsetTop = vv ? vv.offsetTop : 0
      root.style.setProperty('--app-height', `${Math.round(height)}px`)
      root.style.setProperty('--app-offset-top', `${Math.round(offsetTop)}px`)
    }

    update()

    const vv = window.visualViewport
    if (vv) {
      vv.addEventListener('resize', update)
      vv.addEventListener('scroll', update)
    }
    window.addEventListener('resize', update)
    window.addEventListener('orientationchange', update)

    return () => {
      if (vv) {
        vv.removeEventListener('resize', update)
        vv.removeEventListener('scroll', update)
      }
      window.removeEventListener('resize', update)
      window.removeEventListener('orientationchange', update)
    }
  }, [])
}
