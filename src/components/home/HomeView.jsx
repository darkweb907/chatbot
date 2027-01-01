import { useCallback, useEffect, useRef, useState } from 'react'
import campaignBag from '../../assets/figma/campaign-bag.png'
import airdropParachuteImg from '../../assets/figma/dropDollar.png'
import moneiboltLogo from '../../assets/figma/moneibolt-logo.png'
import { MoneyClaimSheet, StatsSheet } from './AirdropSheets'
import { BotProfileSheet } from './BotProfileSheet'
import { BotMessageBubble, UserMessageBubble } from './ChatBubbles'
import { ChatInputBar } from './ChatInputBar'
import { CommandMenu } from './CommandMenu'
import { DropGameFullscreen } from './DropGameFullscreen'
import RocketIcon from '../../assets/figma/Rocket.png'
import { MoneyTokenIcon } from './HomeIcons'
import {
  AddBookmarkSheet,
  CampaignRulesSheet,
  DropGameSheet,
  TasksSheet,
} from './HomeSheets'
import {
  GetMorePlayPassSheet,
  InviteFriendsSheet,
} from './InviteAndPassSheets'
import { TestnetBanner } from './TestnetBanner'

const AIRDROP_HOURLY_RATE = 0.04
const AIRDROP_RESET_SECONDS = 24 * 60 * 60
const AIRDROP_MAX_24H_AMOUNT = Number(
  (AIRDROP_HOURLY_RATE * (AIRDROP_RESET_SECONDS / 3600)).toFixed(2)
)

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

const SAMPLE_FRIEND_NAMES = [
  'Adaeze O.',
  'Chidi K.',
  'Sarah M.',
  'David T.',
  'Kemi B.',
  'Tunde A.',
]

const BOT_PROFILES = {
  moneibolt: {
    id: 'moneibolt',
    name: 'MoneiBolt',
    bid: '1004829104',
    avatar: moneiboltLogo,
    avatarClassName: 'object-cover',
    verified: true,
  },
  'dollar-drop': {
    id: 'dollar-drop',
    name: 'Dollar Drop',
    bid: '4786443785',
    avatar: airdropParachuteImg,
    avatarBg: 'bg-surface',
    avatarClassName: 'object-contain',
    verified: true,
  },
}

function getNowLabel() {
  return new Date()
    .toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .toUpperCase()
}

const INITIAL_MESSAGES = [
  { id: 'init-welcome', type: 'welcome', timestamp: '9:41 AM' },
  { id: 'init-bonus', type: 'bonus', timestamp: '9:41 AM' },
]

const WELCOME_MESSAGE =
  'Welcome to the Moniebolt Campaign on Testnet. Join tasks and games to participate and potentially earn up to 2,000 USDT in account credits as campaign incentives. The campaign credits shown in your campaign balance will be applied to your account, subject to eligibility, verification, and campaign terms. Full platform features will be introduced at launch.'

