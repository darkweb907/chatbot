import moneiboltLogo from '../../assets/figma/moneibolt-logo.png'
import { DoubleCheckIcon, VerifiedBadgeIcon } from './HomeIcons'

function BubbleTailLeft({ className = '' }) {
  return (
    <svg
      className={className}
      width="11"
      height="16"
      viewBox="0 0 11 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11 0C11 6.6 9.3 11.4 1.3 14.3C0.2 14.7 0.45 16 1.7 16H11V0Z"
        fill="currentColor"
      />
    </svg>
  )
}

function BubbleTailRight({ className = '' }) {
  return (
    <svg
      className={className}
      width="11"
      height="16"
      viewBox="0 0 11 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 0C0 6.6 1.7 11.4 9.7 14.3C10.8 14.7 10.55 16 9.3 16H0V0Z"
        fill="currentColor"
      />
    </svg>
  )
}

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
      className={`animate-msg-left flex items-end justify-start gap-3 pl-0.5 ${className}`}
    >
      <img
        src={avatar || moneiboltLogo}
        alt=""
        width="26"
        height="26"
        className="block size-[26px] shrink-0 rounded-full object-cover sm:size-[28px]"
      />

      {/* Wrapper carries drop-shadow so bubble + curly tail read as one shape */}
      <div className="relative min-w-0 max-w-[calc(100%-46px)] w-fit drop-shadow-[0_6px_18px_rgba(0,0,0,0.42)] sm:max-w-[340px] md:max-w-[400px] lg:max-w-[440px]">
        <div className="overflow-hidden rounded-[16px] rounded-bl-none bg-[#1c1c1e]">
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
                  className="flex h-[42px] w-full cursor-pointer items-center justify-center border-t border-white/10 bg-transparent px-3 text-[13.5px] font-semibold text-brand transition-colors duration-150 hover:bg-white/[0.06] active:bg-white/[0.1]"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Curly bottom-left tail */}
        <BubbleTailLeft className="pointer-events-none absolute bottom-0 -left-[10px] text-[#1c1c1e]" />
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
      className="animate-msg-right flex justify-end pr-[10px]"
    >
      {/* Wrapper carries drop-shadow so bubble + curly tail read as one shape */}
      <div className="relative w-fit max-w-[82%] drop-shadow-[0_6px_18px_rgba(0,0,0,0.38)] sm:max-w-[300px] md:max-w-[360px]">
        <div className="overflow-hidden rounded-[16px] rounded-br-none bg-[#1f4d18] px-3 py-2 text-white">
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

          <div className="flex items-end gap-3">
            <p className="break-words text-[13px] leading-[1.4] text-white sm:text-[13.5px]">
              {text}
            </p>
            <span className="flex shrink-0 items-center gap-1 text-[10px] leading-none text-white/75">
              <span>{timestamp}</span>
              <DoubleCheckIcon className="size-[13px] text-[#8bf57f]" />
            </span>
          </div>
        </div>

        {/* Curly bottom-right tail */}
        <BubbleTailRight className="pointer-events-none absolute bottom-0 -right-[10px] text-[#1f4d18]" />
      </div>
    </div>
  )
}
