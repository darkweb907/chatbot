import moneiboltLogo from '../assets/figma/moneibolt-logo.png'
import menuIcon from '../assets/figma/menu-icon.png'
import statusCellular from '../assets/figma/status-cellular.svg'
import statusWifi from '../assets/figma/status-wifi.svg'
import statusBattery from '../assets/figma/status-battery.svg'
import { DropdownMenu } from './DropdownMenu'

export function Header({ menuView, setMenuView, onMenuToggle, onMenuSelect }) {
  return (
    <header
      className="relative z-30 flex h-[118px] w-full shrink-0 flex-col justify-between bg-black md:h-[64px] md:justify-center md:border-b md:border-divider md:bg-sidebar/95 md:backdrop-blur"
      data-node-id="4:153"
    >
      {/* iOS Status Bar (mobile only) */}
      <div
        className="mt-[4px] flex h-[42px] items-center justify-between px-[15.64px] pt-[20.53px] md:hidden"
        data-node-id="3:128"
        data-name="Status Bar"
      >
        <div
          className="flex max-w-[105.58px] flex-1 items-center justify-center pt-[1.955px] font-ios text-[16px] font-semibold leading-[21.507px] text-white"
          data-node-id="3:129"
        >
          <span>9:41</span>
        </div>
        <div
          className="flex max-w-[105.58px] flex-1 items-center justify-center gap-[6.843px] pt-[0.978px]"
          data-node-id="3:131"
          aria-hidden="true"
        >
          <img
            className="block shrink-0"
            src={statusCellular}
            alt=""
            width="18.77"
            height="11.95"
          />
          <img
            className="block shrink-0"
            src={statusWifi}
            alt=""
            width="16.76"
            height="12.05"
          />
          <img
            className="block shrink-0"
            src={statusBattery}
            alt=""
            width="26.72"
            height="12.71"
          />
        </div>
      </div>

      {/* Mobile logo pill / Desktop chat header */}
      <div className="relative flex items-center justify-between pb-[7px] pl-[11px] pr-[14px] md:px-5 md:py-0">
        <div
          className="inline-flex items-center gap-[5px] rounded-[22px] bg-surface py-[4px] pl-[3px] pr-[14px] md:gap-3 md:rounded-none md:bg-transparent md:p-0"
          data-node-id="4:154"
          data-name="Monibolt logo"
        >
          <img
            className="block size-[36px] shrink-0 object-cover md:size-[40px]"
            src={moneiboltLogo}
            alt="MoneiBolt logo"
            width="36"
            height="36"
          />
          <div className="flex flex-col">
            <span
              className="whitespace-nowrap text-[17px] font-bold leading-[1.5] text-white md:text-[15px] md:font-semibold md:leading-tight"
              data-node-id="4:156"
            >
              MoneiBolt
            </span>
            <span className="hidden text-[12px] leading-tight text-muted md:block">
              Campaign is live
            </span>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex size-[44px] cursor-pointer items-center justify-center rounded-[22px] bg-surface p-[10px] transition duration-150 hover:bg-surface-hover active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:size-[40px] md:rounded-full md:bg-transparent md:hover:bg-surface"
          aria-label="Open menu"
          aria-expanded={menuView !== null}
          aria-haspopup="menu"
          onClick={onMenuToggle}
          data-node-id="4:157"
          data-name="Expand botton"
        >
          <img
            className="block size-[24px] object-cover md:size-[20px]"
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
          className="absolute top-[50px] right-[14px] md:top-[48px] md:right-5"
        />
      </div>
    </header>
  )
}
