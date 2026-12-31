import moneiboltLogo from '../../assets/figma/moneibolt-logo.png'
import { DoubleCheckIcon, VerifiedBadgeIcon } from './HomeIcons'

function BubbleTailLeft({ className = '' }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 0H22V22C16.5 21.8 12 20.3 8.8 17.5C6.5 19.8 3.2 21.5 0.6 21.2C0 21.2 0 20.5 0.5 20C4 16.8 6.8 12.4 8 7V0Z"
        fill="currentColor"
      />
    </svg>
  )
}

function BubbleTailRight({ className = '' }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 0H0V18C4.4 18 7.8 16.9 10.2 14.9C12.1 16.6 14.8 17.6 17.2 17.5C17.8 17.5 17.9 16.9 17.5 16.6C14.4 14.2 12 10.5 12 5.5V0Z"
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
  onAvatarClick,
  children,
  className = '',
}) {
  const isCustomAvatar = avatar && typeof avatar !== 'string'
  const avatarNode = isCustomAvatar ? (
    avatar
  ) : (
    <img
      src={avatar || moneiboltLogo}
      alt=""
      width="24"
      height="24"
      className="block size-[24px] shrink-0 rounded-full object-cover"
    />
  )

  return (
    <div
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
      className={`animate-msg-left flex max-w-[82%] items-end justify-start gap-[9px] self-start sm:max-w-[74%] md:max-w-[400px] lg:max-w-[440px] xl:max-w-[460px] ${className}`}
    >
      {onAvatarClick ? (
        <button
          type="button"
          onClick={onAvatarClick}
          aria-label={`View ${sender} bot profile`}
          title={`${sender} profile`}
          className="mb-[2px] inline-flex size-[24px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-95"
        >
          {avatarNode}
        </button>
      ) : (
        <span className="mb-[2px] inline-flex size-[24px] shrink-0 items-center justify-center overflow-hidden rounded-full">
          {avatarNode}
        </span>
      )}

      {/* Wrapper carries drop-shadow so bubble + tail read as one seamless shape */}
      <div className="relative w-fit min-w-0 max-w-full drop-shadow-[0_6px_18px_rgba(0,0,0,0.42)]">
        <div className="font-ios relative z-10 overflow-hidden rounded-[18px] rounded-bl-[12px] bg-[#242625]">
          <div className="flex h-[32px] items-center gap-[2px] bg-[#242625] px-3.5 py-1 sm:h-[34px]">
            <span className="text-[13.5px] font-semibold leading-tight tracking-[-0.01em] text-white sm:text-[14px]">
              {sender}
            </span>
            <VerifiedBadgeIcon className="size-[14px] shrink-0 sm:size-[15px]" />
          </div>

          <div className="text-[14.5px] font-normal leading-[1.4] tracking-[-0.005em] text-[#f5f6f7] sm:text-[15px] [&>p:first-child]:pt-0">
            {children}
            <div className="flex justify-end px-3.5 pt-0.5 pb-2">
              <span className="text-[11px] leading-none text-[#8696a0] tabular-nums">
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
                  className={`flex h-[46px] w-full cursor-pointer items-center justify-center border-t border-white/10 bg-transparent px-4 text-[14.5px] transition-colors duration-150 hover:bg-white/[0.06] active:bg-white/[0.1] ${
                    action.danger
                      ? 'font-normal text-[#ff6b6b]'
                      : 'font-medium text-brand'
                  }`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Subtle iMessage-style bottom-left tail */}
        <BubbleTailLeft className="pointer-events-none absolute bottom-0 -left-[7px] z-0 text-[#242625]" />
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
      className="animate-msg-right flex w-full justify-end self-end pr-[6px]"
    >
      {/* Wrapper carries drop-shadow so bubble + tail read as one seamless shape */}
      <div className="relative min-w-0 w-fit max-w-[72%] drop-shadow-[0_6px_18px_rgba(0,0,0,0.38)] sm:max-w-[66%] md:max-w-[360px] lg:max-w-[400px]">
        <div
          className={`font-ios relative z-10 overflow-hidden rounded-[18px] rounded-br-[12px] bg-[#1f4d18] text-white ${
            replyTo ? 'p-[4px] pb-2' : 'px-3.5 py-2'
          }`}
        >
          {replyTo && (
            <div className="mb-1.5 flex w-full items-center gap-2 rounded-[14px] border-l-[4px] border-[#6ee75f] bg-black/25 px-2.5 py-1.5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-[4px]">
                  <span className="text-[12.5px] font-semibold leading-tight text-white">
                    {replyTo.sender || 'MoneiBolt'}
                  </span>
                  <VerifiedBadgeIcon className="size-[12px] shrink-0" />
                </div>
                <p className="mt-0.5 line-clamp-3 text-[12.5px] leading-[1.35] text-white/85">
                  {replyTo.text}
                </p>
              </div>
              {replyTo.thumbnail && (
                <div className="shrink-0">{replyTo.thumbnail}</div>
              )}
            </div>
          )}

          <div
            className={`flex w-full items-end justify-between gap-3 ${
              replyTo ? 'px-2.5 pt-0.5' : ''
            }`}
          >
            <p className="min-w-0 break-words text-[14.5px] font-normal leading-[1.4] tracking-[-0.005em] text-white sm:text-[15px]">
              {text}
            </p>
            <span className="flex shrink-0 items-center gap-1 text-[10.5px] leading-none text-white/80 tabular-nums">
              <span>{timestamp}</span>
              <DoubleCheckIcon className="size-[13px] text-[#8bf57f]" />
            </span>
          </div>
        </div>

        {/* Subtle iMessage-style bottom-right tail */}
        <BubbleTailRight className="pointer-events-none absolute bottom-0 -right-[5px] z-0 text-[#1f4d18]" />
      </div>
    </div>
  )
}
