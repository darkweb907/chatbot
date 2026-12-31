import { useEffect, useRef } from 'react'

/**
 * Live HTML5 canvas Matrix binary rain that pours down to fill the viewport
 * and keeps every row/column permanently populated with shimmering green 0/1
 * digits (never wiping back to black) while bright cascade heads sweep down.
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
    let rowHeight = 12
    let columns = []
    let hasFilledOnce = false
    let rafId = null
    let lastTime = 0

    function randomShade() {
      return 0.42 + Math.pow(Math.random(), 1.1) * 0.58
    }

    function ensureColumnLength(col, minLen) {
      if (col.chars.length >= minLen) return
      const prevLen = col.chars.length
      const nextShades = new Float32Array(minLen)
      nextShades.set(col.shades)
      for (let r = prevLen; r < minLen; r++) {
        col.chars.push(Math.random() < 0.5 ? '0' : '1')
        nextShades[r] = randomShade()
      }
      col.shades = nextShades
    }

    function makeColumn(initialFilled = false) {
      const len = Math.max(rows + 8, 60)
      const chars = new Array(len)
      const shades = new Float32Array(len)
      for (let r = 0; r < len; r++) {
        chars[r] = Math.random() < 0.5 ? '0' : '1'
        shades[r] = randomShade()
      }
      const head = initialFilled
        ? Math.random() * Math.max(rows, 1)
        : Math.random() * Math.max(8, Math.floor(rows * 0.35))
      return {
        head,
        // Consistent brisk pour-in speed, then varied glowing pulse speeds
        fillSpeed: 16 + Math.random() * 10,
        pulseSpeed: 5.5 + Math.random() * 6.5,
        chars,
        shades,
        filled: initialFilled,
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

      // Preserve existing filled columns across mobile address-bar resizes
      // so the matrix never resets back to black
      if (columns.length === 0) {
        columns = Array.from({ length: cols }, () =>
          makeColumn(reducedMotion)
        )
      } else {
        for (let i = 0; i < columns.length; i++) {
          ensureColumnLength(columns[i], rows + 8)
        }
        while (columns.length < cols) {
          columns.push(makeColumn(hasFilledOnce || reducedMotion))
        }
        if (columns.length > cols) {
          columns.length = cols
        }
      }

      if (reducedMotion) {
        drawFrame(0, false)
      }
    }

    function drawFrame(dt, animate = true) {
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, width, height)

      ctx.font = `700 ${rowHeight - 1}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`
      ctx.textBaseline = 'top'
      ctx.textAlign = 'center'

      let allFilled = true

      for (let c = 0; c < columns.length; c++) {
        const col = columns[c]
        const x = c * colWidth + colWidth * 0.5

        if (animate) {
          const speed = col.filled ? col.pulseSpeed : col.fillSpeed
          col.head += speed * dt

          if (!col.filled && col.head >= rows - 1) {
            col.filled = true
          }

          // After filling, only loop the bright falling head — keep all digits visible
          if (col.filled && col.head > rows + 8) {
            col.head = -Math.random() * 6
            col.pulseSpeed = 5.5 + Math.random() * 6.5
          }
        }

        if (!col.filled) allFilled = false

        const headRow = Math.floor(col.head)
        const visibleBottom = col.filled
          ? rows - 1
          : Math.min(rows - 1, headRow)

        for (let r = 0; r <= visibleBottom; r++) {
          const idx = r % col.chars.length

          // Occasional live digit flip & brightness shimmer
          if (animate && Math.random() < 0.022) {
            col.chars[idx] = col.chars[idx] === '0' ? '1' : '0'
          }
          if (animate && Math.random() < 0.016) {
            col.shades[idx] = randomShade()
          }

          const distFromHead = headRow - r
          const baseShade = col.shades[idx]

          if (distFromHead === 0) {
            // Crisp bright falling tip
            ctx.fillStyle = '#e0ffe4'
          } else if (distFromHead === 1) {
            ctx.fillStyle = '#7bff90'
          } else if (distFromHead >= 2 && distFromHead <= 4) {
            ctx.fillStyle = `rgba(48, 232, 74, ${Math.min(1, baseShade + 0.28)})`
          } else if (distFromHead >= 5 && distFromHead <= 9) {
            const boost = (10 - distFromHead) / 14
            ctx.fillStyle = `rgba(34, 210, 62, ${Math.min(0.98, baseShade + boost)})`
          } else {
            // Stay vividly populated in emerald green — never fade back to black
            const alpha = Math.max(0.34, Math.min(0.92, baseShade * 0.9))
            const green = Math.floor(155 + baseShade * 90)
            const red = Math.floor(baseShade * 28)
            const blue = Math.floor(20 + baseShade * 24)
            ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`
          }

          ctx.fillText(col.chars[idx], x, r * rowHeight)
        }
      }

      if (allFilled) hasFilledOnce = true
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
