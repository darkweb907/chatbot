import moneiboltLogo from '../assets/figma/moneibolt-logo.png'
import menuIcon from '../assets/figma/menu-icon.png'
import { DropdownMenu } from './DropdownMenu'
import { HOME_PAGES } from './home/HomeView'

export function Header({
  menuView,
  setMenuView,
  onMenuToggle,
  onMenuSelect,
  currentUser,
  activePage = 'home',
  onOpenProfile,
  onLogout,
}) {
  const activeMeta =
    HOME_PAGES.find((p) => p.id === activePage) || HOME_PAGES[0]
  const displayName =
    currentUser?.nickname || currentUser?.email?.split('@')[0] || 'John'
  const initial = displayName.charAt(0).toUpperCase()

  return (
    <header
      className="animate-fade-down relative z-30 flex min-h-[60px] w-full shrink-0 items-center bg-black/95 px-3 pt-[max(10px,env(safe-area-inset-top))] pb-2.5 backdrop-blur-md sm:min-h-[64px] sm:px-4 md:h-[64px] md:border-b md:border-divider md:bg-sidebar/95 md:px-5 md:py-0"
      data-node-id="4:153"
    >
      <div className="relative flex w-full items-center justify-between gap-2">
        {currentUser ? (
          <>
            {/* Mobile signed-in user pill matching Figma (99:268) */}
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Open profile"
              className="inline-flex min-w-0 cursor-pointer items-center gap-2 rounded-[22px] bg-surface py-1 pl-1 pr-3.5 transition-all hover:bg-surface-hover active:scale-95 md:hidden"
              data-node-id="99:268"
              data-name="User profile"
            >
              <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-brand text-[14px] font-bold text-white sm:size-[36px] sm:text-[15px]">
                {initial}
              </span>
              <span className="truncate text-[15px] font-bold leading-[1.3] text-white sm:text-[16px]">
                {displayName}
              </span>
            </button>

            {/* Desktop active view header */}
            <div className="hidden min-w-0 items-center gap-3 md:flex">
              <img
                className="block size-[40px] shrink-0 object-cover"
                src={moneiboltLogo}
                alt="MoneiBolt logo"
                width="40"
                height="40"
              />
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-[15px] font-semibold leading-tight text-white">
                  {activeMeta.label}
                </span>
                <span className="truncate text-[12px] leading-tight text-muted">
                  {activeMeta.subtitle}
                </span>
              </div>
            </div>
          </>
        ) : (
          <div
            className="inline-flex min-w-0 items-center gap-2 rounded-[22px] bg-surface py-1 pl-1 pr-3.5 md:gap-3 md:rounded-none md:bg-transparent md:p-0"
            data-node-id="4:154"
            data-name="Monibolt logo"
          >
            <img
              className="block size-[34px] shrink-0 object-cover sm:size-[36px] md:size-[40px]"
              src={moneiboltLogo}
              alt="MoneiBolt logo"
              width="36"
              height="36"
            />
            <div className="flex min-w-0 flex-col">
              <span
                className="truncate text-[16px] font-bold leading-[1.4] text-white sm:text-[17px] md:text-[15px] md:font-semibold md:leading-tight"
                data-node-id="4:156"
              >
                MoneiBolt
              </span>
              <span className="hidden text-[12px] leading-tight text-muted md:block">
                Campaign is live
              </span>
            </div>
          </div>
        )}

        <button
          type="button"
          className="inline-flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface p-2.5 transition duration-150 hover:bg-surface-hover active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:size-[44px] md:size-[40px] md:bg-transparent md:hover:bg-surface"
          aria-label="Open menu"
          aria-expanded={menuView !== null}
          aria-haspopup="menu"
          onClick={onMenuToggle}
          data-node-id="4:157"
          data-name="Expand botton"
        >
          <img
            className="block size-[22px] object-cover sm:size-[24px] md:size-[20px]"
            src={menuIcon}
            alt=""
            width="24"
            height="24"
          />
        </button>

        <DropdownMenu
          menuView={menuView}
          setMenuView={setMenuView}
          onSelect={onMenuSelect}
          onLogout={currentUser ? onLogout : undefined}
          className="absolute top-[calc(100%+10px)] right-0"
        />
      </div>
    </header>
  )
}
