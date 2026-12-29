import { useState } from 'react'
import socialX from '../../assets/figma/social-x.png'
import socialTelegram from '../../assets/figma/social-telegram.png'
import socialYoutube from '../../assets/figma/social-youtube.png'
import dollarDropImg from '../../assets/figma/dollar-drop.png'
import moneiboltLogo from '../../assets/figma/moneibolt-logo.png'
import { CheckIcon } from '../Icons'
import { TicketIcon, UsdtBadgeIcon, UsersIcon } from './HomeIcons'
import { SheetShell } from './SheetShell'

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
  onStartFullscreen,
  onOpenGetMore,
  onClose,
}) {
  return (
    <SheetShell
      title="Dollar Drop"
      subtitle="Tap falling $ tokens for 30s to earn campaign credits"
      onClose={onClose}
      nodeId="270:337"
    >
      <div className="flex flex-col gap-3">
        <div className="overflow-hidden rounded-[16px] border border-white/8 bg-surface">
          <div className="flex flex-col items-center gap-3 p-5">
            <img
              src={dollarDropImg}
              alt="Dollar Drop"
              width="90"
              height="90"
              className="animate-float block size-[90px] object-contain"
            />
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
                onClick={onStartFullscreen}
                className="inline-flex h-[40px] cursor-pointer items-center justify-center rounded-[11px] bg-brand px-6 text-[14px] font-semibold text-white shadow-[0_6px_18px_rgba(41,167,25,0.3)] transition-all hover:bg-brand-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                Play
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenGetMore}
            className="flex h-[44px] w-full cursor-pointer items-center justify-center border-t border-white/10 bg-transparent text-[13.5px] font-semibold text-brand transition-colors hover:bg-brand/10"
          >
            Get more Play Pass
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-[14px] bg-surface px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5 text-[13.5px] text-white">
            <TicketIcon className="size-[18px] shrink-0 text-[#9bd45a]" />
            <span className="truncate">
              {freePassClaimed
                ? 'Claim free play in 23:59:59'
                : '1 free play pass'}
            </span>
          </div>
          <button
            type="button"
            disabled={freePassClaimed}
            onClick={onClaimFreePass}
            className="inline-flex h-[34px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-brand px-4 text-[13px] font-semibold text-white transition-all hover:bg-brand-hover active:scale-90 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-muted"
          >
            {freePassClaimed ? 'Claimed' : 'Claim'}
          </button>
        </div>
      </div>
    </SheetShell>
  )
}

export function AddBookmarkSheet({ onAdd, onClose }) {
  const [name, setName] = useState('Dollar Drop')
  const [command, setCommand] = useState('/dollardrop')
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
            placeholder="/dollardrop"
            className="h-[45px] w-full rounded-[12px] bg-surface px-3 text-[14px] text-white outline-none placeholder:text-placeholder focus:ring-1 focus:ring-brand"
          />
        </div>

        {error && <p className="text-[12px] text-[#ff6b6b]">{error}</p>}

        <button
          type="submit"
          className="mt-1 flex h-[47px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-brand text-[15px] font-medium text-white transition-all hover:bg-brand-hover active:scale-[0.98]"
        >
          Add Bookmark
        </button>
      </form>
    </SheetShell>
  )
}
