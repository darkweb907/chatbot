import menuWeb from '../assets/figma/menu-web.png'
import menuDocs from '../assets/figma/menu-docs.png'
import menuPrivacy from '../assets/figma/menu-privacy.png'
import socialX from '../assets/figma/social-x.png'
import socialTelegram from '../assets/figma/social-telegram.png'
import socialYoutube from '../assets/figma/social-youtube.png'
import arrowForward from '../assets/figma/arrow-forward.svg'

const MAIN_MENU_ITEMS = [
  { id: 'website', label: 'Visit Website', icon: menuWeb },
  { id: 'docs', label: 'Moniebolt Docs', icon: menuDocs },
  { id: 'privacy', label: 'Privacy Policy', icon: menuPrivacy },
]

const SOCIAL_MENU_ITEMS = [
  { id: 'x', label: 'X', icon: socialX },
  { id: 'telegram', label: 'Telegram', icon: socialTelegram },
  { id: 'youtube', label: 'Youtube', icon: socialYoutube },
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
      {MAIN_MENU_ITEMS.map(({ id, label, icon }) => (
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
          <img
            src={icon}
            alt=""
            width="18"
            height="18"
            className="block size-[18px] shrink-0 object-contain"
          />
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
          className={`inline-flex size-[14px] shrink-0 items-center justify-center transition-transform duration-200 ${
            isSocialsOpen ? 'rotate-90' : 'rotate-0'
          }`}
          aria-hidden="true"
        >
          <img src={arrowForward} alt="" width="14" height="14" />
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          isSocialsOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
        aria-hidden={!isSocialsOpen}
      >
        <div className="overflow-hidden bg-white/[0.04]">
          {SOCIAL_MENU_ITEMS.map(({ id, label, icon }, idx) => (
            <button
              key={id}
              type="button"
              role="menuitem"
              tabIndex={isSocialsOpen ? 0 : -1}
              className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between bg-transparent px-[18px] py-[12px] text-left text-[15px] font-light leading-[1.35] text-white transition-colors duration-150 hover:bg-white/[0.07] active:bg-white/[0.12] ${
                idx < SOCIAL_MENU_ITEMS.length - 1 ? 'border-b border-white/10' : ''
              }`}
              onClick={() => onSelect(label)}
            >
              <span>{label}</span>
              <img
                src={icon}
                alt=""
                width="18"
                height="18"
                className="block size-[18px] shrink-0 object-contain"
              />
            </button>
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
          className="flex min-h-[48px] w-full cursor-pointer items-center justify-between border-t border-white/10 bg-transparent px-[18px] py-[12px] text-left text-[15px] font-medium leading-[1.35] text-[#ff6b6b] transition-colors duration-150 hover:bg-[#ff6b6b]/10 active:bg-[#ff6b6b]/15"
        >
          <span>Clear chat</span>
        </button>
      )}
    </div>
  )
}
