import moneiboltLogo from '../../assets/figma/moneibolt-logo.png'
import { DoubleCheckIcon, VerifiedBadgeIcon } from './HomeIcons'

export function BotMessageBubble({
  sender = 'MoneiBolt',
  avatar,
  timestamp = '9:41 AM',
  actions = [],
  delay = 0,
  children,
  className = '',
}) {
  return (
    <div
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
      className={`animate-msg-left flex items-end gap-2 ${className}`}
    >
      <img
        src={avatar || moneiboltLogo}
        alt=""
        width="26"
        height="26"
        className="block size-[26px] shrink-0 rounded-full object-cover sm:size-[28px]"
      />
      <div className="relative min-w-0 max-w-[calc(100%-36px)] overflow-hidden rounded-[16px] rounded-bl-[4px] border border-white/6 bg-surface/95 shadow-[0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-xs sm:max-w-[340px] md:max-w-[400px] lg:max-w-[440px]">
        <div className="flex items-center gap-1.5 px-3 pt-2.5 pb-1">
          <span className="text-[12.5px] font-semibold leading-tight text-brand sm:text-[13px]">
            {sender}
          </span>
          <VerifiedBadgeIcon className="size-[13px] shrink-0" />
        </div>

        <div className="text-[12.5px] leading-[1.5] text-white/95 sm:text-[13px] md:text-[13.5px]">
          {children}
          <div className="flex justify-end px-3 pt-1 pb-2">
            <span className="text-[10.5px] leading-none text-muted">
              {timestamp}
            </span>
          </div>
        </div>

        {actions.length > 0 && (
          <div className="flex flex-col">
            {actions.map((action) => (
              <button
                key={action.label}
                type="button"
                onClick={action.onClick}
                className="flex h-[42px] w-full cursor-pointer items-center justify-center border-t border-white/10 bg-transparent px-3 text-[13.5px] font-semibold text-brand transition-all duration-150 hover:bg-brand/10 active:scale-[0.99] active:bg-brand/15"
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function UserMessageBubble({
  text,
  timestamp = '9:41 AM',
  delay = 0,
  replyTo = null,
}) {
  return (
    <div
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
      className="animate-msg-right flex justify-end"
    >
      <div className="max-w-[85%] overflow-hidden rounded-[16px] rounded-br-[4px] bg-[#1f4d18] px-3 py-2 text-white shadow-[0_8px_22px_rgba(0,0,0,0.35)] sm:max-w-[300px] md:max-w-[360px]">
        {replyTo && (
          <div className="mb-1.5 flex items-center gap-2 rounded-[8px] border-l-2 border-[#6ee75f] bg-black/25 px-2.5 py-1.5">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-semibold text-[#8bf57f]">
                  {replyTo.sender || 'MoneiBolt'}
                </span>
                <VerifiedBadgeIcon className="size-[11px] shrink-0" />
              </div>
              <p className="truncate text-[11px] text-white/80">
                {replyTo.text}
              </p>
            </div>
            {replyTo.thumbnail && (
              <div className="shrink-0">{replyTo.thumbnail}</div>
            )}
          </div>
        )}

        <div className="flex items-end justify-between gap-3">
          <p className="break-words text-[13px] leading-[1.4] text-white sm:text-[13.5px]">
            {text}
          </p>
          <span className="flex shrink-0 items-center gap-1 text-[10px] leading-none text-white/70">
            <span>{timestamp}</span>
            <DoubleCheckIcon className="size-[13px] text-[#8bf57f]" />
          </span>
        </div>
      </div>
    </div>
  )
}
