import menuWeb from '../assets/figma/menu-web.png'
import menuDocs from '../assets/figma/menu-docs.png'
import menuPrivacy from '../assets/figma/menu-privacy.png'
import arrowForward from '../assets/figma/arrow-forward.svg'
import arrowDown from '../assets/figma/arrow-down.svg'
import socialX from '../assets/figma/social-x.png'
import socialTelegram from '../assets/figma/social-telegram.png'
import socialYoutube from '../assets/figma/social-youtube.png'

export const MAIN_MENU_ITEMS = [
  { id: 'website', label: 'Visit Website', icon: menuWeb },
  { id: 'docs', label: 'Moniebolt Docs', icon: menuDocs },
  { id: 'privacy', label: 'Privacy Policy', icon: menuPrivacy },
]

export const SOCIAL_MENU_ITEMS = [
  { id: 'x', label: 'X', icon: socialX },
  { id: 'telegram', label: 'Telegram', icon: socialTelegram },
  { id: 'youtube', label: 'Youtube', icon: socialYoutube },
]

export function DropdownMenu({ menuView, setMenuView, onSelect, className = '' }) {
  if (menuView === 'main') {
    return (
      <div
        className={`animate-dropdown z-30 w-[189px] overflow-hidden rounded-[12px] bg-surface shadow-[0_12px_32px_rgba(0,0,0,0.55)] ${className}`}
        role="menu"
        aria-label="Navigation menu"
        data-node-id="24:295"
      >
        {MAIN_MENU_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            className="flex h-[32px] w-full cursor-pointer items-center justify-between border-b-[0.7px] border-divider bg-transparent pl-[22px] pr-[10px] text-left text-[14px] font-normal leading-normal text-white transition-colors duration-100 hover:bg-white/6"
            onClick={() => onSelect(item.label)}
          >
            <span>{item.label}</span>
            <img
              className="block size-[14px] shrink-0 object-cover"
              src={item.icon}
              alt=""
              width="14"
              height="14"
            />
          </button>
        ))}
        <button
          type="button"
          role="menuitem"
          className="flex h-[32px] w-full cursor-pointer items-center justify-start gap-[4px] bg-transparent pl-[5px] pr-[10px] text-left text-[14px] font-normal leading-normal text-white transition-colors duration-100 hover:bg-white/6"
          onClick={() => setMenuView('socials')}
          data-node-id="24:317"
        >
          <span
            className="inline-flex size-[14px] shrink-0 items-center justify-center"
            aria-hidden="true"
          >
            <img
              className="block shrink-0"
              src={arrowForward}
              alt=""
              width="14"
              height="14"
            />
          </span>
          <span>Socials</span>
        </button>
      </div>
    )
  }

  if (menuView === 'socials') {
    return (
      <div
        className={`animate-dropdown z-30 w-[189px] overflow-hidden rounded-[12px] bg-submenu shadow-[0_12px_32px_rgba(0,0,0,0.55)] ${className}`}
        role="menu"
        aria-label="Socials menu"
        data-node-id="24:83"
      >
        <button
          type="button"
          role="menuitem"
          className="flex h-[32px] w-full cursor-pointer items-center justify-start gap-[4px] border-b-[0.7px] border-divider bg-transparent pl-[5px] pr-[10px] text-left text-[14px] font-medium leading-normal text-white transition-colors duration-100 hover:bg-white/6"
          onClick={() => setMenuView('main')}
        >
          <span
            className="inline-flex size-[14px] shrink-0 items-center justify-center"
            aria-hidden="true"
          >
            <img
              className="block shrink-0"
              src={arrowDown}
              alt=""
              width="12"
              height="7.41"
            />
          </span>
          <span>Socials</span>
        </button>
        {SOCIAL_MENU_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            className={`flex h-[32px] w-full cursor-pointer items-center justify-between bg-transparent pl-[22px] pr-[10px] text-left text-[14px] font-normal leading-normal text-white transition-colors duration-100 hover:bg-white/6 ${
              idx < SOCIAL_MENU_ITEMS.length - 1
                ? 'border-b-[0.7px] border-divider'
                : ''
            }`}
            onClick={() => onSelect(item.label)}
          >
            <span>{item.label}</span>
            <img
              className="block size-[14px] shrink-0 object-cover"
              src={item.icon}
              alt=""
              width="14"
              height="14"
            />
          </button>
        ))}
      </div>
    )
  }

  return null
}
