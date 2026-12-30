import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import closeIcon from '../../assets/figma/close-icon.svg'
import exchangeBinance from '../../assets/figma/exchange-binance.png'
import exchangeBitget from '../../assets/figma/exchange-bitget.png'
import exchangeBybit from '../../assets/figma/exchange-bybit.png'
import exchangeKucoin from '../../assets/figma/exchange-kucoin.png'
import matrixBg from '../../assets/figma/matrix-bg.png'
import moneyTokenImg from '../../assets/figma/money-token.png'
import { CheckIcon } from '../Icons'
import { CopyIcon, HistoryIcon } from './HomeIcons'
import { SheetShell } from './SheetShell'

const CONTRACT_ADDRESS = '764578834hjnfhyru738jfj'

const EXCHANGE_BADGES = [
  { id: 'bitget', alt: 'Bitget', src: exchangeBitget },
  { id: 'binance', alt: 'Binance', src: exchangeBinance },
  { id: 'kucoin', alt: 'KuCoin', src: exchangeKucoin },
  { id: 'bybit', alt: 'Bybit', src: exchangeBybit },
]

function InfoItalicIcon({ className = 'size-[22px]' }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="13.5" cy="5.5" r="2.1" fill="currentColor" />
      <path
        d="M10.2 10.5c1.1-.7 2.8-.9 3.6-.3.6.5.5 1.4.2 2.4l-1.5 5.1c-.2.7 0 1.2.6 1.2.6 0 1.3-.4 1.9-1l.6.9c-1.1 1.3-2.6 2-4.1 2-1.6 0-2.5-.9-2.1-2.6l1.3-4.7c.2-.7.1-1.1-.6-1.1-.5 0-1.1.2-1.6.5l-.4-1.1c.6-.5 1.3-.9 2.1-1.3z"
        fill="currentColor"
      />
    </svg>
  )
}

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
    { label: 'total supply', value: '20,777,211' },
  ]

  return (
    <SheetShell
      title="Stats"
      subtitle="Update on the $MONEY airdrop"
      onClose={onClose}
      nodeId="294:377"
      maxWidth="md:max-w-[760px]"
    >
      <div className="flex flex-col gap-7 pt-1">
        {/* Metrics row matching Figma (green numbers, gray labels) */}
        <div className="grid grid-cols-3 gap-2 text-center">
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              style={{ animationDelay: `${idx * 60}ms` }}
              className="animate-msg-left"
            >
              <p className="text-[16px] font-bold tracking-tight text-brand tabular-nums sm:text-[18px]">
                {m.value}
              </p>
              <p className="mt-1 text-[12px] text-muted">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Contract Address matching Figma (green address, gray label) */}
        <div className="animate-msg-left flex flex-col items-center gap-1.5 text-center">
          <div className="flex w-full min-w-0 items-center justify-center gap-2">
            <span className="min-w-0 break-all text-[15px] font-medium text-brand">
              {CONTRACT_ADDRESS}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy contract address"
              className="inline-flex size-[26px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/8 text-secondary transition-all hover:bg-white/15 hover:text-white active:scale-90"
            >
              {copied ? (
                <CheckIcon className="size-[13px] text-brand" />
              ) : (
                <CopyIcon className="size-[13px]" />
              )}
            </button>
          </div>
          <span className="text-[12.5px] text-muted">Contract Address</span>
        </div>

        {/* Target exchange listing pill bar with uploaded exchange icons */}
        <div className="animate-msg-left flex items-center justify-between rounded-full bg-[#211d21] px-4 py-3">
          <span className="text-[14px] font-medium text-white">
            Target exchange listing
          </span>
          <div className="flex items-center -space-x-1.5">
            {EXCHANGE_BADGES.map((badge) => (
              <img
                key={badge.id}
                src={badge.src}
                alt={badge.alt}
                width="22"
                height="22"
                className="block size-[22px] shrink-0 rounded-full object-cover ring-1 ring-[#211d21]"
              />
            ))}
          </div>
        </div>

        <p className="px-2 text-center text-[12px] leading-[1.55] text-muted">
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

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        if (subView !== 'claim') {
          setSubView('claim')
        } else {
          onClose()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [subView, onClose])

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
        maxWidth="md:max-w-[760px]"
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
        maxWidth="md:max-w-[760px]"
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
                    <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-brand">
                      <img
                        src={moneyTokenImg}
                        alt=""
                        width="20"
                        height="12"
                        className="block h-auto w-[20px] object-contain brightness-0 invert"
                      />
                    </span>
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

  return createPortal(
    <div
      data-node-id="287:253"
      className="animate-backdrop fixed inset-x-0 top-[var(--app-offset-top,0px)] z-[100] flex h-[var(--app-height,100dvh)] w-full flex-col overflow-hidden bg-black"
      role="dialog"
      aria-modal="true"
      aria-label="$MONEY Claim"
    >
      {/* Full-viewport seamless matrix binary rain background (tiled horizontally on desktop so it never blurs or stretches) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black"
        aria-hidden="true"
      >
        <div
          className="absolute inset-x-0 -top-[2%] h-[108%] w-full bg-repeat-x"
          style={{
            backgroundImage: `url(${matrixBg})`,
            backgroundSize: 'auto 100%',
            backgroundPosition: 'center top',
            filter: 'contrast(2.6) brightness(0.48) saturate(1.45)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/80" />
      </div>

      {/* Centered responsive stage (no app header, full-height edge-to-edge matrix backdrop) */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[460px] flex-col justify-between md:max-w-[560px]">
        {/* Floating close button (290:649) */}
        <div className="flex shrink-0 justify-end px-3.5 pt-[max(16px,env(safe-area-inset-top))] md:px-5 md:pt-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close $MONEY Claim"
            className="inline-flex size-[34px] cursor-pointer items-center justify-center rounded-full bg-[#242426]/90 backdrop-blur-sm transition-all hover:bg-[#323236] active:scale-90 md:size-[38px]"
          >
            <img src={closeIcon} alt="" width="18" height="18" />
          </button>
        </div>

        {/* Centered accruing orb (287:260) + vertically stacked side action buttons (287:277) */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center">
          <div className="animate-orb-glow flex size-[122px] shrink-0 flex-col items-center justify-center rounded-full border-[1.5px] border-brand bg-[#262628]/95 text-center shadow-[0_0_28px_rgba(41,167,25,0.28)] sm:size-[136px] md:size-[152px]">
            <span className="text-[12px] font-normal leading-tight text-[#9e9ea3] md:text-[13px]">
              Accruing
            </span>
            <span className="my-0.5 text-[23px] font-bold leading-tight tracking-tight text-brand tabular-nums sm:text-[25px] md:text-[28px]">
              0.041
            </span>
            <span className="text-[11px] font-normal leading-tight text-[#9e9ea3] md:text-[12px]">
              MONEY/hour
            </span>
          </div>

          <div className="absolute right-3.5 bottom-5 flex flex-col gap-3.5 md:right-5 md:bottom-7">
            <button
              type="button"
              onClick={() => setSubView('about')}
              aria-label="About airdrop"
              title="How to claim"
              className="flex size-[52px] cursor-pointer items-center justify-center rounded-full bg-[#242426]/95 text-brand shadow-[0_8px_24px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#2f2f32] active:scale-90 md:size-[56px]"
            >
              <InfoItalicIcon className="size-[22px] md:size-[24px]" />
            </button>
            <button
              type="button"
              onClick={() => setSubView('history')}
              aria-label="Claim history"
              title="Claim history"
              className="flex size-[52px] cursor-pointer items-center justify-center rounded-full bg-[#242426]/95 text-brand shadow-[0_8px_24px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#2f2f32] active:scale-90 md:size-[56px]"
            >
              <HistoryIcon className="size-[23px] md:size-[25px]" />
            </button>
          </div>
        </div>

        {/* Bottom Claim panel (287:266) */}
        <div className="shrink-0 px-3 pb-[max(22px,env(safe-area-inset-bottom))] md:px-5 md:pb-8">
          <div className="rounded-[18px] bg-[#161618]/95 px-2.5 pt-2.5 pb-3 shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-md md:px-3.5 md:pt-3.5 md:pb-3.5">
            <div className="flex items-center justify-between gap-3 rounded-[14px] bg-[#242426] px-3 py-2.5 md:px-4 md:py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex size-[28px] shrink-0 items-center justify-center rounded-full bg-brand md:size-[32px]">
                  <img
                    src={moneyTokenImg}
                    alt=""
                    width="20"
                    height="12"
                    className={`block h-auto w-[20px] object-contain brightness-0 invert md:w-[22px] ${
                      justClaimed ? 'animate-pop' : ''
                    }`}
                  />
                </span>
                <div className="flex min-w-0 items-baseline gap-1.5">
                  <span className="text-[22px] font-bold leading-none tracking-tight text-white tabular-nums md:text-[24px]">
                    {accruedMoney.toFixed(2)}
                  </span>
                  <span className="text-[13px] font-medium text-[#b5b5b9]">
                    MONEY
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={!canClaim}
                onClick={handleClaimClick}
                className="inline-flex h-[38px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand px-5 text-[14px] font-semibold text-white transition-all hover:bg-brand-hover active:scale-95 disabled:cursor-not-allowed disabled:bg-white/12 disabled:text-muted md:h-[40px] md:px-6"
              >
                {justClaimed ? 'claimed' : 'claim'}
              </button>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[11.5px] font-medium text-[#d96b27] tabular-nums md:text-[12.5px]">
              <span>Expires in {formatCountdown(expiresIn)}</span>
              <span className="h-[11px] w-px bg-[#d96b27]/60" aria-hidden="true" />
              <span>Claim from 0.1</span>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
