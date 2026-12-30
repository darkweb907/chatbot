import { useEffect, useRef, useState } from 'react'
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
  const prevCountRef = useRef(bookmarks.length)
  const menuRef = useRef(null)

  // Auto-expand Bookmark Commands whenever a new bookmark is added
  useEffect(() => {
    if (bookmarks.length > prevCountRef.current) {
      setShowBookmarks(true)
    }
    prevCountRef.current = bookmarks.length
  }, [bookmarks.length])

  // Keep newly expanded bookmarks scrolled into view when menu opens or expands
  useEffect(() => {
    if (!isOpen || !showBookmarks) return
    const timer = window.setTimeout(() => {
      const el = menuRef.current
      if (el) {
        el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
      }
    }, 180)
    return () => window.clearTimeout(timer)
  }, [isOpen, showBookmarks, bookmarks.length])

  return (
    <div
      aria-hidden={!isOpen}
      className="pointer-events-none absolute inset-x-0 bottom-full z-10 overflow-hidden md:left-5 md:right-auto md:w-[360px]"
    >
      <div
        ref={menuRef}
        role="menu"
        aria-label="Command menu"
        data-node-id="133:113"
        className={`max-h-[60dvh] w-full overflow-y-auto overscroll-contain rounded-t-[16px] border-t border-white/[0.08] bg-[#1A1A1ACC] pt-1.5 pb-3.5 backdrop-blur-xl transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:border-x md:border-white/[0.08] ${
          isOpen
            ? 'pointer-events-auto translate-y-0 opacity-100 shadow-[0_-12px_32px_rgba(0,0,0,0.45)]'
            : 'pointer-events-none translate-y-full opacity-0 shadow-none'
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
              className="flex h-[50px] w-full cursor-pointer items-center justify-between bg-transparent pl-[26px] pr-[16px] text-left transition-colors duration-150 hover:bg-white/[0.06] active:bg-white/[0.1]"
            >
              <span className="text-[15px] font-normal text-white">
                {item.label}
              </span>
              <span className="text-[12.5px] font-normal text-[#7a7a80]">
                {item.command}
              </span>
            </button>
            <div
              className="ml-[26px] mr-[14px] h-[0.75px] bg-white/[0.09]"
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
          className="flex h-[50px] w-full cursor-pointer items-center gap-[6px] bg-transparent pl-[10px] pr-[16px] text-left transition-colors duration-150 hover:bg-white/[0.06] active:bg-white/[0.1]"
        >
          <span
            className={`inline-flex size-[14px] shrink-0 items-center justify-center transition-transform duration-200 ease-out ${
              showBookmarks ? 'rotate-90' : 'rotate-0'
            }`}
            aria-hidden="true"
          >
            <img src={arrowForward} alt="" width="13" height="13" />
          </span>
          <span className="text-[15px] font-normal text-white">
            Bookmark Commands
          </span>
          {bookmarks.length > 0 && (
            <span className="ml-auto rounded-full bg-white/[0.09] px-2 py-0.5 text-[11px] font-normal text-secondary">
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
          <div className="overflow-hidden border-t border-white/[0.08] bg-black/20">
            {bookmarks.length === 0 ? (
              <p className="px-[26px] py-3 text-[12px] text-muted">
                No bookmarked commands yet. Tap “Add Bookmark” on a game card to
                save one here.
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
                  className={`flex h-[46px] w-full cursor-pointer items-center justify-between bg-transparent pl-[26px] pr-[16px] text-left transition-colors hover:bg-white/[0.06] active:bg-white/[0.1] ${
                    idx < bookmarks.length - 1
                      ? 'border-b border-white/[0.08]'
                      : ''
                  }`}
                >
                  <span className="truncate text-[14px] text-secondary">
                    {bm.name}
                  </span>
                  <span className="ml-2 shrink-0 text-[12px] font-normal text-brand">
                    {bm.command}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
