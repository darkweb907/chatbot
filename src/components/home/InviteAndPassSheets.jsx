import { useEffect, useRef, useState } from 'react'
import { BackArrowIcon, CheckIcon } from '../Icons'
import { UsersIcon, CopyIcon } from './HomeIcons'
import { SheetShell } from './SheetShell'

export function InviteFriendsSheet({
  friends,
  referralLink,
  onSimulateInvite,
  onCopyLink,
  onClose,
}) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(referralLink).catch(() => {})
    }
    setCopied(true)
    onCopyLink?.()
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <SheetShell
      title={`${friends.length} ${friends.length === 1 ? 'Friend' : 'Friends'}`}
      subtitle="Receive +1 Play Pass for every friend who joins"
      onClose={onClose}
      nodeId="263:1343"
    >
      <div className="flex flex-col gap-4">
        {/* Referral link card */}
        <div className="animate-msg-left flex flex-col gap-2.5 rounded-[14px] border border-white/8 bg-surface p-4">
          <span className="text-[12.5px] font-medium text-muted">
            Your invite link
          </span>
          <div className="flex items-center gap-2">
            <span className="flex h-[42px] min-w-0 flex-1 items-center truncate rounded-[10px] bg-black/45 px-3 text-[12.5px] text-secondary">
              {referralLink}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy invite link"
              className="inline-flex h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[10px] bg-white/10 px-4 text-[13px] font-semibold text-white transition-all hover:bg-white/18 active:scale-95"
            >
              {copied ? (
                <>
                  <CheckIcon className="size-[13px] text-brand" />
                  <span className="text-brand">Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="size-[14px]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Friend list */}
        {friends.length === 0 ? (
          <div className="animate-scale-in flex flex-col items-center gap-2 rounded-[16px] border border-dashed border-white/12 bg-surface/60 px-4 py-8 text-center">
            <span className="flex size-[50px] items-center justify-center rounded-full bg-brand/15 text-brand">
              <UsersIcon className="size-[24px]" />
            </span>
            <p className="mt-1 text-[14.5px] font-semibold text-white">
              No friends yet
            </p>
            <p className="max-w-[260px] text-[12.5px] leading-[1.5] text-muted">
              Share your link to invite friends and earn +1 Play Pass each time
              someone joins.
            </p>
          </div>
        ) : (
          <ul className="flex max-h-[220px] flex-col gap-2 overflow-y-auto pr-0.5">
            {friends.map((friend, idx) => (
              <li
                key={friend.id}
                style={{ animationDelay: `${idx * 45}ms` }}
                className="animate-msg-left flex items-center justify-between gap-3 rounded-[12px] bg-surface px-3 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-brand/20 text-[13px] font-bold text-brand">
                    {friend.name.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-medium text-white">
                      {friend.name}
                    </p>
                    <p className="text-[11px] text-muted">{friend.joinedAt}</p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                  <span aria-hidden="true" className="text-[14px] leading-none">🎟️</span>
                  +1
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2 pt-1">
          <button
            type="button"
            onClick={onSimulateInvite}
            className="flex h-[47px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-brand text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(41,167,25,0.28)] transition-all hover:bg-brand-hover active:scale-[0.98]"
          >
            Invite a friend
          </button>
          <p className="text-center text-[11px] text-muted">
            Demo preview: tapping adds a sample friend and grants +1 Play Pass.
          </p>
        </div>
      </div>
    </SheetShell>
  )
}

export function GetMorePlayPassSheet({
  onBack,
  onClose,
  onGoAirdrop,
  onGoInvite,
  onWatchAd,
}) {
  const [adProgress, setAdProgress] = useState(null) // null | 0..100
  const adTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (adTimerRef.current) window.clearInterval(adTimerRef.current)
    }
  }, [])

  function handleWatchAd() {
    if (adProgress !== null) return
    setAdProgress(0)
    let value = 0
    adTimerRef.current = window.setInterval(() => {
      value += 20
      if (value >= 100) {
        window.clearInterval(adTimerRef.current)
        adTimerRef.current = null
        setAdProgress(null)
        onWatchAd?.()
      } else {
        setAdProgress(value)
      }
    }, 260)
  }

  const options = [
    {
      id: 'airdrop',
      title: 'Claim $MONEY Airdrop',
      reward: '10/claim',
      onClick: onGoAirdrop,
      actionLabel: 'Go',
    },
    {
      id: 'invite',
      title: 'Invite new friends',
      reward: '1/invite',
      onClick: onGoInvite,
      actionLabel: 'Go',
    },
  ]

  return (
    <SheetShell
      title="Get more play pass"
      subtitle="Collect play passes to keep playing Dollar Drop"
      onClose={onClose}
      onBack={onBack}
      nodeId="273:736"
    >
      <div className="flex flex-col gap-3">
        {options.map((opt, idx) => (
          <div
            key={opt.id}
            style={{ animationDelay: `${idx * 50}ms` }}
            className="animate-msg-left flex min-h-[68px] items-center justify-between gap-3 rounded-[14px] bg-surface px-3.5 py-3 transition-colors hover:bg-surface-hover"
          >
            <div className="min-w-0">
              <p className="truncate text-[14.5px] font-medium text-white">
                {opt.title}
              </p>
              <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-secondary">
                <span aria-hidden="true" className="text-[14px] leading-none">🎟️</span>
                <span>{opt.reward}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={opt.onClick}
              className="inline-flex h-[34px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-brand px-3.5 text-[13px] font-semibold text-white transition-all hover:bg-brand-hover active:scale-90"
            >
              {opt.actionLabel}
            </button>
          </div>
        ))}

        {/* Watch Ads row */}
        <div
          style={{ animationDelay: '100ms' }}
          className="animate-msg-left flex min-h-[68px] flex-col justify-center gap-2.5 rounded-[14px] bg-surface px-3.5 py-3 transition-colors hover:bg-surface-hover"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-[14.5px] font-medium text-white">
                Watch Ads
              </p>
              <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-secondary">
                <span aria-hidden="true" className="text-[14px] leading-none">🎟️</span>
                <span>1/ad</span>
              </div>
            </div>
            <button
              type="button"
              disabled={adProgress !== null}
              onClick={handleWatchAd}
              className="inline-flex h-[38px] min-w-[56px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-brand px-4 text-[13px] font-semibold text-white transition-all hover:bg-brand-hover active:scale-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {adProgress !== null ? `${adProgress}%` : 'Go'}
            </button>
          </div>

          {adProgress !== null && (
            <div className="h-[5px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-brand transition-all duration-200"
                style={{ width: `${adProgress}%` }}
              />
            </div>
          )}
        </div>

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="mt-4 inline-flex cursor-pointer items-center justify-center gap-1.5 bg-transparent py-1 text-[13px] font-medium text-secondary transition-colors hover:text-white"
          >
            <BackArrowIcon className="size-[14px]" />
            <span>Back to Dollar Drop</span>
          </button>
        )}
      </div>
    </SheetShell>
  )
}
