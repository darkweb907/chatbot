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
  { id: 'x', label: 'X', Icon: XSocialIcon },
  { id: 'telegram', label: 'Telegram', Icon: TelegramIcon },
  { id: 'youtube', label: 'Youtube', Icon: YouTubeIcon },
]

export function DropdownMenu({
  menuView,
  setMenuView,
  onSelect,
  onLogout,
  className = '',
}) {
  if (!menuView) return null

  const isSocialsOpen = menuView === 'socials'

  return (
    <div
      className={`animate-dropdown z-30 w-[268px] max-w-[calc(100vw-24px)] max-h-[calc(100dvh-84px)] overflow-y-auto rounded-[16px] border border-white/10 bg-[#202023]/95 backdrop-blur-xl shadow-[0_20px_56px_rgba(0,0,0,0.75)] sm:w-[288px] ${className}`}
      role="menu"
      aria-label="Navigation menu"
      data-node-id={isSocialsOpen ? '24:83' : '24:295'}
    >
      {MAIN_MENU_ITEMS.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          role="menuitem"
          className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between border-b border-white/10 bg-transparent px-[18px] py-[12px] text-left text-[15px] font-semibold leading-[1.35] text-white transition-all duration-200 hover:bg-white/[0.06] active:bg-white/[0.1] ${
            isSocialsOpen ? 'opacity-40' : 'opacity-100'
          }`}
          onClick={() => onSelect(label)}
        >
          <span>{label}</span>
          <Icon className="size-[20px] shrink-0 text-white" />
        </button>
      ))}

      <button
        type="button"
        role="menuitem"
        aria-expanded={isSocialsOpen}
        className={`flex min-h-[48px] w-full cursor-pointer items-center justify-start gap-[10px] px-[18px] py-[12px] text-left text-[15px] font-semibold leading-[1.35] text-white transition-colors duration-150 hover:bg-white/[0.06] active:bg-white/[0.1] ${
          isSocialsOpen ? 'border-b border-white/10 bg-white/[0.05]' : 'bg-transparent'
        }`}
        onClick={() => setMenuView(isSocialsOpen ? 'main' : 'socials')}
        data-node-id="24:317"
      >
        <span
          className={`inline-flex size-[20px] shrink-0 items-center justify-center transition-transform duration-200 ${
            isSocialsOpen ? 'rotate-90' : 'rotate-0'
          }`}
          aria-hidden="true"
        >
          <ChevronRightIcon className="size-[20px]" />
        </span>
        <span>Socials</span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          isSocialsOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
        aria-hidden={!isSocialsOpen}
      >
        <div className="overflow-hidden bg-white/[0.04]">
          {SOCIAL_MENU_ITEMS.map(({ id, label, Icon }, idx) => (
            <button
              key={id}
              type="button"
              role="menuitem"
              tabIndex={isSocialsOpen ? 0 : -1}
              className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between bg-transparent py-[12px] pr-[18px] pl-[48px] text-left text-[15px] font-semibold leading-[1.35] text-white transition-colors duration-150 hover:bg-white/[0.07] active:bg-white/[0.12] ${
                idx < SOCIAL_MENU_ITEMS.length - 1 ? 'border-b border-white/10' : ''
              }`}
              onClick={() => onSelect(label)}
            >
              <span>{label}</span>
              <Icon className="size-[20px] shrink-0 text-white" />
            </button>
          ))}
        </div>
      </div>

      {onLogout && (
        <button
          type="button"
          role="menuitem"
          onClick={onLogout}
          className="flex min-h-[48px] w-full cursor-pointer items-center justify-between border-t border-white/10 bg-transparent px-[18px] py-[12px] text-left text-[15px] font-semibold leading-[1.35] text-[#ff6b6b] transition-colors duration-150 hover:bg-white/[0.06] active:bg-white/[0.1]"
        >
          <span>Log out</span>
        </button>
      )}
    </div>
  )
}
