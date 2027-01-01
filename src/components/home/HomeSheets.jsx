import { useState } from 'react'
import airdropParachuteImg from '../../assets/figma/dropDollar.png'
import {
  CheckIcon,
  TelegramBadgeIcon,
  XSocialIcon,
  YouTubeBadgeIcon,
} from '../Icons'
import { MoneyTokenIcon, UsdtBadgeIcon, UsersIcon } from './HomeIcons'
import { SheetShell } from './SheetShell'

export const INITIAL_TASKS = [
  { id: 'x', title: 'Follow us on X', reward: 1, iconType: 'x', url: 'https://x.com/moniebolt?s=11&t=HXOkzz4LobwP4vNyZFK7Aw' },
  { id: 'tg', title: 'Telegram channel sub', reward: 1, iconType: 'tg', url: 'https://t.me/moneibolt' },
  { id: 'yt', title: 'Youtube channel sub', reward: 1, iconType: 'yt', url: 'https://www.youtube.com/@Moniebolt' },
  { id: 'airdrop', title: 'Claim MONEY airdrop', reward: 5, iconType: 'money' },
  { id: 'invite', title: 'Invite 5 friends', reward: 1, iconType: 'users' },
]

export function CampaignRulesSheet({ onClose }) {
  return (
    <SheetShell
      title="Moniebolt Campaign Rules"
      subtitle="Important information about campaign rewards"
      onClose={onClose}
      maxWidth="md:max-w-[540px]"
    >
      <div className="flex flex-col gap-4 text-[13.5px] leading-[1.6] text-secondary">
        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            1. Eligibility
          </h3>
          <p>
            You must be at least [18] years old and able to use the Moniebolt
            platform in accordance with applicable laws. By participating, you
            agree to these Campaign Rules, the Official Rules, and Moniebolt’s
            Terms of Service and Privacy Policy.
          </p>
        </section>

        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            2. How to Participate
          </h3>
          <p>
            You may join campaign tasks and games made available on the
            Moniebolt Testnet. Campaign incentives are awarded based on your
            completed and verified campaign activities, as determined by
            Moniebolt.
          </p>
        </section>

        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            3. Testnet Funds
          </h3>
          <p>
            Your Testnet balance contains funds earned from the campaign. Such
            funds are test funds only, are not real money, have no cash value,
            and may not be withdrawn, transferred, or redeemed during the
            Testnet Campaign. They are intended solely to simulate platform
            activity. Upon the launch of Moniebolt, your campaign-earned
            Testnet balance will be reflected in your account, subject to
            Moniebolt’s official launch terms and eligibility requirements.
          </p>
        </section>

        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            4. Campaign Incentives and Welcome Bonus
          </h3>
          <p>
            You may receive campaign incentives, including a 1 USDT welcome
            bonus for joining the campaign, subject to eligibility and
            verification. Campaign incentives are recorded for the purpose of
            calculating any eligible launch credit.
          </p>
        </section>

        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            5. Launch Credit
          </h3>
          <p>
            When Moniebolt goes live, eligible users may receive a real deposit
            of up to $2,000 worth of USDT into their account, calculated based
            on the campaign incentives they earned and verified. The actual
            amount, if any, will be determined under these Rules, the Official
            Rules, KYC verification, and wallet terms. No credit is guaranteed
            unless you meet all eligibility and verification requirements.
          </p>
        </section>

        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            6. KYC and Wallet Requirements
          </h3>
          <p>
            Before any real deposit is made, you must complete KYC verification
            and comply with Moniebolt’s wallet terms. Failure to complete KYC
            or comply with wallet terms may result in forfeiture of some or all
            campaign incentives or launch credit.
          </p>
        </section>

        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            7. Prohibited Conduct
          </h3>
          <p>
            Moniebolt may disqualify you and cancel any incentives or credit if
            you:
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5">
            <li>create multiple accounts or use another person’s identity;</li>
            <li>use bots, scripts, automation, or fraudulent methods;</li>
            <li>manipulate or abuse campaign tasks, games, referrals, or rewards;</li>
            <li>violate these Rules, the Official Rules, or applicable law; or</li>
            <li>engage in any activity that harms the platform or other users.</li>
          </ul>
        </section>

        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            8. Changes and Termination
          </h3>
          <p>
            Moniebolt may modify, suspend, or end the campaign or these Rules at
            any time, including to correct errors, address abuse, or comply with
            law. Changes will be posted or communicated through the platform
            where practicable.
          </p>
        </section>

        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            9. Tax
          </h3>
          <p>
            You are responsible for any taxes that may apply to any credit or
            reward you receive.
          </p>
        </section>

        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            10. Limitation
          </h3>
          <p>
            Moniebolt’s decisions on eligibility, activity verification,
            incentive calculation, and credit amounts are final, subject to
            applicable law.
          </p>
        </section>

        <section>
          <h3 className="mb-1 text-[14px] font-semibold text-white">
            11. Disclaimer
          </h3>
          <p>
            The credit is subject to KYC, wallet terms, and the official rules.
            It is not a prize draw, lottery, investment, or guaranteed earnings
            scheme. Campaign incentives and Testnet balances are not deposits,
            securities, investments, or financial products. Participation does
            not create an expectation of profit, earnings, or guaranteed
            returns. Full platform features will be introduced at launch and may
            differ from Testnet features.
          </p>
        </section>
      </div>
    </SheetShell>
  )
}

