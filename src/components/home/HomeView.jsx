import { useEffect, useRef, useState } from 'react'
import campaignBag from '../../assets/figma/campaign-bag.png'
import moneiboltLogo from '../../assets/figma/moneibolt-logo.png'
import { MoneyClaimSheet, StatsSheet } from './AirdropSheets'
import { BotMessageBubble, UserMessageBubble } from './ChatBubbles'
import { ChatInputBar } from './ChatInputBar'
import { CommandMenu } from './CommandMenu'
import { DropGameFullscreen } from './DropGameFullscreen'
import {
  DollarDropIcon,
  GamepadIcon,
  RocketIcon,
  SparkleIcon,
  TasksIcon,
  UsersIcon,
  WalletIcon,
} from './HomeIcons'
import { AddBookmarkSheet, DropGameSheet, TasksSheet } from './HomeSheets'
import {
  GetMorePlayPassSheet,
  InviteFriendsSheet,
} from './InviteAndPassSheets'
import { TestnetBanner } from './TestnetBanner'

export const HOME_PAGES = [
  {
    id: 'home',
    label: 'MoneiBolt',
    shortLabel: 'Home',
    subtitle: 'Campaign is live',
    command: null,
    preview: 'Welcome bonus +1 USDT credited',
  },
  {
    id: 'balance',
    label: 'Balance',
    shortLabel: 'Balance',
    subtitle: '/balance',
    command: '/balance',
    preview: 'Check your campaign credit balance',
  },
  {
    id: 'games',
    label: 'Campaign Games',
    shortLabel: 'Games',
    subtitle: '/games',
    command: '/games',
    preview: 'Dollar Drop Challenge',
  },
  {
    id: 'tasks',
    label: 'Tasks',
    shortLabel: 'Tasks',
    subtitle: '/tasks',
    command: '/tasks',
    preview: 'Earn USDT & Play Pass',
  },
  {
    id: 'invite',
    label: 'Invite Friends',
    shortLabel: 'Invite',
    subtitle: '/invite',
    command: '/invite',
    preview: '+1 Play Pass per friend',
  },
  {
    id: 'airdrop',
    label: 'Airdrop',
    shortLabel: 'Airdrop',
    subtitle: '/airdrop',
    command: '/airdrop',
    preview: '$MONEY is Live on Solana',
  },
]

const PAGE_TAB_ICONS = {
  home: null,
  balance: WalletIcon,
  games: GamepadIcon,
  tasks: TasksIcon,
  invite: UsersIcon,
  airdrop: SparkleIcon,
}

function PageQuickTabs({ activePage, onSelectPage }) {
  return (
    <div
      className="relative z-20 flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-divider bg-black/75 px-3 py-2 backdrop-blur-sm md:hidden"
      role="tablist"
      aria-label="Pages"
    >
      {HOME_PAGES.map((page) => {
        const active = activePage === page.id
        const Icon = PAGE_TAB_ICONS[page.id]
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
            <span>{page.shortLabel}</span>
          </button>
        )
      })}
    </div>
  )
}

const SAMPLE_FRIEND_NAMES = [
  'Adaeze O.',
  'Chidi K.',
  'Sarah M.',
  'David T.',
  'Kemi B.',
  'Tunde A.',
]

