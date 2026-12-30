import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import bombDropImg from '../../assets/figma/bomb-drop.png'
import dollarDropImg from '../../assets/figma/dollar-drop.png'
import { Wallpaper } from '../Wallpaper'

/**
 * Exact reward formula:
 * - 100 points = 0.10 USDT
 * - 10 points = 0.01 USDT
 * - Below 10 points = 0 USDT reward
 */
function calculateUsdtReward(points) {
  if (points < 10) return 0
  return Number((Math.floor(points / 10) * 0.01).toFixed(2))
}

function createDropItem(id, forceType) {
  const isBomb = forceType ? forceType === 'bomb' : Math.random() < 0.22
  return {
    id,
    type: isBomb ? 'bomb' : 'dollar',
    left: 12 + Math.random() * 76, // percent inside viewport
    duration: isBomb ? 3.1 + Math.random() * 1.3 : 3.2 + Math.random() * 1.6,
    delay: 0,
  }
}

export function DropGameFullscreen({ onFinish, onClose }) {
  const [timeLeft, setTimeLeft] = useState(30)
  const [score, setScore] = useState(0)
  const [bombsHit, setBombsHit] = useState(0)
  const [finished, setFinished] = useState(false)
  const [lastReward, setLastReward] = useState(0)
  const [isShaking, setIsShaking] = useState(false)
  const [flashKey, setFlashKey] = useState(0)
  const [items, setItems] = useState(() => [
    createDropItem(1, 'dollar'),
    createDropItem(2, 'dollar'),
    createDropItem(3, 'dollar'),
    createDropItem(4, 'bomb'),
  ])
  const [bursts, setBursts] = useState([])

  const nextIdRef = useRef(5)
  const scoreRef = useRef(0)
  const completedRef = useRef(false)
  const finishRef = useRef(onFinish)
  const shakeTimerRef = useRef(null)

  useEffect(() => {
    finishRef.current = onFinish
  }, [onFinish])

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current)
    }
  }, [])

  // Allow Escape key to exit on desktop without cluttering the game HUD
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  // 30-second countdown timer (Figma: 00:30)
  useEffect(() => {
    if (finished) return
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          if (!completedRef.current) {
            completedRef.current = true
            const finalScore = scoreRef.current
            const reward = calculateUsdtReward(finalScore)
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

  // Continuous spawning of equal-sized $ coins and bomb parachutes
  useEffect(() => {
    if (finished) return
    const spawner = window.setInterval(() => {
      const id = nextIdRef.current++
      setItems((prev) => [...prev.slice(-11), createDropItem(id)])
    }, 680)
    return () => window.clearInterval(spawner)
  }, [finished])

  function handleTapItem(item, e) {
    if (finished) return

    // Remove tapped parachute immediately
    setItems((prev) => prev.filter((t) => t.id !== item.id))

    if (item.type === 'bomb') {
      // Bomb resets ALL collected points during play to 0
      scoreRef.current = 0
      setScore(0)
      setBombsHit((b) => b + 1)
      setFlashKey((k) => k + 1)
      setIsShaking(false)
      window.requestAnimationFrame(() => {
        setIsShaking(true)
        if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current)
        shakeTimerRef.current = window.setTimeout(() => setIsShaking(false), 380)
      })

      const burstId = `b-${Date.now()}-${Math.random()}`
      setBursts((prev) => [
        ...prev.slice(-6),
        {
          id: burstId,
          x: e.clientX,
          y: e.clientY,
          label: 'RESET! 0',
          isBomb: true,
        },
      ])
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== burstId))
      }, 700)
      return
    }

    scoreRef.current += 1
    setScore(scoreRef.current)

    const burstId = `d-${Date.now()}-${Math.random()}`
    setBursts((prev) => [
      ...prev.slice(-6),
      {
        id: burstId,
        x: e.clientX,
        y: e.clientY,
        label: '+1',
        isBomb: false,
      },
    ])
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId))
    }, 650)
  }

  const formattedTime = `00:${String(timeLeft).padStart(2, '0')}`

  return createPortal(
    <div
      className={`animate-backdrop fixed inset-x-0 top-[var(--app-offset-top,0px)] z-[100] flex h-[var(--app-height,100dvh)] flex-col overflow-hidden bg-black select-none ${
        isShaking ? 'animate-shake' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Dollar Drop Game"
      data-node-id="307:514"
    >
      <Wallpaper />

      {/* Brief red flash overlay when tapping a bomb */}
      {flashKey > 0 && (
        <div
          key={flashKey}
          className="animate-bomb-flash pointer-events-none fixed inset-0 z-30 bg-[#e11d48]/50"
          aria-hidden="true"
        />
      )}

      {/* Top HUD: ONLY timer pill (left) and score (right); no app header or logo */}
      <div className="relative z-20 flex items-center justify-between px-3 pt-[max(12px,calc(env(safe-area-inset-top)+8px))] pb-2 sm:px-5 md:px-8 md:pt-4">
        <div className="inline-flex h-[36px] min-w-[62px] items-center justify-center rounded-full border-[1.5px] border-[#ef4444] bg-black/75 px-3 text-[13px] font-bold tracking-wide text-[#ef4444] tabular-nums shadow-[0_0_12px_rgba(239,68,68,0.22)] sm:h-[40px] sm:min-w-[66px] sm:px-3.5 sm:text-[14px]">
          {formattedTime}
        </div>

        <span
          key={score}
          className="animate-pop min-w-[24px] text-right text-[24px] font-bold leading-none text-[#86ef74] tabular-nums sm:text-[28px]"
        >
          {score}
        </span>
      </div>

      {/* Falling parachutes play area — equal medium size (50×68) for all assets */}
      <div className="relative z-10 flex-1 overflow-hidden">
        {!finished &&
          items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => handleTapItem(item, e)}
              aria-label={
                item.type === 'bomb'
                  ? 'Avoid bomb parachute'
                  : 'Tap dollar parachute'
              }
              style={{
                left: `${item.left}%`,
                top: 0,
                animation: `token-fall ${item.duration}s linear ${item.delay}s forwards`,
              }}
              className="absolute flex size-[72px] -translate-x-1/2 cursor-pointer items-center justify-center touch-manipulation bg-transparent p-1 transition-transform active:scale-75 sm:size-[84px]"
            >
              <img
                src={item.type === 'bomb' ? bombDropImg : dollarDropImg}
                alt=""
                width="50"
                height="68"
                draggable={false}
                className={`pointer-events-none block h-[68px] w-[50px] object-contain sm:h-[84px] sm:w-[62px] ${
                  item.type === 'bomb'
                    ? 'drop-shadow-[0_6px_14px_rgba(225,29,72,0.5)]'
                    : 'drop-shadow-[0_6px_14px_rgba(41,167,25,0.45)]'
                }`}
              />
            </button>
          ))}

        {/* Finished summary card */}
        {finished && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 px-4 backdrop-blur-xs">
            <div className="animate-scale-in flex w-full max-w-[360px] flex-col items-center gap-4 rounded-[22px] border border-white/10 bg-surface/95 p-6 text-center shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
              <img
                src={dollarDropImg}
                alt="Dollar Drop"
                width="80"
                height="80"
                className="animate-float block size-[80px] object-contain"
              />
              <div>
                <h2 className="text-[22px] font-bold text-white">Time’s Up!</h2>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-secondary">
                  You collected{' '}
                  <span className="font-bold text-white">{score}</span>{' '}
                  {score === 1 ? 'point' : 'points'}.
                </p>
                {lastReward > 0 ? (
                  <p className="mt-1 text-[15px] font-bold text-brand">
                    Reward earned: +{lastReward.toFixed(2)} USDT
                  </p>
                ) : (
                  <p className="mt-1 text-[13px] font-medium text-[#d99f26]">
                    No USDT reward — collect at least 10 points for 0.01 USDT.
                  </p>
                )}
                {bombsHit > 0 && (
                  <p className="mt-1 text-[12px] text-[#ff6b6b]">
                    Bombs hit: {bombsHit} (reset score to 0)
                  </p>
                )}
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
          className={`animate-burst pointer-events-none fixed z-[110] text-[20px] font-extrabold whitespace-nowrap drop-shadow-lg ${
            burst.isBomb ? 'text-[#ff4d6d]' : 'text-[#8bf57f]'
          }`}
        >
          {burst.label}
        </span>
      ))}
    </div>,
    document.body
  )
}