export function TasksSheet({ completedIds, onCompleteTask, onClose }) {
  const sortedTasks = [
    ...INITIAL_TASKS.filter((task) => !completedIds.includes(task.id)),
    ...INITIAL_TASKS.filter((task) => completedIds.includes(task.id)),
  ]

  return (
    <SheetShell
      title="Tasks"
     
      onClose={onClose}
      nodeId="263:1106"
    >
      <div className="flex flex-col gap-3">
        {sortedTasks.map((task, idx) => {
          const done = completedIds.includes(task.id)
          return (
            <div
              key={task.id}
              style={{ animationDelay: `${idx * 45}ms` }}
              className="animate-msg-left flex items-center gap-3 rounded-[14px] bg-surface px-3 py-2.5 transition-colors hover:bg-surface-hover"
            >
              <div
                className={`flex size-[40px] shrink-0 items-center justify-center overflow-hidden rounded-full ${
                  task.iconType === 'money' ? 'bg-brand' : 'bg-black/50'
                }`}
              >
                {task.iconType === 'money' ? (
                  <MoneyTokenIcon className="block h-auto w-[24px] text-white" />
                ) : task.iconType === 'x' ? (
                  <XSocialIcon className="block size-[22px] text-white" />
                ) : task.iconType === 'tg' ? (
                  <TelegramBadgeIcon className="block size-[40px]" />
                ) : task.iconType === 'yt' ? (
                  <YouTubeBadgeIcon className="block size-[40px]" />
                ) : (
                  <UsersIcon className="size-[22px] text-brand" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium text-white">
                  {task.title}
                </p>
                <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-secondary">
                  <UsdtBadgeIcon className="size-[20px] shrink-0" />
                  <span className="whitespace-nowrap">{task.reward} USDT</span>
                </div>
              </div>

              {done ? (
                <span className="animate-pop inline-flex h-[34px] shrink-0 items-center gap-1 rounded-[10px] bg-brand/20 px-3 text-[12.5px] font-semibold text-brand">
                  <CheckIcon className="size-[12px]" />
                  Done
                </span>
              ) : task.url ? (
                <a
                  href={task.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onCompleteTask(task)}
                  className="inline-flex h-[34px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-brand px-3.5 text-[13px] font-semibold text-white transition-all hover:bg-brand-hover active:scale-90"
                >
                  Go
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onCompleteTask(task)}
                  className="inline-flex h-[34px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-brand px-3.5 text-[13px] font-semibold text-white transition-all hover:bg-brand-hover active:scale-90"
                >
                  Go
                </button>
              )}
            </div>
          )
        })}
      </div>
    </SheetShell>
  )
}

export function DropGameSheet({
  playPasses,
  freePlayUsed,
  onStartPassGame,
  onStartFreeGame,
  onOpenGetMore,
  onClose,
}) {
  return (
    <SheetShell
      onClose={onClose}
      nodeId="270:337"
    >
      <div className="mt-4 flex flex-col gap-3.5">
        {/* Main Dollar Drop card matching Figma (270:566) */}
        <div className="overflow-hidden rounded-[16px] bg-surface">
          <div className="flex flex-col items-center gap-3 px-4 pt-4 pb-3.5">
            <img
              src={airdropParachuteImg}
              alt="Dollar Drop parachute"
              width="86"
              height="86"
              draggable={false}
              className="animate-float block size-[86px] object-contain"
            />
            <div className="flex w-full items-center justify-between pt-1">
              <div>
                <p className="text-[16px] font-bold text-white">
                  Dollar Drop
                </p>
                <div className="mt-1 flex items-center gap-1.5 text-[14px] font-medium text-white">
                  <span aria-hidden="true" className="text-[18px] leading-none">🎟️</span>
                  <span>{playPasses}</span>
                </div>
              </div>
              <button
                type="button"
                disabled={playPasses <= 0}
                onClick={onStartPassGame}
                className="inline-flex h-[38px] min-w-[68px] cursor-pointer items-center justify-center rounded-[12px] bg-brand px-5 text-[14px] font-semibold text-white transition-all hover:bg-brand-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
              >
                Play
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenGetMore}
            className="flex h-[46px] w-full cursor-pointer items-center justify-center border-t border-white/10 bg-transparent text-[14px] font-medium text-brand transition-colors hover:bg-white/[0.05]"
          >
            Get more Play Pass
          </button>
        </div>

        {/* Daily free play bar matching Figma (270:550 white bar -> 285:299 cooldown bar) */}
        {freePlayUsed ? (
          <div className="flex h-[48px] w-full items-center justify-center rounded-[14px] bg-[#211d21] px-4 text-[14px] font-medium text-secondary tabular-nums">
            Claim free play in 23:59:59
          </div>
        ) : (
          <div className="flex h-[52px] items-center justify-between gap-2 rounded-[14px] bg-white pl-3.5 pr-1.5">
            <div className="flex min-w-0 items-center gap-2 text-[14px] font-medium text-black">
              <span aria-hidden="true" className="shrink-0 text-[18px] leading-none">🎟️</span>
              <span className="truncate">1 free play pass</span>
            </div>
            <button
              type="button"
              onClick={onStartFreeGame}
              className="inline-flex h-[38px] min-w-[68px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] bg-brand px-4 text-[14px] font-semibold text-white transition-all hover:bg-brand-hover active:scale-95"
            >
              Play
            </button>
          </div>
        )}
      </div>
    </SheetShell>
  )
}

