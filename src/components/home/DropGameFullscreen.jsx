import { useEffect, useRef, useState } from 'react'
import bombDropImg from '../../assets/figma/bomb-drop.png'
import closeIcon from '../../assets/figma/close-icon.svg'
import dollarDropImg from '../../assets/figma/dollar-drop.png'
import { Wallpaper } from '../Wallpaper'

function createDropItem(id, forceType) {
  const isBomb = forceType ? forceType === 'bomb' : Math.random() < 0.22
  return {
    id,
    type: isBomb ? 'bomb' : 'dollar',
    left: 12 + Math.random() * 76, // percent inside viewport
    duration: isBomb ? 3.0 + Math.random() * 1.4 : 3.2 + Math.random() * 1.8,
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
  const shakeTimerRef = useRef(null)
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

  useEffect(() => {
    finishRef.current = onFinish
  }, [onFinish])

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current)
    }
  }, [])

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

  // Continuous spawning of $ coins and occasional red parachute bombs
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

    const isBomb = item.type === 'bomb'
    if (isBomb) {
      const penalty = Math.min(3, scoreRef.current)
      scoreRef.current = Math.max(0, scoreRef.current - 3)
      setScore(scoreRef.current)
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
          label: penalty > 0 ? `-${penalty}` : 'BOOM!',
          isBomb: true,
        },
      ])
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== burstId))
      }, 650)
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

  return (
    <div
      className={`animate-backdrop fixed inset-x-0 top-[var(--app-offset-top,0px)] z-50 flex h-[var(--app-height,100dvh)] flex-col overflow-hidden bg-black select-none ${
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
          className="animate-bomb-flash pointer-events-none fixed inset-0 z-30 bg-[#e11d48]/45"
          aria-hidden="true"
        />
      )}

      {/* Top HUD matching Figma (307:533): pill timer left, score right */}
      <div className="relative z-20 flex items-center justify-between px-3 pt-[max(14px,env(safe-area-inset-top))] pb-3 sm:px-6">
        <div className="inline-flex h-[43px] min-w-[68px] items-center justify-center rounded-full bg-[#1c1c1e] px-3.5 text-[14.5px] font-semibold tracking-wide text-white tabular-nums">
          {formattedTime}
        </div>

        <div className="flex items-center gap-3">
          <span
            key={score}
            className="animate-pop text-[28px] font-bold leading-none text-white tabular-nums"
          >
            {score}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close game"
            className="inline-flex size-[34px] cursor-pointer items-center justify-center rounded-full bg-[#1c1c1e] transition-all hover:bg-surface-hover active:scale-90"
          >
            <img src={closeIcon} alt="" width="18" height="18" />
          </button>
        </div>
      </div>

      {/* Falling parachutes play area */}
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
              className="absolute -translate-x-1/2 cursor-pointer touch-manipulation bg-transparent p-1 transition-transform active:scale-75"
            >
              {item.type === 'bomb' ? (
                <img
                  src={bombDropImg}
                  alt=""
                  width="48"
                  height="65"
                  draggable={false}
                  className="pointer-events-none block h-[65px] w-[48px] object-contain drop-shadow-[0_6px_16px_rgba(225,29,72,0.5)]"
                />
              ) : (
                <img
                  src={dollarDropImg}
                  alt=""
                  width="64"
                  height="64"
                  draggable={false}
                  className="pointer-events-none block size-[64px] object-contain drop-shadow-[0_6px_16px_rgba(41,167,25,0.45)]"
                />
              )}
            </button>
          ))}

        {/* Finished summary card */}
        {finished && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 px-4 backdrop-blur-xs">
            <div className="animate-scale-in flex w-full max-w-[360px] flex-col items-center gap-4 rounded-[22px] border border-white/10 bg-surface/95 p-6 text-center shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
              <img
                src={dollarDropImg}
                alt="Dollar Drop"
                width="84"
                height="84"
                className="animate-float block size-[84px] object-contain"
              />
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
                {bombsHit > 0 && (
                  <p className="mt-1 text-[12px] text-[#ff6b6b]">
                    Bombs hit: {bombsHit} (-{bombsHit * 3} pts)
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
          className={`animate-burst pointer-events-none fixed z-50 text-[22px] font-extrabold drop-shadow-lg ${
            burst.isBomb ? 'text-[#ff4d6d]' : 'text-[#8bf57f]'
          }`}
        >
          {burst.label}
        </span>
      ))}
    </div>
  )
}
