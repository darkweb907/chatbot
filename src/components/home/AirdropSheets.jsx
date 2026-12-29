import { useEffect, useState } from 'react'
import moneiboltLogo from '../../assets/figma/moneibolt-logo.png'
import { CheckIcon } from '../Icons'
import { CopyIcon, HistoryIcon, InfoCircleIcon } from './HomeIcons'
import { SheetShell } from './SheetShell'

const CONTRACT_ADDRESS = '764578834hjnfhyru738jfj'

const EXCHANGE_BADGES = [
  { id: 'sol', label: 'SOL', bg: 'bg-[#7c3aed]' },
  { id: 'bnb', label: 'B', bg: 'bg-[#f59e0b]' },
  { id: 'okx', label: 'O', bg: 'bg-[#262629]' },
  { id: 'bybit', label: 'BY', bg: 'bg-[#0ea5e9]' },
]

export function StatsSheet({ totalClaimed, onClose, onToast }) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(CONTRACT_ADDRESS).catch(() => {})
    }
    setCopied(true)
    onToast?.('Contract address copied')
    window.setTimeout(() => setCopied(false), 1800)
  }

  const metrics = [
    { label: 'Available', value: '20,777,211' },
    {
      label: 'Claimed',
      value: (20777211 + Math.round(totalClaimed * 100)).toLocaleString(),
    },
    { label: 'Total supply', value: '20,777,211' },
  ]

  return (
    <SheetShell
      title="Stats"
      subtitle="Update on the $MONEY airdrop"
      onClose={onClose}
      nodeId="294:377"
    >
      <div className="flex flex-col gap-5">
        {/* Metrics row */}
        <div className="grid grid-cols-3 gap-2 text-center">
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              style={{ animationDelay: `${idx * 60}ms` }}
              className="animate-msg-left rounded-[12px] bg-surface px-2 py-3"
            >
              <p className="text-[13.5px] font-bold tracking-tight text-white sm:text-[15px]">
                {m.value}
              </p>
              <p className="mt-1 text-[11px] text-muted">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Contract Address */}
        <div className="animate-msg-left flex flex-col items-center gap-2 rounded-[14px] border border-white/8 bg-surface p-4 text-center">
          <div className="flex items-center gap-2">
            <span className="break-all font-mono text-[13px] font-semibold text-white">
              {CONTRACT_ADDRESS}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy contract address"
              className="inline-flex size-[28px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/20 active:scale-90"
            >
              {copied ? (
                <CheckIcon className="size-[13px] text-brand" />
              ) : (
                <CopyIcon className="size-[13px]" />
              )}
            </button>
          </div>
          <span className="text-[12px] text-muted">Contract Address</span>
        </div>

        {/* Target exchange listing */}
        <div className="animate-msg-left flex items-center justify-between rounded-[14px] bg-surface px-4 py-3">
          <span className="text-[13.5px] font-medium text-white">
            Target exchange listing
          </span>
          <div className="flex items-center -space-x-2">
            {EXCHANGE_BADGES.map((badge) => (
              <span
                key={badge.id}
                className={`flex size-[26px] items-center justify-center rounded-full border-2 border-surface text-[9px] font-bold text-white ${badge.bg}`}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>

        <p className="text-center text-[12px] leading-[1.55] text-secondary">
          No team allocation, no locks, no vesting and 100% of the token supply
          goes to the community via airdrop.
        </p>
      </div>
    </SheetShell>
  )
}

function formatCountdown(seconds) {
  const s = Math.max(0, seconds)
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  return `${h}:${m}:${sec}`
}

export function MoneyClaimSheet({
  accruedMoney,
  setAccruedMoney,
  claimHistory,
  onClaim,
  onClose,
}) {
  const [subView, setSubView] = useState('claim') // 'claim' | 'about' | 'history'
  const [expiresIn, setExpiresIn] = useState(3599)
  const [historyTab, setHistoryTab] = useState('all') // 'all' | 'pending' | 'settled'
  const [justClaimed, setJustClaimed] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setExpiresIn((s) => (s > 0 ? s - 1 : 3599))
      setAccruedMoney((val) => Number((val + 0.001).toFixed(3)))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [setAccruedMoney])

  const canClaim = accruedMoney >= 0.1

  function handleClaimClick() {
    if (!canClaim) return
    onClaim(accruedMoney)
    setExpiresIn(3599)
    setJustClaimed(true)
    window.setTimeout(() => setJustClaimed(false), 1200)
  }

  const filteredHistory = claimHistory.filter((item) =>
    historyTab === 'all' ? true : item.status.toLowerCase() === historyTab
  )

  if (subView === 'about') {
    return (
      <SheetShell
        title="About Airdrop"
        onBack={() => setSubView('claim')}
        onClose={onClose}
        nodeId="294:286"
      >
        <div className="animate-step-in flex flex-col gap-5 text-[13.5px] leading-[1.6]">
          <div>
            <h3 className="mb-1.5 text-[15px] font-bold text-white">
              How daily claims work
            </h3>
            <p className="text-secondary">
              Every 24 hours, a fresh MONEY allocation becomes available to
              eligible users. Claim it within the window and it’s credited
              directly to your connected Solana wallet. You pay the on-chain
              network fee in SOL each time you claim, the fee goes to the Solana
              network, and it keeps the claim process fair by deterring bots and
              farming. Miss the window and that day’s allocation expires and is
              not carried over.
            </p>
          </div>
          <div>
            <h3 className="mb-1.5 text-[15px] font-bold text-white">
              Pre-listing utility
            </h3>
            <p className="text-secondary">
              MONEY is the utility token for MonieBolt, used to unlock services
              and reduce fees. Before MONEY is listed and a market price is
              established, MonieBolt accepts MONEY for services at an
              introductory rate of 1 MONEY per $25 of services. This is an
              introductory acceptance rate for using MONEY on MonieBolt, it is
              not a token price, not a valuation, and not a promise of future
              value. MonieBolt may change or withdraw this rate at any time with
              notice. If and when MONEY is listed and a market price is
              established, services will be settled at the market price of
              MONEY, and MONEY fee discounts (up to 50%) will take effect. MONEY
              is not an investment; no return or profit is promised. You may
              read our whitepaper for more info.
            </p>
          </div>
        </div>
      </SheetShell>
    )
  }

  if (subView === 'history') {
    return (
      <SheetShell
        title="History"
        subtitle="Your $MONEY airdrop claims"
        onBack={() => setSubView('claim')}
        onClose={onClose}
        nodeId="294:358"
      >
        <div className="animate-step-in flex flex-col gap-4">
          {/* Filter tabs */}
          <div
            className="flex items-center gap-2 border-b border-divider pb-3"
            role="tablist"
            aria-label="Claim history filter"
          >
            {[
              { id: 'all', label: 'All' },
              { id: 'pending', label: 'Pending' },
              { id: 'settled', label: 'Settled' },
            ].map((tab) => {
              const active = historyTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setHistoryTab(tab.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                    active
                      ? 'bg-brand text-white shadow-[0_4px_14px_rgba(41,167,25,0.3)]'
                      : 'bg-surface text-secondary hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {filteredHistory.length === 0 ? (
            <div className="rounded-[14px] border border-dashed border-white/12 bg-surface/60 px-4 py-8 text-center text-[13px] text-muted">
              No {historyTab === 'all' ? '' : `${historyTab} `}claims yet.
            </div>
          ) : (
            <ul className="flex max-h-[280px] flex-col gap-2.5 overflow-y-auto pr-0.5">
              {filteredHistory.map((item, idx) => (
                <li
                  key={item.id}
                  style={{ animationDelay: `${idx * 40}ms` }}
                  className="animate-msg-left flex items-center justify-between gap-3 rounded-[12px] bg-surface px-3.5 py-3"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img
                      src={moneiboltLogo}
                      alt=""
                      className="size-[32px] shrink-0 rounded-full object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-semibold text-white">
                        +{item.amount.toFixed(2)} MONEY
                      </p>
                      <p className="text-[11px] text-muted">{item.time}</p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.status === 'Settled'
                        ? 'bg-brand/20 text-brand'
                        : 'bg-[#f59e0b]/20 text-[#fbbf24]'
                    }`}
                  >
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </SheetShell>
    )
  }

  return (
    <SheetShell
      title="$MONEY Claim"
      subtitle="Live daily allocation accruing on Solana"
      onClose={onClose}
      nodeId="287:253"
    >
      <div className="animate-step-in relative flex flex-col items-center gap-6 pt-2">
        {/* Glowing accruing orb + side quick buttons */}
        <div className="relative flex w-full items-center justify-center py-6">
          <div className="relative flex size-[168px] items-center justify-center">
            {/* Rotating dashed halo */}
            <div
              className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-brand/45"
              aria-hidden="true"
            />
            <div className="animate-orb-glow flex size-[138px] flex-col items-center justify-center rounded-full border border-brand/50 bg-gradient-to-b from-[#1f4d18]/90 via-[#122610] to-[#0b140a] text-center">
              <span className="text-[11px] font-medium text-[#8bf57f]">
                Accruing
              </span>
              <span className="mt-0.5 text-[24px] font-bold leading-tight tracking-tight text-white">
                0.041
              </span>
              <span className="text-[11px] font-medium text-secondary">
                MONEY/hour
              </span>
            </div>
          </div>

          {/* Floating side buttons matching Figma (287:277) */}
          <div className="absolute right-0 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => setSubView('about')}
              aria-label="About airdrop"
              title="How to claim"
              className="flex size-[46px] cursor-pointer items-center justify-center rounded-full border border-white/10 bg-surface text-white shadow-lg transition-all hover:scale-105 hover:bg-surface-hover active:scale-90"
            >
              <InfoCircleIcon className="size-[20px]" />
            </button>
            <button
              type="button"
              onClick={() => setSubView('history')}
              aria-label="Claim history"
              title="Claim history"
              className="flex size-[46px] cursor-pointer items-center justify-center rounded-full border border-white/10 bg-surface text-white shadow-lg transition-all hover:scale-105 hover:bg-surface-hover active:scale-90"
            >
              <HistoryIcon className="size-[20px]" />
            </button>
          </div>
        </div>

        {/* Claim panel matching Figma (287:266) */}
        <div className="w-full rounded-[16px] border border-white/8 bg-surface p-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src={moneiboltLogo}
                alt=""
                className={`size-[32px] shrink-0 rounded-full object-cover ${
                  justClaimed ? 'animate-pop' : ''
                }`}
              />
              <div className="flex items-baseline gap-1.5">
                <span className="text-[22px] font-bold tracking-tight text-white">
                  {accruedMoney.toFixed(3)}
                </span>
                <span className="text-[12.5px] font-semibold text-secondary">
                  MONEY
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={!canClaim}
              onClick={handleClaimClick}
              className="inline-flex h-[40px] cursor-pointer items-center justify-center rounded-[11px] bg-brand px-5 text-[14px] font-semibold text-white shadow-[0_6px_18px_rgba(41,167,25,0.3)] transition-all hover:bg-brand-hover active:scale-95 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-muted disabled:shadow-none"
            >
              {justClaimed ? 'Claimed!' : 'Claim'}
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2.5 border-t border-divider pt-2.5 text-[12px] text-muted">
            <span>Expires in {formatCountdown(expiresIn)}</span>
            <span className="h-[10px] w-px bg-white/15" aria-hidden="true" />
            <span>Claim from 0.1</span>
          </div>
        </div>
      </div>
    </SheetShell>
  )
}
