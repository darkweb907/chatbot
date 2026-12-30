import { useState } from 'react'
import arrowForward from '../../assets/figma/arrow-forward.svg'

export const BOT_COMMANDS = [
  { id: 'balance', label: 'Balance', command: '/balance' },
  { id: 'games', label: 'Campaign Games', command: '/games' },
  { id: 'airdrop', label: 'Airdrop', command: '/airdrop' },
  { id: 'tasks', label: 'Tasks', command: '/tasks' },
  { id: 'invite', label: 'Invite Friends', command: '/invite' },
]

export function CommandMenu({
  isOpen,
  bookmarks,
  onSelectCommand,
  onClose,
}) {
  const [showBookmarks, setShowBookmarks] = useState(false)

  return (
    <>
      {/* Subtle backdrop that fades in/out smoothly */}
      <div
        className={`absolute inset-0 z-10 bg-black/35 transition-opacity duration-300 ease-out ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Telegram-style command drawer sliding smoothly up from behind the input bar */}
      <div
        role="menu"
        aria-label="Command menu"
        aria-hidden={!isOpen}
        data-node-id="133:113"
        className={`absolute inset-x-0 bottom-0 z-20 max-h-[calc(100%-16px)] overflow-y-auto overscroll-contain rounded-t-[16px] border-t border-white/10 bg-[#1c1c1e] shadow-[0_-12px_40px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform md:left-4 md:right-auto md:w-[360px] md:rounded-t-[16px] md:border-x md:border-white/10 ${
          isOpen ? 'translate-y-0' : 'pointer-events-none translate-y-full'
        }`}
      >
        {BOT_COMMANDS.map((item) => (
          <div key={item.id} className="relative">
            <button
              type="button"
              role="menuitem"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => {
                onSelectCommand(item.command)
                onClose()
              }}
              className="flex h-[48px] w-full cursor-pointer items-center justify-between bg-transparent pl-[28px] pr-4 text-left transition-colors duration-150 hover:bg-white/[0.06] active:bg-white/[0.1]"
            >
              <span className="text-[15px] font-medium text-white">
                {item.label}
              </span>
              <span className="text-[12.5px] font-normal text-muted">
                {item.command}
              </span>
            </button>
            <div
              className="ml-[28px] h-[0.7px] bg-divider"
              aria-hidden="true"
            />
          </div>
        ))}

        {/* Bookmark Commands accordion row (Figma 136:152) */}
        <button
          type="button"
          aria-expanded={showBookmarks}
          tabIndex={isOpen ? 0 : -1}
          onClick={() => setShowBookmarks((prev) => !prev)}
          className="flex h-[48px] w-full cursor-pointer items-center gap-[8px] bg-transparent pl-[12px] pr-4 text-left transition-colors duration-150 hover:bg-white/[0.06] active:bg-white/[0.1]"
        >
          <span
            className={`inline-flex size-[16px] shrink-0 items-center justify-center transition-transform duration-200 ease-out ${
              showBookmarks ? 'rotate-90' : 'rotate-0'
            }`}
            aria-hidden="true"
          >
            <img src={arrowForward} alt="" width="14" height="14" />
          </span>
          <span className="text-[15px] font-medium text-white">
            Bookmark Commands
          </span>
          {bookmarks.length > 0 && (
            <span className="ml-auto rounded-full bg-brand/20 px-2 py-0.5 text-[11px] font-semibold text-brand">
              {bookmarks.length}
            </span>
          )}
        </button>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
            showBookmarks
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
          aria-hidden={!showBookmarks}
        >
          <div className="overflow-hidden border-t border-divider bg-black/30">
            {bookmarks.length === 0 ? (
              <p className="px-[28px] py-3 text-[12px] text-muted">
                No bookmarked commands yet. Tap “Add Bookmark” on a game card
                to save one here.
              </p>
            ) : (
              bookmarks.map((bm, idx) => (
                <button
                  key={bm.id}
                  type="button"
                  role="menuitem"
                  tabIndex={isOpen && showBookmarks ? 0 : -1}
                  onClick={() => {
                    onSelectCommand(bm.command)
                    onClose()
                  }}
                  className={`flex h-[44px] w-full cursor-pointer items-center justify-between bg-transparent pl-[28px] pr-4 text-left transition-colors hover:bg-white/[0.06] active:bg-white/[0.1] ${
                    idx < bookmarks.length - 1 ? 'border-b border-divider' : ''
                  }`}
                >
                  <span className="truncate text-[13.5px] text-secondary">
                    {bm.name}
                  </span>
                  <span className="ml-2 shrink-0 text-[12px] text-brand">
                    {bm.command}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  )
}
