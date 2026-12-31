import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import bombDropImg from '../../assets/figma/bomb-drop.png'
import dollarDropImg from '../../assets/figma/dropDollar.png'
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

const ROUND_SECONDS = 30
// Five evenly spaced lanes spanning left -> center -> right so drops stay balanced
const LANE_CENTERS = [12, 31, 50, 69, 88]

function shuffleArray(list) {
  const arr = [...list]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

function getDifficulty(remainingSeconds) {
  const progress = Math.min(
    1,
    Math.max(0, (ROUND_SECONDS - remainingSeconds) / ROUND_SECONDS)
  )
  // Smooth, steady rhythm with generous drop density so 50+ is very achievable
  const fallDuration = Number((3.3 - progress * 0.85).toFixed(2)) // 3.30s -> 2.45s
  const spawnDelay = Math.round(380 - progress * 140) // 380ms -> 240ms
  const bombChance = 0.14 + progress * 0.06
  return { progress, fallDuration, spawnDelay, bombChance }
}

function getLanePosition(laneIndex) {
  const center = LANE_CENTERS[laneIndex]
  // Tiny intra-lane offset so drops feel organic while never clustering one side
  const offset = (Math.random() - 0.5) * 4
  return Number(Math.max(9, Math.min(91, center + offset)).toFixed(2))
}

function createDropItem(id, remainingSeconds, laneIndex, options = {}) {
  const { fallDuration, bombChance } = getDifficulty(remainingSeconds)
  const { forceType, delay = 0 } = options
  const isBomb = forceType ? forceType === 'bomb' : Math.random() < bombChance
  return {
    id,
    type: isBomb ? 'bomb' : 'dollar',
    left: getLanePosition(laneIndex),
    duration: fallDuration,
    delay,
  }
}

function createOpeningWave() {
  const lanes = shuffleArray([0, 1, 2, 3, 4])
  const types = shuffleArray(['dollar', 'dollar', 'dollar', 'dollar', 'bomb'])
  const items = types.map((type, idx) =>
    createDropItem(idx + 1, ROUND_SECONDS, lanes[idx], {
      forceType: type,
      delay: Number((idx * 0.16).toFixed(2)),
    })
  )
  return {
    items,
    remainingLanes: lanes.slice(types.length),
    lastLane: lanes[types.length - 1],
  }
}

export function DropGameFullscreen({ onFinish, onClose, onToast }) {
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS)
  const [score, setScore] = useState(0)
  const [bombsHit, setBombsHit] = useState(0)
  const [finished, setFinished] = useState(false)
  const [lastReward, setLastReward] = useState(0)
  const [isSharing, setIsSharing] = useState(false)
  const [isShaking, setIsShaking] = useState(false)
  const [flashKey, setFlashKey] = useState(0)
  const [openingWave] = useState(() => createOpeningWave())
  const [items, setItems] = useState(() => openingWave.items)
  const [bursts, setBursts] = useState([])

  const nextIdRef = useRef(openingWave.items.length + 1)
  const laneBagRef = useRef(openingWave.remainingLanes)
  const lastLaneRef = useRef(openingWave.lastLane)
  const scoreRef = useRef(0)
  const timeLeftRef = useRef(ROUND_SECONDS)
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
        const next = Math.max(0, prev - 1)
        timeLeftRef.current = next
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
        return next
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [finished])

  // Balanced, rhythmic spawner using a shuffled 5-lane bag across the full width
  useEffect(() => {
    if (finished) return
    let timeoutId = null
    let cancelled = false

    function takeNextLane() {
      if (laneBagRef.current.length === 0) {
        const nextBag = shuffleArray([0, 1, 2, 3, 4])
        // Avoid spawning back-to-back in the exact same lane
        if (nextBag[0] === lastLaneRef.current) {
          const swapIdx = 1 + Math.floor(Math.random() * (nextBag.length - 1))
          const tmp = nextBag[0]
          nextBag[0] = nextBag[swapIdx]
          nextBag[swapIdx] = tmp
        }
        laneBagRef.current = nextBag
      }
      const lane = laneBagRef.current.shift()
      lastLaneRef.current = lane
      return lane
    }

    function scheduleNext() {
      if (cancelled) return
      const { spawnDelay } = getDifficulty(timeLeftRef.current)
      timeoutId = window.setTimeout(() => {
        if (cancelled) return
        const id = nextIdRef.current++
        const lane = takeNextLane()
        setItems((prev) => {
          // Only allow at most 1 bomb on screen at a time
          const hasActiveBomb = prev.some((item) => item.type === 'bomb')
          const nextItem = createDropItem(
            id,
            timeLeftRef.current,
            lane,
            hasActiveBomb ? { forceType: 'dollar' } : undefined
          )
          return [...prev, nextItem]
        })
        scheduleNext()
      }, spawnDelay)
    }

    scheduleNext()
    return () => {
      cancelled = true
      if (timeoutId) window.clearTimeout(timeoutId)
    }
  }, [finished])

  function handleItemExit(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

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
      },
    ])
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId))
    }, 650)
  }

  async function handleShareScore() {
    const shareText = `I collected ${score} ${score === 1 ? 'point' : 'points'} and earned ${lastReward.toFixed(2)} USDT playing Dollar Drop in the MonieBolt campaign!`
    const campaignUrl = 'https://moneibolt.app'

    setIsSharing(true)
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'My Dollar Drop score',
          text: shareText,
          url: campaignUrl,
        })
        return
      }

      if (!navigator.clipboard?.writeText) {
        onToast?.('Sharing is not available in this browser')
        return
      }

      await navigator.clipboard.writeText(`${shareText} ${campaignUrl}`)
      onToast?.('Score copied. Share it on social media!')
    } catch (error) {
      if (error.name !== 'AbortError') {
        onToast?.('Unable to share your score. Please try again.')
      }
    } finally {
      setIsSharing(false)
    }
  }

  const formattedTime = `00:${String(timeLeft).padStart(2, '0')}`

  return createPortal(
    <div
      className="animate-backdrop fixed inset-x-0 top-[var(--app-offset-top,0px)] z-[100] flex h-[var(--app-height,100dvh)] flex-col overflow-hidden bg-black select-none"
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
      {!finished && (
        <div className="relative z-20 flex items-center justify-between px-3 pt-[max(12px,calc(env(safe-area-inset-top)+8px))] pb-2 sm:px-5 md:px-8 md:pt-4">
          <div
            className={`inline-flex h-[36px] min-w-[62px] items-center justify-center rounded-full border-[1.5px] border-[#ef4444] bg-black/75 px-3 text-[13px] font-bold tracking-wide text-[#ef4444] tabular-nums transition-shadow sm:h-[40px] sm:min-w-[66px] sm:px-3.5 sm:text-[14px] ${
              timeLeft <= 10
                ? 'animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.55)]'
                : 'shadow-[0_0_12px_rgba(239,68,68,0.22)]'
            }`}
          >
            {formattedTime}
          </div>

          <span
            key={score}
            className="animate-pop min-w-[24px] text-right text-[24px] font-bold leading-none text-[#86ef74] tabular-nums sm:text-[28px]"
          >
            {score}
          </span>
        </div>
      )}

      {/* Falling parachutes play area */}
      <div
        className={`relative z-10 flex-1 overflow-hidden ${
          isShaking ? 'animate-shake' : ''
        }`}
      >
        {!finished &&
          items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => handleTapItem(item, e)}
              onAnimationEnd={() => handleItemExit(item.id)}
              aria-label={
                item.type === 'bomb'
                  ? 'Avoid bomb parachute'
                  : 'Tap dollar parachute'
              }
              style={{
                left: `${item.left}%`,
                top: 0,
                animation: `token-fall ${item.duration}s linear ${item.delay}s both`,
              }}
              className="absolute flex size-[82px] -translate-x-1/2 cursor-pointer items-center justify-center touch-manipulation bg-transparent p-1 transition-transform active:scale-75 sm:size-[96px]"
            >
              <img
                src={item.type === 'bomb' ? bombDropImg : dollarDropImg}
                alt=""
                width={item.type === 'bomb' ? 50 : 78}
                height={item.type === 'bomb' ? 68 : 78}
                draggable={false}
                className={`pointer-events-none block object-contain ${
                  item.type === 'bomb'
                    ? 'h-[68px] w-[50px] drop-shadow-[0_6px_14px_rgba(225,29,72,0.5)] sm:h-[84px] sm:w-[62px]'
                    : 'size-[78px] drop-shadow-[0_6px_14px_rgba(41,167,25,0.45)] sm:size-[92px]'
                }`}
              />
            </button>
          ))}

        {/* Finished summary card sitting directly over the chat wallpaper */}
        {finished && (
          <div className="absolute inset-0 flex items-center justify-center px-4">
            <div className="animate-scale-in flex w-full max-w-[360px] flex-col items-center gap-4 rounded-[22px] border border-white/8 bg-surface/95 p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-sm">
              <img
                src={dollarDropImg}
                alt="Dollar Drop"
                width="112"
                height="112"
                draggable={false}
                className="animate-float block size-[112px] object-contain"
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
                    No USDT reward. Collect at least 10 points.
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
                onClick={handleShareScore}
                disabled={isSharing}
                className="flex h-[47px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-white/12 bg-white/[0.06] text-[15px] font-semibold text-white transition-all hover:bg-white/[0.1] active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
              >
                <svg
                  className="size-[17px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" />
                </svg>
                {isSharing ? 'Sharing…' : 'Share score'}
              </button>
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
          className="animate-burst pointer-events-none fixed z-[110] text-[20px] font-extrabold whitespace-nowrap text-[#8bf57f] drop-shadow-lg"
        >
          {burst.label}
        </span>
      ))}
    </div>,
    document.body
  )
}