export function HomeView({
  onChangePage,
  commandRequest,
  onToast,
  onChatPresenceChange,
  user,
  onGameActiveChange,
  clearChatRequest,
}) {
  const [balance, setBalance] = useState(1.0) // +1.00 USDT welcome bonus
  const [playPasses, setPlayPasses] = useState(0) // starts at 0 like Figma; daily free play available below
  const [freePlayUsed, setFreePlayUsed] = useState(false)
  const [gameMode, setGameMode] = useState('free') // 'free' | 'pass'
  const [completedTasks, setCompletedTasks] = useState([])
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false)
  // null | 'tasks' | 'game' | 'get-more' | 'game-play' | 'bookmark' | 'friends' | 'claim' | 'stats' | 'campaign-rules' | 'bot-profile'
  const [activeSheet, setActiveSheet] = useState(null)
  const [selectedBot, setSelectedBot] = useState(null)
  const [flaggedBots, setFlaggedBots] = useState(() => ({}))
  const [bookmarks, setBookmarks] = useState([
    { id: 'default-games', name: 'Dollar Drop', command: '/dollardrop' },
  ])
  const [friends, setFriends] = useState([])
  const [airdropNow, setAirdropNow] = useState(() => Date.now())
  const [airdropCycle, setAirdropCycle] = useState(() => {
    const startedAt = Date.now()
    return {
      startedAt,
      expiresAt: startedAt + AIRDROP_RESET_SECONDS * 1000,
    }
  })
  const [totalMoneyClaimed, setTotalMoneyClaimed] = useState(0)
  const [claimHistory, setClaimHistory] = useState([
    {
      id: 'init-1',
      amount: 0.25,
      status: 'Settled',
      time: 'Today, 09:12 AM',
    },
  ])

  const scrollRef = useRef(null)
  const previousMessagesLengthRef = useRef(messages.length)
  const nextIdRef = useRef(1)
  const lastHandledRequestRef = useRef(null)
  const lastHandledClearChatRef = useRef(clearChatRequest)

  useEffect(() => {
    const timer = window.setInterval(() => {
      const now = Date.now()
      setAirdropNow(now)
      setAirdropCycle((cycle) =>
        now >= cycle.expiresAt
          ? {
              startedAt: now,
              expiresAt: now + AIRDROP_RESET_SECONDS * 1000,
            }
          : cycle
      )
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const cycleExpired = airdropNow >= airdropCycle.expiresAt
  const elapsedSeconds = cycleExpired
    ? 0
    : Math.max(
        0,
        Math.min(
          AIRDROP_RESET_SECONDS,
          Math.floor((airdropNow - airdropCycle.startedAt) / 1000)
        )
      )
  const accruedMoney = Math.min(
    AIRDROP_MAX_24H_AMOUNT,
    Number((AIRDROP_HOURLY_RATE * (1 + elapsedSeconds / 3600)).toFixed(6))
  )
  const airdropExpiresIn = cycleExpired
    ? AIRDROP_RESET_SECONDS
    : Math.max(0, Math.ceil((airdropCycle.expiresAt - airdropNow) / 1000))

  const makeId = (prefix) => `${prefix}-${nextIdRef.current++}`

  const referralCode = (user?.nickname || 'john')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 10)
  const referralLink = `https://moneibolt.app/r/${referralCode || 'member'}`

  useEffect(() => {
    const isFullscreenActive =
      activeSheet === 'game-play' || activeSheet === 'claim'
    onGameActiveChange?.(isFullscreenActive)
    return () => {
      if (isFullscreenActive) onGameActiveChange?.(false)
    }
  }, [activeSheet, onGameActiveChange])

  useEffect(() => {
    onChatPresenceChange?.(messages.length > 0)
  }, [messages.length, onChatPresenceChange])

  useEffect(() => {
    if (clearChatRequest === lastHandledClearChatRef.current) return
    lastHandledClearChatRef.current = clearChatRequest
    setMessages([])
    setIsCommandMenuOpen(false)
    setActiveSheet(null)
    setSelectedBot(null)
  }, [clearChatRequest])

  // Smoothly scroll to the bottom whenever a new message joins
  useEffect(() => {
    if (messages.length === previousMessagesLengthRef.current) return
    previousMessagesLengthRef.current = messages.length

    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages.length])

  const appendExchange = useCallback((userText, botEntry, replyTo = null) => {
    const now = getNowLabel()
    setMessages((prev) => [
      ...prev,
      {
        id: makeId('u'),
        type: 'user',
        text: userText,
        replyTo,
        timestamp: now,
      },
      {
        id: makeId('b'),
        timestamp: now,
        ...botEntry,
      },
    ])
  }, [])

  const handleCommand = useCallback(
    (input) => {
      const clean = input.trim()
      if (!clean) return
      const cmd = clean.toLowerCase()

      if (cmd === '/balance' || cmd === 'balance') {
        onChangePage?.('balance')
        appendExchange(clean, { type: 'balance' })
        return
      }
      if (cmd === '/games' || cmd === 'games' || cmd === '/earnings') {
        onChangePage?.('games')
        appendExchange(clean, { type: 'games' })
        return
      }
      if (cmd === '/tasks' || cmd === 'tasks') {
        onChangePage?.('tasks')
        appendExchange(clean, { type: 'tasks' })
        return
      }
      if (cmd === '/invite' || cmd === 'invite') {
        onChangePage?.('invite')
        appendExchange(clean, { type: 'invite' })
        return
      }
      if (cmd === '/airdrop' || cmd === 'airdrop') {
        onChangePage?.('airdrop')
        appendExchange(clean, { type: 'airdrop' })
        return
      }
      if (
        cmd === '/dollardrop' ||
        cmd === '/dollar-drop' ||
        cmd === 'dollar drop'
      ) {
        onChangePage?.('games')
        appendExchange(
          cmd === 'dollar drop' ? 'Dollar Drop' : '/dollardrop',
          { type: 'dollar-drop' },
          {
            sender: 'MoneiBolt',
            text: 'A game you may play to participate in the campaign and earn campaign rewards.',
          }
        )
        return
      }

      appendExchange(clean, {
        type: 'bot-text',
        text: 'Try /balance, /games, /dollardrop, /tasks, /invite, or /airdrop to explore everything.',
      })
    },
    [appendExchange, onChangePage]
  )

  // Allow desktop sidebar clicks to continue the same chat thread
  useEffect(() => {
    if (!commandRequest || commandRequest.id === lastHandledRequestRef.current) {
      return
    }
    lastHandledRequestRef.current = commandRequest.id
    if (commandRequest.command) {
      handleCommand(commandRequest.command)
    } else {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      })
    }
  }, [commandRequest, handleCommand])

  function handleShowDollarDrop() {
    onChangePage?.('games')
    appendExchange(
      'Dollar Drop',
      { type: 'dollar-drop' },
      {
        sender: 'MoneiBolt',
        text: 'A game you may play to participate in the campaign and earn campaign rewards.',
      }
    )
  }

  function handleBalanceFollowUp(pageId, userLabel, botType) {
    onChangePage?.(pageId)
    appendExchange(
      userLabel,
      { type: botType },
      {
        sender: 'MoneiBolt',
        text: `Your credit balance is ${balance.toFixed(2)} USDT. You can earn more by playing the Dollar Drop game and completing tasks.`,
      }
    )
  }

  function handleWelcomeFollowUp(pageId, userLabel, botEntry) {
    onChangePage?.(pageId)
    appendExchange(userLabel, botEntry, {
      sender: 'MoneiBolt',
      text: WELCOME_MESSAGE,
    })
  }

  function handleCompleteTask(task) {
    if (task.id === 'invite') {
      handleCommand('/invite')
      setActiveSheet('friends')
      return
    }
    if (task.id === 'airdrop') {
      handleCommand('/airdrop')
      setActiveSheet('claim')
      return
    }
    if (completedTasks.includes(task.id)) return
    setCompletedTasks((prev) => [...prev, task.id])
    setBalance((b) => Number((b + task.reward).toFixed(2)))
    setPlayPasses((p) => p + 1)
    onToast(`Completed “${task.title}” (+${task.reward} USDT)`)
  }

  function handleStartPassGame() {
    if (playPasses <= 0) return
    setGameMode('pass')
    setActiveSheet('game-play')
  }

  function handleStartFreeGame() {
    if (freePlayUsed) return
    setFreePlayUsed(true)
    setGameMode('free')
    setActiveSheet('game-play')
  }

  function handleFinishGame(reward, score) {
    if (gameMode === 'pass') {
      setPlayPasses((p) => Math.max(0, p - 1))
    }
    if (reward > 0) {
      setBalance((b) => Number((b + reward).toFixed(2)))
      onToast(`Earned +${reward.toFixed(2)} USDT (${score} pts)`)
    } else {
      onToast(`Round complete (${score} pts) — need 10+ pts for USDT`)
    }
  }

  function handleAddBookmark(bookmark) {
    const normalized = bookmark.command.trim().toLowerCase()
    setBookmarks((prev) => [
      bookmark,
      ...prev.filter((bm) => bm.command.trim().toLowerCase() !== normalized),
    ])
    onToast(`Saved bookmark ${bookmark.command}`)
  }

  function handleRemoveBookmark(command) {
    const target = command.trim().toLowerCase()
    setBookmarks((prev) =>
      prev.filter((bm) => bm.command.trim().toLowerCase() !== target)
    )
    onToast(`Removed ${command} from bookmarks`)
  }

  const isDollarDropBookmarked = bookmarks.some(
    (bm) => bm.command.trim().toLowerCase() === '/dollardrop'
  )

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
    const claimAmount = Math.min(
      AIRDROP_MAX_24H_AMOUNT,
      Math.max(0, Number(amount) || 0)
    )
    if (claimAmount < 0.1) return
    const nowLabel = getNowLabel()
    const now = Date.now()
    setAirdropNow(now)
    setAirdropCycle({
      startedAt: now,
      expiresAt: now + AIRDROP_RESET_SECONDS * 1000,
    })
    setTotalMoneyClaimed((t) => Number((t + claimAmount).toFixed(6)))
    setClaimHistory((prev) => [
      {
        id: `c-${Date.now()}`,
        amount: claimAmount,
        status: 'Pending',
        time: `Today, ${nowLabel}`,
      },
      ...prev,
    ])
    onToast(`Claimed +${claimAmount.toFixed(2)} MONEY`)
  }

  function handleWatchAdReward() {
    setPlayPasses((p) => p + 1)
    onToast('Ad complete! +1 Play Pass added')
  }

  function handleOpenBotProfile(bot) {
    setSelectedBot(bot)
    setActiveSheet('bot-profile')
  }

  function handleFlagBot(bot, flagDetails) {
    setFlaggedBots((prev) => ({
      ...prev,
      [bot.id]: flagDetails,
    }))
    onToast(`Flagged ${bot.name} for review`)
  }

  function renderMessage(msg, idx) {
    const delay = idx < 2 ? idx * 120 : 0

    switch (msg.type) {
      case 'user':
        return (
          <UserMessageBubble
            key={msg.id}
            text={msg.text}
            timestamp={msg.timestamp}
            replyTo={msg.replyTo}
          />
        )

      case 'welcome':
        return (
          <BotMessageBubble
            key={msg.id}
            timestamp={msg.timestamp}
            delay={delay}
            onAvatarClick={() => handleOpenBotProfile(BOT_PROFILES.moneibolt)}
            actions={[
              {
                label: 'Game',
                onClick: () =>
                  handleWelcomeFollowUp('games', 'Game', { type: 'games' }),
              },
              {
                label: 'Tasks',
                onClick: () =>
                  handleWelcomeFollowUp('tasks', 'Tasks', { type: 'tasks' }),
              },
              {
                label: 'Campaign Rules',
                onClick: () => setActiveSheet('campaign-rules'),
              },
            ]}
          >
            <div className="mb-2 flex h-[138px] w-full items-center justify-between gap-2.5 bg-gradient-to-r from-[#1a3316] via-[#1f291e] to-[#262629] px-[15px]">
              <p className="max-w-[165px] text-[13px] font-bold leading-[1.35] text-white sm:max-w-[200px] md:text-[14px]">
                Moniebolt Campaign is Live, Play, Earn, and Claim.
              </p>
              <div className="flex shrink-0 items-center gap-1.5">
                <img
                  src={campaignBag}
                  alt=""
                  width="26"
                  height="26"
                  className="animate-float block size-[26px] object-contain"
                />
                 <img
                  src={RocketIcon}
                  alt=""
                  width="26"
                  height="26"
                  className="animate-float block size-[26px] object-contain"
                />
                <img
                  src={moneiboltLogo}
                  alt=""
                  width="26"
                  height="26"
                  className="block size-[26px] rounded-full object-cover"
                />
              </div>
            </div>
            <p className="px-3.5 text-[14.5px] leading-[1.4] text-[#f5f6f7] sm:text-[15px]">
              {WELCOME_MESSAGE}
            </p>
          </BotMessageBubble>
        )

      case 'bonus':
        return (
          <BotMessageBubble
            key={msg.id}
            timestamp={msg.timestamp}
            delay={delay}
            onAvatarClick={() => handleOpenBotProfile(BOT_PROFILES.moneibolt)}
          >
            <p className="px-3.5 text-[14.5px] leading-[1.4] text-white sm:text-[15px]">
              You’ve received a welcome bonus of{' '}
              <span className="whitespace-nowrap font-bold text-white">
                1 USDT
              </span>. It has been credited to your balance as a reward for
              joining the campaign.
            </p>
          </BotMessageBubble>
        )

      case 'balance':
        return (
          <BotMessageBubble
            key={msg.id}
            timestamp={msg.timestamp}
            onAvatarClick={() => handleOpenBotProfile(BOT_PROFILES.moneibolt)}
            actions={[
              {
                label: 'Dollar Drop',
                onClick: () =>
                  handleBalanceFollowUp('games', 'Dollar Drop', 'dollar-drop'),
              },
              {
                label: 'Earn from Tasks',
                onClick: () =>
                  handleBalanceFollowUp('tasks', 'Earn from Tasks', 'tasks'),
              },
            ]}
          >
            <p className="px-3.5 text-[14.5px] leading-[1.4] text-white sm:text-[15px]">
              Your credit balance is{' '}
              <span className="font-bold text-white">
                {balance.toFixed(2)} USDT
              </span>
              . You can earn more by playing the Dollar Drop game and
              completing tasks.
            </p>
          </BotMessageBubble>
        )

      case 'games':
        return (
          <BotMessageBubble
            key={msg.id}
            timestamp={msg.timestamp}
            onAvatarClick={() => handleOpenBotProfile(BOT_PROFILES.moneibolt)}
            actions={[
              { label: 'Dollar Drop', onClick: handleShowDollarDrop },
            ]}
          >
            <p className="px-3.5 text-[14.5px] leading-[1.4] text-white sm:text-[15px]">
              A game you may play to participate in the campaign and earn
              campaign rewards.
            </p>
          </BotMessageBubble>
        )

      case 'dollar-drop':
        return (
          <BotMessageBubble
            key={msg.id}
            sender="Dollar Drop"
            onAvatarClick={() => handleOpenBotProfile(BOT_PROFILES['dollar-drop'])}
            avatar={
              <span className="flex size-[24px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface">
                <img
                  src={airdropParachuteImg}
                  alt=""
                  width="24"
                  height="24"
                  className="block size-[24px] object-contain"
                />
              </span>
            }
            timestamp={msg.timestamp}
            actions={[
              { label: 'Play', onClick: () => setActiveSheet('game') },
              isDollarDropBookmarked
                ? {
                    label: 'Remove Bookmark',
                    danger: true,
                    onClick: () => handleRemoveBookmark('/dollardrop'),
                  }
                : {
                    label: 'Add Bookmark',
                    onClick: () => setActiveSheet('bookmark'),
                  },
            ]}
          >
            <div className="mb-2 flex h-[138px] w-full items-center justify-center bg-black/35">
              <img
                src={airdropParachuteImg}
                alt="Airdrop parachute"
                width="138"
                height="138"
                className="animate-float block size-[90px] object-cover"
              />
            </div>
            <p className="px-3.5 text-[14.5px] leading-[1.4] text-[#f5f6f7] sm:text-[15px]">
              The Dollar Drop Game Challenge (Campaign) is a free promotional
              game running ahead of Moniebolt’s public launch. Users tap falling
              $-style tokens on their screen for 30 seconds to collect as many
              Dollar Points as they can and are rewarded campaign credits.
            </p>
          </BotMessageBubble>
        )

      case 'tasks':
        return (
          <BotMessageBubble
            key={msg.id}
            timestamp={msg.timestamp}
            onAvatarClick={() => handleOpenBotProfile(BOT_PROFILES.moneibolt)}
            actions={[
              { label: 'Do Tasks', onClick: () => setActiveSheet('tasks') },
            ]}
          >
            <p className="px-3.5 text-[14.5px] leading-[1.4] text-white sm:text-[15px]">
              Complete tasks to participate in the campaign and earn campaign
              rewards.
            </p>
            {/* <div className="mx-3.5 mt-2.5 flex flex-col gap-1.5 rounded-[10px] bg-black/40 px-3 py-2.5 text-[12.5px]">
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
            </div> */}
          </BotMessageBubble>
        )

      case 'invite':
        return (
          <BotMessageBubble
            key={msg.id}
            timestamp={msg.timestamp}
            onAvatarClick={() => handleOpenBotProfile(BOT_PROFILES.moneibolt)}
            actions={[
              {
                label: 'Invite Friends',
                onClick: () => setActiveSheet('friends'),
              },
            ]}
          >
            <p className="px-3.5 text-[14.5px] leading-[1.4] text-white sm:text-[15px]">
              Invite friends to earn play passes. You will receive{' '}
              <span className="font-semibold">+1 🎟 play pass</span>{' '}
              for each friend who joins successfully through your invite link.
            </p>
            {/* <div className="mx-3.5 mt-2.5 flex items-center justify-between rounded-[10px] bg-black/40 px-3 py-2 text-[12.5px]">
              <span className="text-muted">Friends joined</span>
              <span className="font-semibold text-white">
                {friends.length} {friends.length === 1 ? 'Friend' : 'Friends'}
              </span>
            </div> */}
          </BotMessageBubble>
        )

      case 'airdrop':
        return (
          <BotMessageBubble
            key={msg.id}
            timestamp={msg.timestamp}
            onAvatarClick={() => handleOpenBotProfile(BOT_PROFILES.moneibolt)}
            actions={[
              { label: 'Claim $MONEY', onClick: () => setActiveSheet('claim') },
              { label: 'Stats', onClick: () => setActiveSheet('stats') },
              // {
              //   label: 'Hub',
              //   onClick: () => onToast('Opening MoneiBolt Hub (preview)'),
              // },
              {
                label: 'Read Whitepaper',
                onClick: () => onToast('Opening $MONEY Whitepaper (preview)'),
              },
            ]}
          >
            <div className="mb-2 flex h-[138px] w-full items-center justify-center bg-[#121312]">
              <MoneyTokenIcon className="animate-float block h-auto w-[84px] text-brand drop-shadow-[0_0_24px_rgba(41,167,25,0.45)]" />
            </div>
            <h3 className="px-3.5 text-[15.5px] font-semibold leading-[1.35] text-white sm:text-[16px]">
              $MONEY is Live on Solana.
            </h3>
            <p className="mt-1 px-3.5 text-[14.5px] leading-[1.4] text-[#f5f6f7] sm:text-[15px]">
              $MONEY is the native utility token of Moniebolt, an AI chat-based
              wallet. It is used to unlock services and reduce fees. Claim and
              use it across the Moniebolt ecosystem.
            </p>
          </BotMessageBubble>
        )

      case 'bot-text':
      default:
        return (
          <BotMessageBubble
            key={msg.id}
            timestamp={msg.timestamp}
            onAvatarClick={() => handleOpenBotProfile(BOT_PROFILES.moneibolt)}
          >
            <p className="px-3.5 text-[14.5px] leading-[1.4] text-white sm:text-[15px]">
              {msg.text}
            </p>
          </BotMessageBubble>
        )
    }
  }

  return (
    <div className="relative z-10 flex min-h-0 flex-1 flex-col">
      {/* Scrollable chat canvas — pushed smoothly up when command drawer opens */}
      <main
        ref={scrollRef}
        onClick={() => {
          if (isCommandMenuOpen) setIsCommandMenuOpen(false)
        }}
        className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pl-2 pr-3 pt-4 pb-5 sm:px-5 md:px-10 md:pt-6 md:pb-6 lg:px-14 xl:px-20"
      >
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-4 md:gap-5 lg:gap-6">
          <TestnetBanner />
          {messages.map((msg, idx) => renderMessage(msg, idx))}
        </div>
      </main>

      {/* Bottom anchor: command drawer slides out cleanly from behind the input bar */}
      <div className="relative z-20 shrink-0">
        <CommandMenu
          isOpen={isCommandMenuOpen}
          bookmarks={bookmarks}
          onSelectCommand={handleCommand}
          onClose={() => setIsCommandMenuOpen(false)}
        />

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
      </div>

      {/* Interactive sheets & full-screen experiences */}
      {activeSheet === 'tasks' && (
        <TasksSheet
          completedIds={completedTasks}
          onCompleteTask={handleCompleteTask}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'campaign-rules' && (
        <CampaignRulesSheet onClose={() => setActiveSheet(null)} />
      )}

      {activeSheet === 'game' && (
        <DropGameSheet
          playPasses={playPasses}
          freePlayUsed={freePlayUsed}
          onStartPassGame={handleStartPassGame}
          onStartFreeGame={handleStartFreeGame}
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
            handleCommand('/airdrop')
          }}
          onGoInvite={() => {
            setActiveSheet('friends')
            handleCommand('/invite')
          }}
          onWatchAd={handleWatchAdReward}
        />
      )}

      {activeSheet === 'game-play' && (
        <DropGameFullscreen
          onFinish={handleFinishGame}
          onClose={() => setActiveSheet(null)}
          onToast={onToast}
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
          hourlyRate={AIRDROP_HOURLY_RATE}
          expiresIn={airdropExpiresIn}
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

      {activeSheet === 'bot-profile' && selectedBot && (
        <BotProfileSheet
          bot={selectedBot}
          flagInfo={flaggedBots[selectedBot.id] || null}
          canFlag={selectedBot.id !== 'moneibolt'}
          onFlag={handleFlagBot}
          onClose={() => {
            setActiveSheet(null)
            setSelectedBot(null)
          }}
        />
      )}
    </div>
  )
}
