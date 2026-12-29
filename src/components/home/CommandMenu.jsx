import { useState } from 'react'
import arrowForward from '../../assets/figma/arrow-forward.svg'
import arrowDown from '../../assets/figma/arrow-down.svg'

export const BOT_COMMANDS = [
  { id: 'balance', label: 'Balance', command: '/balance' },
  { id: 'games', label: 'Campaign Games', command: '/games' },
  { id: 'airdrop', label: 'Airdrop', command: '/airdrop' },
  { id: 'tasks', label: 'Tasks', command: '/tasks' },
  { id: 'invite', label: 'Invite Friends', command: '/invite' },
]

export function CommandMenu({ bookmarks, onSelectCommand, onClose }) {
  const [showBookmarks, setShowBookmarks] = useState(false)

  return (
    <>
      <div
        className="animate-backdrop absolute inset-0 z-25 bg-black/30 backdrop-blur-[1px]"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        className="animate-command-up absolute bottom-[calc(70px+env(safe-area-inset-bottom))] left-3 right-3 z-30 max-h-[calc(100%-130px)] max-w-[370px] overflow-y-auto overscroll-contain rounded-[16px] border border-white/10 bg-surface/98 shadow-[0_18px_48px_rgba(0,0,0,0.75)] backdrop-blur-xl md:bottom-[76px] md:left-5 md:right-auto md:w-[320px]"
        role="menu"
        aria-label="Command menu"
        data-node-id="133:113"
      >
        {BOT_COMMANDS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            onClick={() => {
              onSelectCommand(item.command)
              onClose()
            }}
            className="flex h-[48px] w-full cursor-pointer items-center justify-between border-b border-divider px-5 text-left transition-all duration-150 hover:bg-white/6 hover:pl-6 active:bg-white/10"
          >
            <span className="text-[14.5px] font-medium text-white">
              {item.label}
            </span>
            <span className="text-[12.5px] font-normal text-muted">
              {item.command}
            </span>
          </button>
        ))}

        {/* Bookmark Commands section with smooth accordion */}
        <button
          type="button"
          aria-expanded={showBookmarks}
          onClick={() => setShowBookmarks((prev) => !prev)}
          className="flex h-[48px] w-full cursor-pointer items-center gap-2.5 px-4 text-left transition-colors duration-150 hover:bg-white/6"
        >
          <span className="inline-flex size-[16px] shrink-0 items-center justify-center transition-transform duration-200">
            {showBookmarks ? (
              <img src={arrowDown} alt="" width="12" height="7.41" />
            ) : (
              <img src={arrowForward} alt="" width="14" height="14" />
            )}
          </span>
          <span className="text-[14.5px] font-medium text-white">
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
            showBookmarks ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
          aria-hidden={!showBookmarks}
        >
          <div className="overflow-hidden border-t border-divider bg-black/30">
            {bookmarks.length === 0 ? (
              <p className="px-5 py-3 text-[12px] text-muted">
                No bookmarked commands yet. Tap “Add Bookmark” on a game card
                to save one here.
              </p>
            ) : (
              bookmarks.map((bm) => (
                <button
                  key={bm.id}
                  type="button"
                  role="menuitem"
                  tabIndex={showBookmarks ? 0 : -1}
                  onClick={() => {
                    onSelectCommand(bm.command)
                    onClose()
                  }}
                  className="flex h-[42px] w-full cursor-pointer items-center justify-between border-b border-divider px-6 text-left transition-colors last:border-b-0 hover:bg-white/6"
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
