import {
  ChevronRightIcon,
  DocsIcon,
  GlobeIcon,
  PrivacyIcon,
  TelegramIcon,
  XSocialIcon,
  YouTubeIcon,
} from './Icons'

const MAIN_MENU_ITEMS = [
  { id: 'website', label: 'Visit Website', Icon: GlobeIcon },
  { id: 'docs', label: 'Moniebolt Docs', Icon: DocsIcon },
  { id: 'privacy', label: 'Privacy Policy', Icon: PrivacyIcon },
]

const SOCIAL_MENU_ITEMS = [
  {
    id: 'x',
    label: 'X',
    Icon: XSocialIcon,
    url: 'https://x.com/moniebolt?s=11&t=HXOkzz4LobwP4vNyZFK7Aw',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    Icon: TelegramIcon,
    url: 'https://t.me/moniebolt',
  },
  {
    id: 'youtube',
    label: 'Youtube',
    Icon: YouTubeIcon,
    url: 'https://www.youtube.com/@Moniebolt',
  },
]

export function DropdownMenu({
  menuView,
  setMenuView,
  onSelect,
  onClearChat,
  className = '',
}) {
  if (!menuView) return null

  const isSocialsOpen = menuView === 'socials'

  return (
    <div
      className={`animate-dropdown z-30 w-[240px] max-w-[calc(100vw-24px)] max-h-[calc(100dvh-84px)] overflow-y-auto rounded-[16px] border border-white/10 bg-[#202023]/95 backdrop-blur-xl shadow-[0_20px_56px_rgba(0,0,0,0.75)] sm:w-[260px] ${className}`}
      role="menu"
      aria-label="Navigation menu"
      data-node-id={isSocialsOpen ? '24:83' : '24:295'}
    >
      {MAIN_MENU_ITEMS.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          role="menuitem"
          className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between border-b border-white/10 bg-transparent px-[18px] py-[12px] text-left text-[15px] font-light leading-[1.35] text-white transition-all duration-200 hover:bg-white/[0.06] active:bg-white/[0.1] ${
            isSocialsOpen ? 'opacity-40' : 'opacity-100'
          }`}
          onClick={() => onSelect(label)}
        >
          <span>{label}</span>
          <Icon className="block size-[23px] shrink-0 text-white" />
        </button>
      ))}

      <button
        type="button"
        role="menuitem"
        aria-expanded={isSocialsOpen}
        className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between px-[18px] py-[12px] text-left text-[15px] font-light leading-[1.35] text-white transition-colors duration-150 hover:bg-white/[0.06] active:bg-white/[0.1] ${
          isSocialsOpen ? 'border-b border-white/10 bg-white/[0.05]' : 'bg-transparent'
        }`}
        onClick={() => setMenuView(isSocialsOpen ? 'main' : 'socials')}
        data-node-id="24:317"
      >
        <span>Socials</span>
        <span
          className={`inline-flex size-[23px] shrink-0 items-center justify-center transition-transform duration-200 ${
            isSocialsOpen ? 'rotate-90' : 'rotate-0'
          }`}
          aria-hidden="true"
        >
          <ChevronRightIcon className="block size-[25px] text-white" />
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          isSocialsOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
        aria-hidden={!isSocialsOpen}
      >
        <div className="overflow-hidden bg-white/[0.04]">
          {SOCIAL_MENU_ITEMS.map(({ id, label, Icon, url }, idx) => (
            <a
              key={id}
              role="menuitem"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isSocialsOpen ? 0 : -1}
              className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between bg-transparent px-[18px] py-[12px] text-left text-[15px] font-light leading-[1.35] text-white transition-colors duration-150 hover:bg-white/[0.07] active:bg-white/[0.12] ${
                idx < SOCIAL_MENU_ITEMS.length - 1 ? 'border-b border-white/10' : ''
              }`}
              onClick={() => onSelect(label)}
            >
              <span>{label}</span>
              <Icon className="block size-[23px] shrink-0 text-white" />
            </a>
          ))}
        </div>
      </div>

      {onClearChat && (
        <button
          type="button"
          role="menuitem"
          onClick={() => {
            onClearChat()
            setMenuView(null)
          }}
          className="flex min-h-[48px] w-full cursor-pointer items-center justify-between border-t border-white/10 bg-transparent px-[18px] py-[12px] text-left text-[16px] font-light leading-[1.35] text-[#ff6b6b] transition-colors duration-150 hover:bg-[#ff6b6b]/10 active:bg-[#ff6b6b]/15"
        >
          <span>Clear chat</span>
        </button>
      )}
    </div>
  )
}
