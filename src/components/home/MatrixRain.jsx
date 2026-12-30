import { useEffect, useRef } from 'react'

/**
 * Live HTML5 canvas Matrix binary rain matching the jagged cascading
 * green 0/1 curtain animation in the user's reference video.
 */
export function MatrixRain({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let colWidth = 10
    let rowHeight = 13
    let columns = []
    let rafId = null
    let lastTime = 0

    function makeColumn(initial = false) {
      const len = Math.max(rows + 8, 60)
      const chars = new Array(len)
      const shades = new Float32Array(len)
      for (let r = 0; r < len; r++) {
        chars[r] = Math.random() < 0.5 ? '0' : '1'
        // Organic bright/dim clustering like the reference video
        shades[r] = 0.22 + Math.pow(Math.random(), 1.35) * 0.78
      }
      // Initial mount starts with a jagged top curtain already pouring down
      const startHead = initial
        ? Math.floor(Math.random() * Math.max(12, Math.floor(rows * 0.34)))
        : -Math.floor(Math.random() * 14) - 2
      return {
        head: startHead,
        speed: 3.4 + Math.random() * 6.4, // rows per second (uneven skyline)
        chars,
        shades,
        // After reaching bottom, reset on a cycle with varying gaps
        maxTravel: rows + Math.floor(8 + Math.random() * 26),
        settled: false,
      }
    }

    function resize() {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      colWidth = width >= 768 ? 11 : 10
      rowHeight = width >= 768 ? 13 : 12
      cols = Math.ceil(width / colWidth) + 1
      rows = Math.ceil(height / rowHeight) + 2

      columns = Array.from({ length: cols }, () => makeColumn(true))
      if (reducedMotion) {
        // Fill full viewport for static reduced-motion snapshot
        for (let i = 0; i < columns.length; i++) {
          columns[i].head = rows - Math.floor(Math.random() * 6)
        }
        drawFrame(0, false)
      }
    }

    function drawFrame(dt, animate = true) {
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, width, height)

      ctx.font = `700 ${rowHeight - 1}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`
      ctx.textBaseline = 'top'
      ctx.textAlign = 'center'

      for (let c = 0; c < columns.length; c++) {
        const col = columns[c]
        const x = c * colWidth + colWidth * 0.5

        if (animate) {
          col.head += col.speed * dt
          // Once a column passes well below the bottom, restart a fresh stream
          if (col.head > col.maxTravel) {
            col.head = -Math.floor(Math.random() * 10)
            col.speed = 3.6 + Math.random() * 6.8
            col.maxTravel = rows + Math.floor(12 + Math.random() * 34)
            col.settled = true
          }
        }

        const headRow = Math.floor(col.head)
        const visibleBottom = Math.min(rows - 1, headRow)

        // Subtle dark tail fade length once cycling so rain keeps cascading vividly
        const tailLimit = col.settled
          ? Math.max(0, headRow - Math.floor(rows * 0.92))
          : 0

        for (let r = tailLimit; r <= visibleBottom; r++) {
          if (r < 0) continue

          // Ensure grid arrays stay in bounds on extreme window resizes
          const idx = r % col.chars.length

          // Occasional live digit flip & brightness shimmer
          if (animate && Math.random() < 0.024) {
            col.chars[idx] = col.chars[idx] === '0' ? '1' : '0'
          }
          if (animate && Math.random() < 0.018) {
            col.shades[idx] = 0.2 + Math.pow(Math.random(), 1.3) * 0.8
          }

          const distFromHead = headRow - r
          const baseShade = col.shades[idx]

          if (distFromHead === 0) {
            // Crisp bright falling tip
            ctx.fillStyle = '#c8ffce'
          } else if (distFromHead === 1) {
            ctx.fillStyle = '#6dff82'
          } else if (distFromHead <= 3) {
            ctx.fillStyle = `rgba(45, 224, 68, ${Math.min(1, baseShade + 0.25)})`
          } else {
            // Slight tail fade near the very top edge when cycling
            const topFade = col.settled
              ? Math.min(1, (r - tailLimit + 1) / 8)
              : 1
            const alpha = Math.max(0.14, baseShade * 0.92 * topFade)
            // Mix emerald shades for authentic matrix depth
            const green = Math.floor(145 + baseShade * 95)
            const red = Math.floor(baseShade * 32)
            const blue = Math.floor(20 + baseShade * 28)
            ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`
          }

          ctx.fillText(col.chars[idx], x, r * rowHeight)
        }
      }
    }

    function loop(now) {
      if (!lastTime) lastTime = now
      const dt = Math.min(0.1, (now - lastTime) / 1000)
      lastTime = now
      drawFrame(dt, true)
      rafId = window.requestAnimationFrame(loop)
    }

    resize()

    const observer = new ResizeObserver(resize)
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement)
    }

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop)
    }

    return () => {
      observer.disconnect()
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  )
}
