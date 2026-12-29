import { useEffect, useRef, useState } from 'react'
import closeIcon from '../../assets/figma/close-icon.svg'
import socialX from '../../assets/figma/social-x.png'
import socialTelegram from '../../assets/figma/social-telegram.png'
import socialYoutube from '../../assets/figma/social-youtube.png'
import moneiboltLogo from '../../assets/figma/moneibolt-logo.png'
import { CheckIcon } from '../Icons'
import { DollarDropIcon, TicketIcon, UsdtBadgeIcon, UsersIcon } from './HomeIcons'

function SheetShell({ title, subtitle, onClose, children, nodeId }) {
  return (
    <div
      className="animate-backdrop fixed inset-0 z-40 flex items-end justify-center bg-black/60 backdrop-blur-[2px] md:items-center md:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        data-node-id={nodeId}
        className="animate-sheet md:animate-modal relative max-h-[90dvh] w-full overflow-y-auto rounded-t-[18px] bg-black px-4 pt-12 pb-[max(24px,env(safe-area-inset-bottom))] md:max-w-[430px] md:rounded-[18px] md:border md:border-white/10 md:px-6 md:pt-12 md:pb-6 md:shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${title}`}
          className="absolute top-4 right-4 inline-flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-surface transition-colors hover:bg-surface-hover"
        >
          <img src={closeIcon} alt="" width="18" height="18" />
        </button>

        <div className="mb-5">
          <h2 className="text-[20px] font-bold leading-snug text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-[13px] text-muted">{subtitle}</p>
          )}
        </div>

        {children}
      </div>
    </div>
  )
}

export const INITIAL_TASKS = [
  { id: 'x', title: 'Follow us on X', reward: 1, iconType: 'img', icon: socialX },
  { id: 'tg', title: 'TG channel sub', reward: 1, iconType: 'img', icon: socialTelegram },
  { id: 'yt', title: 'Youtube channel sub', reward: 1, iconType: 'img', icon: socialYoutube },
  { id: 'airdrop', title: 'Claim MONEY airdrop', reward: 10, iconType: 'img', icon: moneiboltLogo },
  { id: 'invite', title: 'Invite 5 friends', reward: 5, iconType: 'users' },
]

