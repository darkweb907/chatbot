import { useEffect, useRef, useState } from 'react'
import closeIcon from '../../assets/figma/close-icon.svg'
import { Wallpaper } from '../Wallpaper'
import { DollarDropIcon } from './HomeIcons'

function createToken(id) {
  return {
    id,
    left: 10 + Math.random() * 80, // percent
    duration: 3.2 + Math.random() * 2.2, // seconds
    delay: 0,
    size: 52 + Math.floor(Math.random() * 16), // px
    bonus: Math.random() < 0.15, // golden/double point token
  }
}

export function DropGameFullscreen({ onFinish, onClose }) {
  const [timeLeft, setTimeLeft] = useState(30)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [lastReward, setLastReward] = useState(0)
  const [tokens, setTokens] = useState(() => [
    createToken(1),
    createToken(2),
    createToken(3),
    createToken(4),
  ])
  const [bursts, setBursts] = useState([])

  const nextIdRef = useRef(5)
  const scoreRef = useRef(0)
  const completedRef = useRef(false)
  const finishRef = useRef(onFinish)

  useEffect(() => {
    finishRef.current = onFinish
  }, [onFinish])

  // Countdown timer
  useEffect(() => {
    if (finished) return
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          if (!completedRef.current) {
            completedRef.current = true
            const finalScore = scoreRef.current
            const reward = Math.max(0.1, Number((finalScore * 0.05).toFixed(2)))
            window.setTimeout(() => {
              setLastReward(reward)
              setFinished(true)
              finishRef.current?.(reward, finalScore)
            }, 0)
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [finished])

  // Continuous token spawning
  useEffect(() => {
    if (finished) return
    const spawner = window.setInterval(() => {
      const id = nextIdRef.current++
      setTokens((prev) => [...prev.slice(-10), createToken(id)])
    }, 700)
    return () => window.clearInterval(spawner)
  }, [finished])

  function handleTapToken(token, e) {
    if (finished) return
    const pts = token.bonus ? 2 : 1
    scoreRef.current += pts
    setScore(scoreRef.current)

    // Remove tapped token immediately
    setTokens((prev) => prev.filter((t) => t.id !== token.id))

    // Spawn floating +1 / +2 burst
    const burstId = `b-${Date.now()}-${Math.random()}`
    setBursts((prev) => [
      ...prev.slice(-6),
      {
        id: burstId,
        x: e.clientX,
        y: e.clientY,
        label: `+${pts}`,
        bonus: token.bonus,
      },
    ])
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId))
    }, 650)
  }

  const formattedTime = `00:${String(timeLeft).padStart(2, '0')}`

  return (
    <div
      className="animate-backdrop fixed inset-x-0 top-[var(--app-offset-top,0px)] z-50 flex h-[var(--app-height,100dvh)] flex-col overflow-hidden bg-black select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Dollar Drop Game"
      data-node-id="307:514"
    >
      <Wallpaper />

      {/* Top HUD matching Figma (307:533) */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-[max(14px,env(safe-area-inset-top))] pb-3 sm:px-6">
        <div className="inline-flex h-[44px] min-w-[74px] items-center justify-center rounded-full border border-white/10 bg-surface/90 px-4 text-[15px] font-bold tracking-wider text-white backdrop-blur-md">
          {formattedTime}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted">
              Score
            </span>
            <span
              key={score}
              className="animate-pop text-[28px] font-bold leading-none text-brand"
            >
              {score}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close game"
            className="inline-flex size-[36px] cursor-pointer items-center justify-center rounded-full bg-surface/90 transition-all hover:bg-surface-hover active:scale-90"
          >
            <img src={closeIcon} alt="" width="18" height="18" />
          </button>
        </div>
      </div>

      {/* Falling tokens play area */}
      <div className="relative z-10 flex-1 overflow-hidden">
        {!finished &&
          tokens.map((token) => (
            <button
              key={token.id}
              type="button"
              onClick={(e) => handleTapToken(token, e)}
              aria-label={token.bonus ? 'Tap bonus token' : 'Tap dollar token'}
              style={{
                left: `${token.left}%`,
                top: 0,
                animation: `token-fall ${token.duration}s linear ${token.delay}s forwards`,
              }}
              className="absolute -translate-x-1/2 cursor-pointer touch-manipulation bg-transparent p-1 transition-transform active:scale-75"
            >
              <div
                className={
                  token.bonus
                    ? 'rounded-full ring-2 ring-[#fbbf24] shadow-[0_0_24px_rgba(251,191,36,0.75)]'
                    : 'drop-shadow-[0_0_16px_rgba(41,167,25,0.55)]'
                }
              >
                <DollarDropIcon
                  className="pointer-events-none block"
                  style={{ width: token.size, height: token.size }}
                />
              </div>
              {token.bonus && (
                <span className="absolute -top-1 -right-1 rounded-full bg-[#fbbf24] px-1.5 py-0.5 text-[10px] font-bold text-black">
                  2x
                </span>
              )}
            </button>
          ))}

        {/* Finished summary card */}
        {finished && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/55 px-4 backdrop-blur-xs">
            <div className="animate-scale-in flex w-full max-w-[360px] flex-col items-center gap-4 rounded-[22px] border border-white/10 bg-surface/95 p-6 text-center shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
              <DollarDropIcon className="animate-float size-[74px]" />
              <div>
                <h2 className="text-[22px] font-bold text-white">Time’s Up!</h2>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-secondary">
                  You collected{' '}
                  <span className="font-bold text-white">{score}</span> points
                  and earned{' '}
                  <span className="font-bold text-brand">
                    +{lastReward.toFixed(2)} USDT
                  </span>{' '}
                  credits.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-1 flex h-[47px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-brand text-[15px] font-semibold text-white transition-all hover:bg-brand-hover active:scale-[0.98]"
              >
                Back to chat
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Tap bursts */}
      {bursts.map((burst) => (
        <span
          key={burst.id}
          style={{ left: burst.x, top: burst.y }}
          className={`animate-burst pointer-events-none fixed z-50 text-[22px] font-extrabold drop-shadow-lg ${
            burst.bonus ? 'text-[#fbbf24]' : 'text-[#8bf57f]'
          }`}
        >
          {burst.label}
        </span>
      ))}
    </div>
  )
}
