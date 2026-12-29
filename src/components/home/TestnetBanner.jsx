import { InfoCircleIcon } from './HomeIcons'

export function TestnetBanner() {
  return (
    <div
      className="animate-fade-down mx-auto flex w-full max-w-[360px] items-start gap-[7px] rounded-[12px] border border-white/6 bg-surface/90 px-[11px] py-[8px] text-[11px] leading-[1.45] text-secondary shadow-sm backdrop-blur-sm sm:max-w-[440px] md:max-w-[500px] md:px-4 md:py-2.5 md:text-[12px]"
      data-node-id="107:325"
      data-name="Banner label"
    >
      <InfoCircleIcon className="mt-[2px] size-[13px] shrink-0 text-brand" />
      <p>
        You’re on the Moniebolt Testnet. Your balance reflects campaign rewards
        earned from our games and tasks. Full platform features will be
        introduced when Moniebolt goes live.
      </p>
    </div>
  )
}