export function AddBookmarkSheet({ onAdd, onClose }) {
  const [name, setName] = useState('Dollar Drop')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const cleanName = name.trim()
    if (!cleanName) {
      setError('Enter a name for this bookmark.')
      return
    }
    onAdd({ id: `${Date.now()}`, name: cleanName, command: '/dollardrop' })
    onClose()
  }

  return (
    <SheetShell
      title="Add Bookmark"
      subtitle="Save a quick command to your command menu"
      onClose={onClose}
      nodeId="204:1695"
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-2">
          <label htmlFor="bookmark-name" className="text-[13.5px] text-secondary">
            Name
          </label>
          <input
            id="bookmark-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (error) setError('')
            }}
            placeholder="Dollar Drop"
            className="h-[45px] w-full rounded-[12px] bg-surface px-3 text-[14px] text-white outline-none placeholder:text-placeholder focus:ring-1 focus:ring-brand"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="bookmark-cmd" className="text-[13.5px] text-secondary">
            Command
          </label>
          <input
            id="bookmark-cmd"
            type="text"
            value="/dollardrop"
            readOnly
            className="h-[45px] w-full cursor-not-allowed rounded-[12px] bg-surface px-3 text-[14px] text-muted outline-none"
          />
        </div>

        {error && <p className="text-[12px] text-[#ff6b6b]">{error}</p>}

        <button
          type="submit"
          className="mt-1 flex h-[47px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-brand text-[15px] font-medium text-white transition-all hover:bg-brand-hover active:scale-[0.98]"
        >
          Add Bookmark
        </button>
      </form>
    </SheetShell>
  )
}
