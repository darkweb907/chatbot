import { useState } from 'react'
import userProfileImg from '../../assets/figma/user-profile.jpg'
import { CheckIcon } from '../Icons'
import { LogoutIcon, WalletIcon } from './HomeIcons'
import { SheetShell } from './SheetShell'

export function ProfileSheet({
  user,
  connectedWallet,
  onToggleWallet,
  onLogout,
  onClose,
}) {
  const [connecting, setConnecting] = useState(false)
  const displayName = user?.nickname || user?.email?.split('@')[0] || 'John'

  function handleWalletClick() {
    if (connectedWallet) {
      onToggleWallet(null)
      return
    }
    setConnecting(true)
    window.setTimeout(() => {
      setConnecting(false)
      onToggleWallet('8xK9...m4Q2')
    }, 650)
  }

  return (
    <SheetShell
      title="Profile"
      onClose={onClose}
      nodeId="297:272"
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3.5 rounded-[14px] bg-surface p-3.5">
          <img
            src={userProfileImg}
            alt={`${displayName}'s profile`}
            width="48"
            height="48"
            className="block size-[48px] shrink-0 rounded-full object-cover object-[center_58%]"
          />
          <div className="min-w-0">
            <p className="truncate text-[16px] font-bold text-white">
              {displayName}
            </p>
            <p className="truncate text-[12px] text-muted">
              UID: 78964378590
            </p>
            <p className="truncate text-[11.5px] text-secondary">
              {user?.email}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            disabled={connecting}
            onClick={handleWalletClick}
            className={`flex h-[47px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] text-[15px] font-medium transition-all active:scale-[0.98] ${
              connectedWallet
                ? 'border border-brand/40 bg-brand/15 text-brand'
                : 'bg-brand text-white hover:bg-brand-hover'
            }`}
          >
            {connectedWallet ? (
              <>
                <CheckIcon className="size-[16px]" />
                <span>Wallet: {connectedWallet}</span>
              </>
            ) : (
              <>
                <WalletIcon className="size-[18px]" />
                <span>{connecting ? 'Connecting...' : 'Connect Wallet'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="flex h-[47px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-surface text-[15px] font-medium text-[#ff6b6b] transition-all hover:bg-surface-hover active:scale-[0.98]"
          >
            <LogoutIcon className="size-[18px]" />
            <span>Log out</span>
          </button>
        </div>
      </div>
    </SheetShell>
  )
}
