import { useEffect, useRef, useState } from 'react'
import campaignBag from '../../assets/figma/campaign-bag.png'
import { BotMessageBubble, UserMessageBubble } from './ChatBubbles'
import { ChatInputBar } from './ChatInputBar'
import { CommandMenu } from './CommandMenu'
import {
  DollarDropIcon,
  GamepadIcon,
  RocketIcon,
  TasksIcon,
  WalletIcon,
} from './HomeIcons'
import {
  AddBookmarkSheet,
  DropGameSheet,
  TasksSheet,
} from './HomeSheets'
import { TestnetBanner } from './TestnetBanner'

export const HOME_PAGES = [
  {
    id: 'home',
    label: 'MoneiBolt',
    subtitle: 'Campaign is live',
    command: null,
    preview: 'Welcome bonus +1 USDT credited',
  },
  {
    id: 'balance',
    label: 'Balance',
    subtitle: '/balance',
    command: '/balance',
    preview: 'Check your campaign credit balance',
  },
  {
    id: 'games',
    label: 'Campaign Games',
    subtitle: '/games',
    command: '/games',
    preview: 'Dollar Drop Challenge',
  },
  {
    id: 'tasks',
    label: 'Tasks',
    subtitle: '/tasks',
    command: '/tasks',
    preview: 'Earn USDT & Play Pass',
  },
]