export function TasksSheet({ completedIds, onCompleteTask, onClose }) {
  return (
    <SheetShell
      title="Tasks"
      subtitle="Complete tasks to earn campaign USDT credits"
      onClose={onClose}
      nodeId="263:1106"
    >
      <div className="flex flex-col gap-3">
        {INITIAL_TASKS.map((task, idx) => {
          const done = completedIds.includes(task.id)
          return (
            <div
              key={task.id}
              style={{ animationDelay: `${idx * 45}ms` }}
              className="animate-msg-left flex items-center gap-3 rounded-[14px] bg-surface px-3 py-2.5 transition-colors hover:bg-surface-hover"
            >
              <div className="flex size-[40px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-black/50">
                {task.iconType === 'img' ? (
                  <img
                    src={task.icon}
                    alt=""
                    className="size-[26px] object-contain"
                  />
                ) : (
                  <UsersIcon className="size-[20px] text-brand" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium text-white">
                  {task.title}
                </p>
                <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-secondary">
                  <UsdtBadgeIcon className="size-[14px] shrink-0" />
                  <span>{task.reward} USDT</span>
                </div>
              </div>

              {done ? (
                <span className="animate-pop inline-flex h-[34px] shrink-0 items-center gap-1 rounded-[10px] bg-brand/20 px-3 text-[12.5px] font-semibold text-brand">
                  <CheckIcon className="size-[12px]" />
                  Done
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onCompleteTask(task)}
                  className="inline-flex h-[34px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-brand px-3.5 text-[13px] font-semibold text-white transition-all hover:bg-brand-hover active:scale-90"
                >
                  Go
                </button>
              )}
            </div>
          )
        })}
      </div>
    </SheetShell>
  )
}

export function DropGameSheet({
  playPasses,
  freePassClaimed,
  onClaimFreePass,
  onFinishGame,
  onClose,
  onOpenTasks,
}) {
  const [phase, setPhase] = useState('lobby') // 'lobby' | 'playing' | 'done'
  const [timeLeft, setTimeLeft] = useState(15)
  const [score, setScore] = useState(0)
  const [lastReward, setLastReward] = useState(0)
  const [tokenPos, setTokenPos] = useState({ x: 50, y: 40 })
  const scoreRef = useRef(0)
  const completedRef = useRef(false)
  const finishRef = useRef(onFinishGame)

  useEffect(() => {
    finishRef.current = onFinishGame
  }, [onFinishGame])

  useEffect(() => {
    if (phase !== 'playing') return
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval)
          if (!completedRef.current) {
            completedRef.current = true
            const finalScore = scoreRef.current
            const reward = Math.max(0.1, Number((finalScore * 0.05).toFixed(2)))
            window.setTimeout(() => {
              setLastReward(reward)
              finishRef.current(reward, finalScore)
              setPhase('done')
            }, 0)
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(interval)
  }, [phase])

  function handleStart() {
    if (playPasses <= 0) return
    scoreRef.current = 0
    completedRef.current = false
    setScore(0)
    setLastReward(0)
    setTimeLeft(15)
    setTokenPos({ x: 45, y: 42 })
    setPhase('playing')
  }

  function handleTap() {
    scoreRef.current += 1
    setScore(scoreRef.current)
    setTokenPos({
      x: 15 + Math.floor(Math.random() * 70),
      y: 18 + Math.floor(Math.random() * 64),
    })
  }

  return (
    <SheetShell
      title="Dollar Drop"
      subtitle="Tap the falling $ token to earn campaign credits"
      onClose={onClose}
      nodeId="270:337"
    >
      {phase === 'lobby' && (
        <div className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-[16px] bg-surface">
            <div className="flex flex-col items-center gap-3 p-5">
              <DollarDropIcon className="animate-float size-[76px]" />
              <div className="flex w-full items-center justify-between pt-1">
                <div>
                  <p className="text-[16px] font-semibold text-white">
                    Dollar Drop
                  </p>
                  <div className="mt-1 flex items-center gap-1.5 text-[13px] text-secondary">
                    <TicketIcon className="size-[16px] text-brand" />
                    <span>{playPasses} Play Pass</span>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={playPasses <= 0}
                  onClick={handleStart}
                  className="inline-flex h-[38px] cursor-pointer items-center justify-center rounded-[10px] bg-brand px-5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Play
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenTasks}
              className="flex h-[44px] w-full cursor-pointer items-center justify-center border-t border-white/10 bg-transparent text-[13.5px] font-semibold text-brand transition-colors hover:bg-white/6"
            >
              Get more Play Pass
            </button>
          </div>

          <div className="flex items-center justify-between rounded-[14px] bg-surface px-4 py-3">
            <div className="flex items-center gap-2.5 text-[13.5px] text-white">
              <TicketIcon className="size-[18px] text-[#9bd45a]" />
              <span>
                {freePassClaimed
                  ? 'Free play claimed for today'
                  : '1 free play pass'}
              </span>
            </div>
            <button
              type="button"
              disabled={freePassClaimed}
              onClick={onClaimFreePass}
              className="inline-flex h-[34px] cursor-pointer items-center justify-center rounded-[10px] bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-muted"
            >
              {freePassClaimed ? 'Claimed' : 'Claim'}
            </button>
          </div>
        </div>
      )}

      {phase === 'playing' && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between rounded-[12px] bg-surface px-4 py-2.5 text-[13.5px] font-semibold">
            <span className="text-white">Score: {score}</span>
            <span className="text-brand">{timeLeft}s left</span>
          </div>
          <div className="relative h-[260px] w-full overflow-hidden rounded-[16px] border border-white/10 bg-[#111312]">
            <button
              type="button"
              onClick={handleTap}
              style={{
                left: `${tokenPos.x}%`,
                top: `${tokenPos.y}%`,
              }}
              aria-label="Tap dollar token"
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-100 active:scale-90"
            >
              <DollarDropIcon className="size-[58px] drop-shadow-[0_0_16px_rgba(41,167,25,0.65)]" />
            </button>
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className="animate-step-in flex flex-col items-center gap-4 rounded-[16px] bg-surface p-6 text-center">
          <DollarDropIcon className="animate-pop size-[64px]" />
          <div>
            <p className="text-[18px] font-bold text-white">Round complete!</p>
            <p className="mt-1 text-[13.5px] text-secondary">
              You tapped <span className="font-semibold text-white">{score}</span>{' '}
              tokens and earned{' '}
              <span className="font-semibold text-brand">
                +{lastReward.toFixed(2)} USDT
              </span>{' '}
              credits.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-brand text-[14px] font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Back to chat
          </button>
        </div>
      )}
    </SheetShell>
  )
}

export function AddBookmarkSheet({ onAdd, onClose }) {
  const [name, setName] = useState('Dollar Drop')
  const [command, setCommand] = useState('/earnings')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const cleanName = name.trim()
    let cleanCmd = command.trim()
    if (!cleanName) {
      setError('Enter a name for this bookmark.')
      return
    }
    if (!cleanCmd) {
      setError('Enter a command (e.g. /games).')
      return
    }
    if (!cleanCmd.startsWith('/')) cleanCmd = `/${cleanCmd}`
    onAdd({ id: `${Date.now()}`, name: cleanName, command: cleanCmd })
    onClose()
  }

  return (
    <SheetShell
      title="Add Bookmark"
      subtitle="Save a quick command to your command menu"
      onClose={onClose}
      nodeId="204:1695"
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-2">
          <label htmlFor="bookmark-name" className="text-[13.5px] text-secondary">
            Name
          </label>
          <input
            id="bookmark-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (error) setError('')
            }}
            placeholder="Dollar Drop"
            className="h-[45px] w-full rounded-[12px] bg-surface px-3 text-[14px] text-white outline-none placeholder:text-placeholder focus:ring-1 focus:ring-brand"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="bookmark-cmd" className="text-[13.5px] text-secondary">
            Command
          </label>
          <input
            id="bookmark-cmd"
            type="text"
            value={command}
            onChange={(e) => {
              setCommand(e.target.value)
              if (error) setError('')
            }}
            placeholder="/earnings"
            className="h-[45px] w-full rounded-[12px] bg-surface px-3 text-[14px] text-white outline-none placeholder:text-placeholder focus:ring-1 focus:ring-brand"
          />
        </div>

        {error && <p className="text-[12px] text-[#ff6b6b]">{error}</p>}

        <button
          type="submit"
          className="mt-1 flex h-[47px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-brand text-[15px] font-medium text-white transition-colors hover:bg-brand-hover"
        >
          Add Bookmark
        </button>
      </form>
    </SheetShell>
  )
}
