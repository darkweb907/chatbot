import { useState } from 'react'
import moneiboltLogo from '../assets/figma/moneibolt-logo.png'
import userProfileImg from '../assets/figma/user-profile.jpg'
import {
  GamepadIcon,
  HomeIcon,
  SparkleIcon,
  TasksIcon,
  UsersIcon,
  WalletIcon,
} from './home/HomeIcons'
import { HOME_PAGES } from './home/HomeView'

const PAGE_ICONS = {
  home: HomeIcon,
  balance: WalletIcon,
  games: GamepadIcon,
  tasks: TasksIcon,
  invite: UsersIcon,
  airdrop: SparkleIcon,
}

export function DesktopSidebar({
  onOpenLogin,
  currentUser,
  activePage = 'home',
  onSelectPage,
  onOpenProfile,
  onClearChat,
  hasChatInList = true,
  profilePhoto = userProfileImg,
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const query = searchQuery.trim().toLowerCase()

  const filteredPages = currentUser
    ? HOME_PAGES.filter(
        (page) =>
          (page.id !== 'home' || hasChatInList) &&
        (!query ||
          page.label.toLowerCase().includes(query) ||
          page.preview.toLowerCase().includes(query) ||
          (page.command && page.command.toLowerCase().includes(query)))
      )
    : []

  const showLandingChat =
    !query || 'moneibolt'.includes(query) || 'campaign'.includes(query)

  const displayName =
    currentUser?.nickname || currentUser?.email?.split('@')[0] || 'Member'

  return (
    <aside
      className="hidden md:flex md:w-[270px] lg:w-[320px] xl:w-[350px] shrink-0 flex-col border-r border-divider bg-sidebar"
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
        <p className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wider text-muted">
          Chats
        </p>

        {currentUser ? (
          filteredPages.length > 0 ? (
            <div className="flex flex-col gap-1">
              {filteredPages.map((page) => {
                const isActive = activePage === page.id
                const Icon = PAGE_ICONS[page.id]
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => onSelectPage?.(page.id)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-[14px] px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'bg-surface'
                        : 'bg-transparent hover:bg-surface/60'
                    }`}
                  >
                    <div className="relative shrink-0">
                      {page.id === 'home' ? (
                        <img
                          className="block size-[42px] rounded-full object-cover"
                          src={moneiboltLogo}
                          alt=""
                          width="42"
                          height="42"
                        />
                      ) : (
                        <span
                          className={`flex size-[42px] items-center justify-center rounded-full ${
                            isActive
                              ? 'bg-brand text-white'
                              : 'bg-surface text-brand'
                          }`}
                        >
                          <Icon className="size-[19px]" />
                        </span>
                      )}
                      {page.id === 'home' && (
                        <span
                          className="animate-pulse-dot absolute right-0 bottom-0 size-[10px] rounded-full border-2 border-sidebar bg-brand"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[14px] font-semibold text-white">
                          {page.id === 'home' ? 'MoneiBolt' : page.label}
                        </span>
                        <span
                          className={`shrink-0 text-[11px] font-medium ${
                            isActive ? 'text-brand' : 'text-muted'
                          }`}
                        >
                          {page.command || 'Live'}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[12px] text-secondary">
                        {page.preview}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          ) : (
            <p className="px-3 py-4 text-[12px] text-muted">
              No matches for “{searchQuery}”
            </p>
          )
        ) : showLandingChat ? (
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
                className="animate-pulse-dot absolute right-0 bottom-0 size-[11px] rounded-full border-2 border-surface bg-brand"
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
        ) : (
          <p className="px-3 py-4 text-[12px] text-muted">
            No matches for “{searchQuery}”
          </p>
        )}
      </div>

      {/* Sidebar footer CTA (or signed-in profile summary + Clear chat) */}
      <div className="shrink-0 border-t border-divider p-3">
        {currentUser ? (
          <div className="flex items-center justify-between gap-2 rounded-[12px] bg-surface px-2.5 py-2 transition-colors hover:bg-surface-hover">
            <button
              type="button"
              onClick={onOpenProfile}
              className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 bg-transparent p-0.5 text-left"
              aria-label="Open profile"
            >
              <img
                src={profilePhoto}
                alt={`${displayName}'s profile`}
                width="34"
                height="34"
                className="block size-[34px] shrink-0 rounded-full object-cover object-[center_58%]"
              />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-white">
                  {displayName}
                </p>
                <p className="truncate text-[11px] text-brand">
                  UID: 78964378590
                </p>
              </div>
            </button>
            {hasChatInList && (
              <button
                type="button"
                onClick={onClearChat}
                className="shrink-0 cursor-pointer rounded-[8px] bg-[#ff6b6b]/10 px-2.5 py-1 text-[11.5px] font-normal text-[#ff6b6b] transition-colors hover:bg-[#ff6b6b]/20"
              >
                Clear chat
              </button>
            )}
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
