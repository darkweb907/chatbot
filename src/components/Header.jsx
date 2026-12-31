import moneiboltLogo from '../assets/figma/moneibolt-logo.png'
import userProfileImg from '../assets/figma/user-profile.jpg'
import menuIcon from '../assets/figma/menu-icon.png'
import { DropdownMenu } from './DropdownMenu'

export function Header({
  menuView,
  setMenuView,
  onMenuToggle,
  onMenuSelect,
  currentUser,
  profilePhoto = userProfileImg,
  onOpenProfile,
  onClearChat,
  hasChatInList,
}) {
  const displayName =
    currentUser?.nickname || currentUser?.email?.split('@')[0] || 'John'

  return (
    <header
      className={`animate-fade-down relative z-30 flex min-h-[60px] w-full shrink-0 items-center px-3 pt-[max(10px,env(safe-area-inset-top))] pb-2.5 sm:min-h-[64px] sm:px-4 md:h-[68px] md:px-5 md:py-0 ${
        currentUser
          ? 'bg-black'
          : 'bg-black/95 backdrop-blur-md md:h-[64px] md:border-b md:border-divider md:bg-sidebar/95'
      }`}
      data-node-id={currentUser ? '99:267' : '4:153'}
    >
      <div className="relative flex w-full items-center justify-between gap-2">
        {currentUser ? (
          /* Signed-in user pill matching Figma (99:268) on all screen sizes */
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label="Open profile"
            className="inline-flex min-w-0 cursor-pointer items-center gap-[10px] rounded-full bg-surface py-[4px] pl-[4px] pr-[16px] transition-all hover:bg-surface-hover active:scale-95"
            data-node-id="99:268"
            data-name="User profile"
          >
            <img
              src={profilePhoto}
              alt={`${displayName}'s profile`}
              width="36"
              height="36"
              className="block size-[36px] shrink-0 rounded-full object-cover object-[center_58%]"
            />
            <span className="truncate text-[17px] font-normal leading-[1.25] text-white">
              {displayName}
            </span>
          </button>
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
          className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full p-2.5 transition duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
            currentUser
              ? 'size-[44px] bg-surface hover:bg-surface-hover'
              : 'size-[42px] bg-surface hover:bg-surface-hover sm:size-[44px] md:size-[40px] md:bg-transparent md:hover:bg-surface'
          }`}
          aria-label="Open menu"
          aria-expanded={menuView !== null}
          aria-haspopup="menu"
          onClick={onMenuToggle}
          data-node-id="4:157"
          data-name="Expand botton"
        >
          <img
            className="block size-[24px] object-cover"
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
          onClearChat={currentUser && hasChatInList ? onClearChat : undefined}
          className="absolute top-[calc(100%+10px)] right-0"
        />
      </div>
    </header>
  )
}
