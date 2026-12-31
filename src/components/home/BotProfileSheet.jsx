import { useEffect, useState } from 'react'
import { CheckIcon } from '../Icons'
import { FlagIcon, VerifiedBadgeIcon } from './HomeIcons'
import { SheetShell } from './SheetShell'

const FLAG_REASONS = [
  'Spam or scam',
  'Misleading or fake rewards',
  'Impersonation',
  'Inappropriate content',
  'Other',
]

export function BotProfileSheet({
  bot,
  flagInfo = null,
  canFlag = true,
  onFlag,
  onClose,
}) {
  const [step, setStep] = useState('profile') // 'profile' | 'flag'
  const [reason, setReason] = useState(FLAG_REASONS[0])
  const [details, setDetails] = useState('')

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        if (step === 'flag') {
          setStep('profile')
        } else {
          onClose()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [step, onClose])

  if (!bot) return null

  const isFlagged = Boolean(flagInfo)

  function handleSubmitFlag(e) {
    e.preventDefault()
    if (!canFlag) return
    onFlag?.(bot, {
      reason,
      details: details.trim(),
      flaggedAt: Date.now(),
    })
    onClose()
  }

  if (step === 'flag') {
    return (
      <SheetShell
        title={`Flag ${bot.name}`}
        subtitle={`BID: ${bot.bid} — Tell us why you’re flagging this bot.`}
        onBack={() => setStep('profile')}
        onClose={onClose}
      >
        <form onSubmit={handleSubmitFlag} className="animate-step-in flex flex-col gap-4">
          <div
            className="flex flex-col gap-2"
            role="radiogroup"
            aria-label="Reason for flagging bot"
          >
            {FLAG_REASONS.map((option) => {
              const selected = reason === option
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setReason(option)}
                  className={`flex h-[46px] w-full cursor-pointer items-center justify-between rounded-[12px] border px-3.5 text-left text-[14.5px] transition-all active:scale-[0.99] ${
                    selected
                      ? 'border-[#ff6b6b]/60 bg-[#ff6b6b]/12 font-medium text-white'
                      : 'border-white/12 bg-surface/60 text-secondary hover:bg-surface hover:text-white'
                  }`}
                >
                  <span>{option}</span>
                  <span
                    className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? 'border-[#ff6b6b] bg-[#ff6b6b] text-white'
                        : 'border-white/25'
                    }`}
                  >
                    {selected && <CheckIcon className="size-[11px]" />}
                  </span>
                </button>
              )
            })}
          </div>

          {reason === 'Other' && (
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
              maxLength={240}
              placeholder="Add brief details (optional)"
              aria-label="Additional details"
              className="w-full resize-none rounded-[12px] border border-white/15 bg-surface px-3.5 py-2.5 text-[14px] text-white placeholder:text-muted focus:border-[#ff6b6b]/60 focus:outline-none"
            />
          )}

          <button
            type="submit"
            className="flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#e5484d] text-[15px] font-semibold text-white transition-all hover:bg-[#dc3b42] active:scale-[0.98]"
          >
            <FlagIcon className="size-[16px]" />
            <span>Submit Flag</span>
          </button>
        </form>
      </SheetShell>
    )
  }

  return (
    <SheetShell
      ariaLabel={`${bot.name} bot profile`}
      onClose={onClose}
    >
      <div className="flex flex-col items-center pt-1 pb-2 text-center">
        <div
          className={`flex size-[88px] shrink-0 items-center justify-center overflow-hidden rounded-full ${
            bot.avatarBg || 'bg-surface'
          }`}
        >
          <img
            src={bot.avatar}
            alt={bot.name}
            width="88"
            height="88"
            className={`block size-[88px] ${bot.avatarClassName || 'object-cover'}`}
          />
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5">
          <h2 className="text-[20px] font-bold leading-tight tracking-[-0.01em] text-white">
            {bot.name}
          </h2>
          {bot.verified !== false && (
            <VerifiedBadgeIcon className="size-[18px] shrink-0" />
          )}
        </div>

        <p className="mt-1.5 text-[13.5px] leading-normal text-muted tabular-nums">
          BID: {bot.bid}
        </p>

        {canFlag && (
          <>
            <button
              type="button"
              disabled={isFlagged}
              onClick={() => setStep('flag')}
              className={`relative mt-7 flex h-[48px] w-full items-center justify-center rounded-[12px] border px-4 text-[15.5px] font-medium transition-all ${
                isFlagged
                  ? 'cursor-default border-[#ff6b6b]/35 bg-[#ff6b6b]/10 text-[#ff6b6b]'
                  : 'cursor-pointer border-white/15 bg-transparent text-white hover:border-white/25 hover:bg-white/[0.06] active:scale-[0.98]'
              }`}
            >
              <FlagIcon
                className={`absolute left-4 size-[17px] ${
                  isFlagged ? 'text-[#ff6b6b]' : 'text-white'
                }`}
              />
              <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
            </button>

            {isFlagged && (
              <p className="mt-2.5 text-[12px] text-muted">
                Reported for {flagInfo.reason.toLowerCase()}.
              </p>
            )}
          </>
        )}
      </div>
    </SheetShell>
  )
}