function PageQuickTabs({ activePage, onSelectPage }) {
  const icons = {
    home: null,
    balance: WalletIcon,
    games: GamepadIcon,
    tasks: TasksIcon,
  }
  return (
    <div
      className="relative z-20 flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-divider bg-black/75 px-3 py-2 backdrop-blur-sm md:hidden"
      role="tablist"
      aria-label="Pages"
    >
      {HOME_PAGES.map((page) => {
        const active = activePage === page.id
        const Icon = icons[page.id]
        return (
          <button
            key={page.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelectPage(page.id)}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all duration-200 active:scale-95 ${
              active
                ? 'bg-brand text-white shadow-[0_4px_14px_rgba(41,167,25,0.35)]'
                : 'bg-surface text-secondary hover:text-white'
            }`}
          >
            {Icon && <Icon className="size-[13px]" />}
            <span>{page.id === 'home' ? 'Home' : page.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function HomeView({ activePage, onChangePage, onToast }) {
  const [balance, setBalance] = useState(1.0) // +1.00 USDT welcome bonus
  const [playPasses, setPlayPasses] = useState(1)
  const [freePassClaimed, setFreePassClaimed] = useState(false)
  const [completedTasks, setCompletedTasks] = useState([])
  const [dollarDropExpanded, setDollarDropExpanded] = useState(true)
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false)
  const [activeSheet, setActiveSheet] = useState(null) // null | 'tasks' | 'game' | 'bookmark'
  const [bookmarks, setBookmarks] = useState([
    { id: 'default-games', name: 'Dollar Drop', command: '/games' },
  ])
  const [extraMessages, setExtraMessages] = useState({})
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [activePage, dollarDropExpanded, extraMessages])

  function appendExtra(pageId, msg) {
    setExtraMessages((prev) => ({
      ...prev,
      [pageId]: [...(prev[pageId] || []), msg],
    }))
  }

  function handleCommand(input) {
    const cmd = input.trim().toLowerCase()
    if (cmd === '/balance' || cmd === 'balance') {
      onChangePage('balance')
      return
    }
    if (cmd === '/games' || cmd === 'games' || cmd === '/earnings') {
      onChangePage('games')
      return
    }
    if (cmd === '/tasks' || cmd === 'tasks') {
      onChangePage('tasks')
      return
    }
    if (cmd === '/airdrop') {
      onChangePage('tasks')
      setActiveSheet('tasks')
      return
    }
    if (cmd === '/invite') {
      appendExtra(activePage, {
        id: `u-${Date.now()}`,
        from: 'user',
        text: '/invite',
      })
      appendExtra(activePage, {
        id: `b-${Date.now() + 1}`,
        from: 'bot',
        text: 'Share your invite link with friends to earn +1 Play Pass and +5 USDT bonus credits when 5 friends join.',
      })
      return
    }

    appendExtra(activePage, {
      id: `u-${Date.now()}`,
      from: 'user',
      text: input,
    })
    appendExtra(activePage, {
      id: `b-${Date.now() + 1}`,
      from: 'bot',
      text: 'Try /balance, /games, or /tasks to explore your campaign rewards.',
    })
  }

  function handleCompleteTask(task) {
    if (completedTasks.includes(task.id)) return
    setCompletedTasks((prev) => [...prev, task.id])
    setBalance((b) => Number((b + task.reward).toFixed(2)))
    setPlayPasses(
      (p) => p + (task.id === 'airdrop' ? 10 : task.id === 'invite' ? 5 : 1)
    )
    onToast(`Completed “${task.title}” (+${task.reward} USDT)`)
  }

  function handleClaimFreePass() {
    if (freePassClaimed) return
    setFreePassClaimed(true)
    setPlayPasses((p) => p + 1)
    onToast('Claimed +1 free play pass!')
  }

  function handleFinishGame(reward, score) {
    setPlayPasses((p) => Math.max(0, p - 1))
    setBalance((b) => Number((b + reward).toFixed(2)))
    onToast(`Earned +${reward} USDT (${score} taps)`)
  }

  function handleAddBookmark(bookmark) {
    setBookmarks((prev) => [bookmark, ...prev])
    onToast(`Saved bookmark ${bookmark.command}`)
  }

  const pageExtras = extraMessages[activePage] || []

  return (
    <div className="relative z-10 flex min-h-0 flex-1 flex-col">
      {/* Quick page switcher tabs on mobile */}
      <PageQuickTabs activePage={activePage} onSelectPage={onChangePage} />

      {/* Scrollable chat canvas */}
      <main
        ref={scrollRef}
        className="flex-1 overflow-x-hidden overflow-y-auto px-3 pt-4 pb-5 sm:px-5 md:px-6 md:pt-5 lg:px-8"
      >
        <div
          key={activePage}
          className="mx-auto flex w-full max-w-[720px] flex-col gap-4"
        >
          <TestnetBanner />

          {/* PAGE 0: HOME (99:245) */}
          {activePage === 'home' && (
            <>
              <BotMessageBubble
                timestamp="9:41 AM"
                delay={60}
                actions={[
                  { label: 'Game', onClick: () => onChangePage('games') },
                  { label: 'Tasks', onClick: () => onChangePage('tasks') },
                  {
                    label: 'Campaign Rules',
                    onClick: () =>
                      onToast(
                        'Credits apply at launch, subject to verification & terms.'
                      ),
                  },
                ]}
              >
                <div className="mx-3 mt-1 mb-2.5 flex flex-wrap items-center justify-between gap-2.5 rounded-[12px] bg-gradient-to-r from-[#1a3316] via-[#1f291e] to-[#262629] px-3.5 py-4 sm:flex-nowrap">
                  <p className="max-w-[190px] text-[13px] font-bold leading-[1.35] text-white sm:max-w-[220px] md:text-[14px]">
                    Moniebolt Campaign is Live, Play, Earn, and Claim.
                  </p>
                  <div className="flex shrink-0 items-center gap-2 text-brand">
                    <GamepadIcon className="size-[21px] text-[#8bf57f]" />
                    <RocketIcon className="size-[21px] text-brand" />
                    <img
                      src={campaignBag}
                      alt=""
                      width="24"
                      height="24"
                      className="animate-float size-[24px] object-contain"
                    />
                  </div>
                </div>
                <p className="px-3 text-[12.5px] leading-[1.52] text-secondary md:text-[13px]">
                  Welcome to the Moniebolt Campaign on Testnet. Join tasks and
                  games to participate and potentially earn up to 2,000 USDT in
                  account credits as campaign incentives. The campaign credits
                  shown in your campaign balance will be applied to your
                  account, subject to eligibility, verification, and campaign
                  terms. Full platform features will be introduced at launch.
                </p>
              </BotMessageBubble>

              <BotMessageBubble timestamp="9:41 AM" delay={180}>
                <p className="px-3 text-[13px] leading-[1.5] text-white">
                  You’ve received a welcome bonus of{' '}
                  <span className="font-semibold text-brand">1 USDT</span>. It
                  has been credited to your campaign credit balance for joining
                  the campaign.
                </p>
              </BotMessageBubble>
            </>
          )}

          {/* PAGE 1: BALANCE (214:373) */}
          {activePage === 'balance' && (
            <>
              <UserMessageBubble text="/balance" timestamp="9:42 AM" delay={30} />

              <BotMessageBubble
                timestamp="9:42 AM"
                delay={140}
                actions={[
                  { label: 'Play Games', onClick: () => onChangePage('games') },
                  {
                    label: 'Earn from Tasks',
                    onClick: () => onChangePage('tasks'),
                  },
                ]}
              >
                <p className="px-3 text-[13px] leading-[1.52] text-white">
                  Your credit balance is{' '}
                  <span className="font-bold text-brand">
                    {balance.toFixed(2)} USDT
                  </span>
                  . You can earn more from playing game and joining tasks.
                </p>
                <div className="mx-3 mt-2.5 grid grid-cols-2 gap-2">
                  <div className="rounded-[10px] bg-black/40 px-3 py-2 transition-colors hover:bg-black/55">
                    <p className="text-[10.5px] text-muted">Play Pass</p>
                    <p className="text-[15px] font-bold text-white">
                      {playPasses}
                    </p>
                  </div>
                  <div className="rounded-[10px] bg-black/40 px-3 py-2 transition-colors hover:bg-black/55">
                    <p className="text-[10.5px] text-muted">Tasks Done</p>
                    <p className="text-[15px] font-bold text-white">
                      {completedTasks.length}/5
                    </p>
                  </div>
                </div>
              </BotMessageBubble>
            </>
          )}

          {/* PAGE 2: CAMPAIGN GAMES (216:809 + 219:1261) */}
          {activePage === 'games' && (
            <>
              <UserMessageBubble text="/games" timestamp="9:43 AM" delay={30} />

              <BotMessageBubble
                timestamp="9:43 AM"
                delay={120}
                actions={[
                  {
                    label: 'Dollar Drop',
                    onClick: () => setDollarDropExpanded(true),
                  },
                ]}
              >
                <p className="px-3 text-[13px] leading-[1.5] text-white">
                  A game you may play to participate in the campaign and earn
                  campaign rewards.
                </p>
              </BotMessageBubble>

              {dollarDropExpanded && (
                <>
                  <UserMessageBubble
                    text="Dollar Drop"
                    timestamp="9:43 AM"
                    delay={220}
                    replyTo={{
                      sender: 'MoneiBolt',
                      text: 'A game you may play to participate in the campaign...',
                    }}
                  />

                  <BotMessageBubble
                    sender="Dollar Drop"
                    timestamp="9:43 AM"
                    delay={320}
                    actions={[
                      {
                        label: 'Play',
                        onClick: () => setActiveSheet('game'),
                      },
                      {
                        label: 'Add Bookmark',
                        onClick: () => setActiveSheet('bookmark'),
                      },
                    ]}
                  >
                    <div className="mx-3 mt-1 mb-2.5 flex items-center justify-center rounded-[12px] bg-black/35 py-5">
                      <DollarDropIcon className="animate-float size-[76px]" />
                    </div>
                    <p className="px-3 text-[12.5px] leading-[1.52] text-secondary md:text-[13px]">
                      The Dollar Drop Game Challenge (Campaign) is a free
                      promotional game running ahead of Moniebolt’s public
                      launch. Users tap falling $-style tokens on their screen
                      for 30 seconds to collect as many Dollar Points as they
                      can and are rewarded campaign credits.
                    </p>
                  </BotMessageBubble>
                </>
              )}
            </>
          )}

          {/* PAGE 3: TASKS (259:1008) */}
          {activePage === 'tasks' && (
            <>
              <UserMessageBubble text="/tasks" timestamp="9:44 AM" delay={30} />

              <BotMessageBubble
                timestamp="9:44 AM"
                delay={140}
                actions={[
                  {
                    label: 'Do Tasks',
                    onClick: () => setActiveSheet('tasks'),
                  },
                ]}
              >
                <p className="px-3 text-[13px] leading-[1.52] text-white">
                  Complete tasks to participate in the campaign and earn
                  campaign rewards, including Play Pass and USDT credits.
                </p>
                <div className="mx-3 mt-2.5 flex flex-col gap-1.5 rounded-[10px] bg-black/40 px-3 py-2.5 text-[12px]">
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Completed</span>
                    <span className="font-semibold text-brand">
                      {completedTasks.length} of 5 tasks
                    </span>
                  </div>
                  <div className="h-[5px] w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-brand transition-all duration-500 ease-out"
                      style={{ width: `${(completedTasks.length / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </BotMessageBubble>
            </>
          )}

          {/* Extra dynamic messages typed by the user */}
          {pageExtras.map((msg) =>
            msg.from === 'user' ? (
              <UserMessageBubble key={msg.id} text={msg.text} timestamp="Now" />
            ) : (
              <BotMessageBubble key={msg.id} timestamp="Now">
                <p className="px-3 text-[13px] leading-[1.5] text-white">
                  {msg.text}
                </p>
              </BotMessageBubble>
            )
          )}
        </div>
      </main>

      {/* Command list menu overlay (116:265) */}
      {isCommandMenuOpen && (
        <CommandMenu
          bookmarks={bookmarks}
          onSelectCommand={handleCommand}
          onClose={() => setIsCommandMenuOpen(false)}
        />
      )}

      {/* Bottom chat input bar (116:97) */}
      <ChatInputBar
        isMenuOpen={isCommandMenuOpen}
        onToggleMenu={() => setIsCommandMenuOpen((prev) => !prev)}
        onSend={handleCommand}
        onToast={onToast}
      />

      {/* Interactive sheets triggered from the 3 pages */}
      {activeSheet === 'tasks' && (
        <TasksSheet
          completedIds={completedTasks}
          onCompleteTask={handleCompleteTask}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'game' && (
        <DropGameSheet
          playPasses={playPasses}
          freePassClaimed={freePassClaimed}
          onClaimFreePass={handleClaimFreePass}
          onFinishGame={handleFinishGame}
          onOpenTasks={() => setActiveSheet('tasks')}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'bookmark' && (
        <AddBookmarkSheet
          onAdd={handleAddBookmark}
          onClose={() => setActiveSheet(null)}
        />
      )}
    </div>
  )
}
