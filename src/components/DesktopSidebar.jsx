import { useState } from 'react'
import moneiboltLogo from '../assets/figma/moneibolt-logo.png'

export function DesktopSidebar({ onOpenLogin, currentUser }) {
  const [searchQuery, setSearchQuery] = useState('')

  const query = searchQuery.trim().toLowerCase()
  const showChatRow =
    !query || 'moneibolt'.includes(query) || 'campaign'.includes(query)

  return (
    <aside
      className="hidden md:flex md:w-[280px] lg:w-[320px] xl:w-[360px] shrink-0 flex-col border-r border-divider bg-sidebar"
      aria-label="Navigation sidebar"
    >
      {/* Top search bar */}
      <div className="flex h-[64px] shrink-0 items-center gap-3 border-b border-divider px-4">
        <img
          className="block size-[34px] shrink-0 rounded-full object-cover"
          src={moneiboltLogo}
          alt="MoneiBolt logo"
          width="34"
          height="34"
        />

        <label className="relative flex flex-1 items-center">
          <span className="sr-only">Search chats</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
            className="h-[38px] w-full rounded-full bg-surface px-4 text-[13px] text-white outline-none transition-colors placeholder:text-muted focus:ring-1 focus:ring-brand"
          />
        </label>
      </div>

      {/* Chats list */}
      <div className="flex flex-1 flex-col overflow-y-auto px-2 py-3">
        {showChatRow ? (
          <div>
            <p className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wider text-muted">
              Chats
            </p>
            <div className="flex items-center gap-3 rounded-[14px] bg-surface px-3 py-2.5">
              <div className="relative shrink-0">
                <img
                  className="block size-[44px] rounded-full object-cover"
                  src={moneiboltLogo}
                  alt=""
                  width="44"
                  height="44"
                />
                <span
                  className="absolute right-0 bottom-0 size-[11px] rounded-full border-2 border-surface bg-brand"
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[14px] font-semibold text-white">
                    MoneiBolt
                  </span>
                  <span className="shrink-0 text-[11px] font-medium text-brand">
                    Live
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[12px] text-secondary">
                  Moniebolt Campaign is Live
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="px-3 py-4 text-[12px] text-muted">
            No matches for “{searchQuery}”
          </p>
        )}
      </div>

      {/* Sidebar footer CTA (or signed-in profile summary) */}
      <div className="shrink-0 border-t border-divider p-3">
        {currentUser ? (
          <div className="flex items-center justify-between rounded-[12px] bg-surface px-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-white">
                {currentUser.nickname || 'Member'}
              </p>
              <p className="truncate text-[11px] text-muted">
                {currentUser.email}
              </p>
            </div>
            <span className="ml-2 shrink-0 rounded-full bg-brand/20 px-2 py-0.5 text-[10px] font-semibold text-brand">
              Signed in
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpenLogin}
            className="flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-brand text-[14px] font-medium text-white transition duration-150 hover:bg-brand-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Sign Up/ Log In
          </button>
        )}
      </div>
    </aside>
  )
}