export function HomeView({ activePage, onChangePage, onToast, user }) {
  const [balance, setBalance] = useState(1.0) // +1.00 USDT welcome bonus
  const [playPasses, setPlayPasses] = useState(1)
  const [freePassClaimed, setFreePassClaimed] = useState(false)
  const [completedTasks, setCompletedTasks] = useState([])
  const [dollarDropExpanded, setDollarDropExpanded] = useState(true)
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false)
  // null | 'tasks' | 'game' | 'get-more' | 'game-play' | 'bookmark' | 'friends' | 'claim' | 'stats'
  const [activeSheet, setActiveSheet] = useState(null)
  const [bookmarks, setBookmarks] = useState([
    { id: 'default-games', name: 'Dollar Drop', command: '/games' },
  ])
  const [friends, setFriends] = useState([])
  const [accruedMoney, setAccruedMoney] = useState(0.14)
  const [totalMoneyClaimed, setTotalMoneyClaimed] = useState(0)
  const [claimHistory, setClaimHistory] = useState([
    {
      id: 'init-1',
      amount: 0.25,
      status: 'Settled',
      time: 'Today, 09:12 AM',
    },
  ])
  const [extraMessages, setExtraMessages] = useState({})
  const scrollRef = useRef(null)

  const referralCode = (user?.nickname || 'john')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 10)
  const referralLink = `https://moneibolt.app/r/${referralCode || 'member'}`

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
    if (cmd === '/invite' || cmd === 'invite') {
      onChangePage('invite')
      return
    }
    if (cmd === '/airdrop' || cmd === 'airdrop') {
      onChangePage('airdrop')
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
      text: 'Try /balance, /games, /tasks, /invite, or /airdrop to explore everything.',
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
    onToast(`Earned +${reward.toFixed(2)} USDT (${score} pts)`)
  }

  function handleAddBookmark(bookmark) {
    setBookmarks((prev) => [bookmark, ...prev])
    onToast(`Saved bookmark ${bookmark.command}`)
  }

  function handleSimulateInvite() {
    const name =
      SAMPLE_FRIEND_NAMES[friends.length % SAMPLE_FRIEND_NAMES.length]
    const nextFriend = {
      id: `f-${Date.now()}`,
      name,
      joinedAt: 'Just now',
    }
    setFriends((prev) => [nextFriend, ...prev])
    setPlayPasses((p) => p + 1)
    onToast(`${name} joined via your link (+1 Play Pass)`)
  }

  function handleClaimMoney(amount) {
    const nowLabel = new Date().toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
    })
    setAccruedMoney(0)
    setTotalMoneyClaimed((t) => Number((t + amount).toFixed(3)))
    setClaimHistory((prev) => [
      {
        id: `c-${Date.now()}`,
        amount,
        status: 'Pending',
        time: `Today, ${nowLabel}`,
      },
      ...prev,
    ])
    onToast(`Claimed +${amount.toFixed(2)} MONEY`)
  }

  function handleWatchAdReward() {
    setPlayPasses((p) => p + 1)
    onToast('Ad complete! +1 Play Pass added')
  }

  const pageExtras = extraMessages[activePage] || []

  return (
    <div className="relative z-10 flex min-h-0 flex-1 flex-col">
      {/* Quick page switcher tabs on mobile */}
      <PageQuickTabs activePage={activePage} onSelectPage={onChangePage} />

      {/* Scrollable chat canvas */}
      <main
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3 pt-4 pb-5 sm:px-5 md:px-6 md:pt-5 lg:px-8"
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

          {/* PAGE 4: INVITE FRIENDS (263:1261) */}
          {activePage === 'invite' && (
            <>
              <UserMessageBubble text="/invite" timestamp="9:45 AM" delay={30} />

              <BotMessageBubble
                timestamp="9:45 AM"
                delay={140}
                actions={[
                  {
                    label: 'Invite Friends',
                    onClick: () => setActiveSheet('friends'),
                  },
                ]}
              >
                <p className="px-3 text-[13px] leading-[1.52] text-white">
                  Invite friends to earn play passes. You will receive{' '}
                  <span className="font-semibold text-brand">+1 Play Pass</span>{' '}
                  for each friend who joins successfully through your invite
                  link.
                </p>
                <div className="mx-3 mt-2.5 flex items-center justify-between rounded-[10px] bg-black/40 px-3 py-2 text-[12px]">
                  <span className="text-muted">Friends joined</span>
                  <span className="font-semibold text-white">
                    {friends.length} {friends.length === 1 ? 'Friend' : 'Friends'}
                  </span>
                </div>
              </BotMessageBubble>
            </>
          )}

          {/* PAGE 5: $MONEY AIRDROP (288:317) */}
          {activePage === 'airdrop' && (
            <>
              <UserMessageBubble text="/airdrop" timestamp="9:46 AM" delay={30} />

              <BotMessageBubble
                timestamp="9:46 AM"
                delay={140}
                actions={[
                  {
                    label: 'Claim $MONEY',
                    onClick: () => setActiveSheet('claim'),
                  },
                  {
                    label: 'Stats',
                    onClick: () => setActiveSheet('stats'),
                  },
                  {
                    label: 'Hub',
                    onClick: () => onToast('Opening MoneiBolt Hub (preview)'),
                  },
                  {
                    label: 'Read Whitepaper',
                    onClick: () =>
                      onToast('Opening $MONEY Whitepaper (preview)'),
                  },
                ]}
              >
                <div className="mx-3 mt-1 mb-2.5 flex flex-col items-center justify-center gap-2 rounded-[12px] bg-gradient-to-b from-[#1a3316] to-[#111510] py-5">
                  <img
                    src={moneiboltLogo}
                    alt=""
                    width="54"
                    height="54"
                    className="animate-float size-[54px] rounded-full object-cover shadow-[0_0_24px_rgba(41,167,25,0.45)]"
                  />
                  <span className="rounded-full bg-brand/20 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#8bf57f]">
                    $MONEY • SOLANA
                  </span>
                </div>
                <p className="px-3 text-[12.5px] leading-[1.52] text-secondary md:text-[13px]">
                  <span className="font-semibold text-white">
                    $MONEY is Live on Solana.
                  </span>{' '}
                  $MONEY is the native utility token of Moniebolt, an AI
                  chat-based wallet. It is used to unlock services and reduce
                  fees. Claim and use it across the Moniebolt ecosystem.
                </p>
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
        onFocus={() => {
          setIsCommandMenuOpen(false)
          window.setTimeout(() => {
            scrollRef.current?.scrollTo({
              top: scrollRef.current.scrollHeight,
              behavior: 'smooth',
            })
          }, 180)
        }}
        onToast={onToast}
      />

      {/* Interactive sheets & full-screen experiences */}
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
          onStartFullscreen={() => setActiveSheet('game-play')}
          onOpenGetMore={() => setActiveSheet('get-more')}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'get-more' && (
        <GetMorePlayPassSheet
          onBack={() => setActiveSheet('game')}
          onClose={() => setActiveSheet(null)}
          onGoAirdrop={() => {
            setActiveSheet('claim')
            onChangePage('airdrop')
          }}
          onGoInvite={() => {
            setActiveSheet('friends')
            onChangePage('invite')
          }}
          onWatchAd={handleWatchAdReward}
        />
      )}

      {activeSheet === 'game-play' && (
        <DropGameFullscreen
          onFinish={handleFinishGame}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'bookmark' && (
        <AddBookmarkSheet
          onAdd={handleAddBookmark}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'friends' && (
        <InviteFriendsSheet
          friends={friends}
          referralLink={referralLink}
          onSimulateInvite={handleSimulateInvite}
          onCopyLink={() => onToast('Invite link copied!')}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'claim' && (
        <MoneyClaimSheet
          accruedMoney={accruedMoney}
          setAccruedMoney={setAccruedMoney}
          claimHistory={claimHistory}
          onClaim={handleClaimMoney}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'stats' && (
        <StatsSheet
          totalClaimed={totalMoneyClaimed}
          onToast={onToast}
          onClose={() => setActiveSheet(null)}
        />
      )}
    </div>
  )
}
