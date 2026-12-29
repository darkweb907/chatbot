function ExclamationBadge({ className = 'size-[11px]' }) {
  return (
    <svg
      className={className}
      width="11"
      height="11"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="7.5" fill="#d99f26" />
      <rect x="7.1" y="3.7" width="1.8" height="5.4" rx="0.9" fill="#1c1c1e" />
      <circle cx="8" cy="11.4" r="1.05" fill="#1c1c1e" />
    </svg>
  )
}

export function TestnetBanner() {
  return (
    <div
      className="animate-fade-down mx-auto w-fit max-w-[307px] rounded-[10px] bg-[#1c1c1e] px-[10px] py-[7px] text-center text-[10.5px] leading-[1.42] text-[#d99f26]"
      data-node-id="107:325"
      data-name="Banner label"
    >
      <p>
        <ExclamationBadge className="mr-[4px] inline-block size-[11px] -translate-y-[1px] align-middle" />
        You’re on the Moniebolt Testnet. Your balance reflects campaign rewards
        earned from our games and tasks. Full platform features will be
        introduced when Moniebolt goes live.
      </p>
    </div>
  )
}
