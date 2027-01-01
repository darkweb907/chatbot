import { createPortal } from 'react-dom'
import closeIcon from '../../assets/figma/close-icon.svg'
import { BackArrowIcon } from '../Icons'

export function SheetShell({
  title,
  subtitle,
  ariaLabel,
  onClose,
  onBack,
  children,
  background,
  nodeId,
  maxWidth = 'md:max-w-[430px]',
}) {
  const accessibleLabel = ariaLabel || title || 'Sheet'

  return createPortal(
    <div
      className="animate-backdrop fixed inset-x-0 top-[var(--app-offset-top,0px)] z-[110] flex h-[var(--app-height,100dvh)] items-end justify-center overflow-hidden bg-black/35 backdrop-blur-md md:items-center md:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={accessibleLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        data-node-id={nodeId}
        className={`animate-sheet md:animate-modal relative max-h-[calc(var(--app-height,100dvh)-16px)] w-full overflow-y-auto overscroll-contain rounded-t-[24px] border-t border-white/[0.14] bg-black px-4 shadow-[0_-18px_50px_rgba(0,0,0,0.75)] ${
          onBack ? 'pt-16 md:pt-16' : 'pt-12 md:pt-12'
        } pb-[max(24px,env(safe-area-inset-bottom))] md:max-h-[calc(var(--app-height,100dvh)-32px)] md:rounded-[20px] md:border md:border-white/[0.14] md:px-6 md:pb-6 md:shadow-[0_24px_80px_rgba(0,0,0,0.85)] ${maxWidth}`}
      >
        {background && (
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {background}
          </div>
        )}

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="absolute top-4 left-4 z-20 inline-flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-surface text-white transition-all hover:bg-surface-hover active:scale-90"
          >
            <BackArrowIcon className="size-[18px]" />
          </button>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${accessibleLabel}`}
          className="absolute top-4 right-4 z-20 inline-flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-surface transition-all hover:bg-surface-hover active:scale-90"
        >
          <img src={closeIcon} alt="" width="18" height="18" />
        </button>

        <div className="relative z-10">
          {title && (
            <div className="mb-5">
              <h2 className="text-[20px] font-bold leading-snug text-white">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-1 text-[13px] leading-[1.45] text-muted">
                  {subtitle}
                </p>
              )}
            </div>
          )}

          {children}
        </div>
      </div>
    </div>,
    document.body
  )
}
