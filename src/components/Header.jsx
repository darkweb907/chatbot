import moneiboltLogo from '../assets/figma/moneibolt-logo.png'
import menuIcon from '../assets/figma/menu-icon.png'
import { DropdownMenu } from './DropdownMenu'

export function Header({ menuView, setMenuView, onMenuToggle, onMenuSelect }) {
  return (
    <header
      className="relative z-30 flex min-h-[60px] w-full shrink-0 items-center justify-between border-b border-divider/60 bg-black/80 px-3 py-2 pt-[max(8px,env(safe-area-inset-top))] backdrop-blur-md sm:h-[64px] sm:px-5 sm:py-0 md:border-divider md:bg-sidebar/95"
      data-node-id="4:153"
    >
      <div
        className="inline-flex min-w-0 items-center gap-2 rounded-full bg-surface py-1 pl-1 pr-3.5 md:gap-3 md:rounded-none md:bg-transparent md:p-0"
        data-node-id="4:154"
        data-name="Monibolt logo"
      >
        <img
          className="block size-[34px] shrink-0 rounded-full object-cover sm:size-[38px] md:size-[40px]"
          src={moneiboltLogo}
          alt="MoneiBolt logo"
          width="40"
          height="40"
        />
        <div className="flex min-w-0 flex-col">
          <span
            className="truncate text-[15px] font-bold leading-tight text-white sm:text-[16px] md:text-[15px] md:font-semibold"
            data-node-id="4:156"
          >
            MoneiBolt
          </span>
          <span className="hidden text-[12px] leading-tight text-muted sm:block">
            Campaign is live
          </span>
        </div>
      </div>

      <button
        type="button"
        className="inline-flex size-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface p-2 transition duration-150 hover:bg-surface-hover active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:size-[42px] md:size-[40px] md:bg-transparent md:hover:bg-surface"
        aria-label="Open menu"
        aria-expanded={menuView !== null}
        aria-haspopup="menu"
        onClick={onMenuToggle}
        data-node-id="4:157"
        data-name="Expand botton"
      >
        <img
          className="block size-[22px] object-cover md:size-[20px]"
          src={menuIcon}
          alt=""
          width="22"
          height="22"
        />
      </button>

      <DropdownMenu
        menuView={menuView}
        setMenuView={setMenuView}
        onSelect={onMenuSelect}
        className="absolute top-[calc(100%+6px)] right-3 sm:right-5"
      />
    </header>
  )
}
