import { useState } from 'react'
import { findAppeal, loadAppeals, removeAppeal } from '../../utils/appeals'
import { validateAppealLookup } from '../../utils/validation'
import { CheckIcon } from '../Icons'
import { InputField, PrimaryButton, TextLinkButton } from './FormControls'

function formatTimestamp(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

export function AppealStatusStep({
  initialAppeal = null,
  onStartNewAppeal,
  onBackToLogin,
  onToast,
}) {
  const [query, setQuery] = useState(initialAppeal?.id || '')
  const [error, setError] = useState('')
  const [appeal, setAppeal] = useState(initialAppeal)
  const [notFound, setNotFound] = useState(false)
  const [recentAppeals, setRecentAppeals] = useState(() => loadAppeals())

  function handleSearch(e) {
    e.preventDefault()
    const msg = validateAppealLookup(query)
    setError(msg)
    setNotFound(false)
    if (msg) return

    const match = findAppeal(query)
    if (!match) {
      setAppeal(null)
      setNotFound(true)
      return
    }
    setAppeal(match)
  }

  function handleCopyId(id) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(id).catch(() => {})
    }
    onToast?.(`Copied ${id}`)
  }

  function handleWithdraw(id) {
    removeAppeal(id)
    const remaining = loadAppeals()
    setRecentAppeals(remaining)
    setAppeal(null)
    setQuery('')
    onToast?.(`Appeal ${id} withdrawn`)
  }

  const timelineSteps = [
    { label: 'Appeal submitted', state: 'done' },
    { label: 'Email verified', state: 'done' },
    { label: 'Under review', state: 'active' },
    { label: 'Resolution sent via email', state: 'pending' },
  ]

  return (
    <div className="flex w-full flex-col gap-[20px]">
      <div className="flex flex-col gap-[4px]">
        <h2
          id="auth-modal-title"
          className="text-[20px] font-bold leading-[1.45] tracking-[-0.01em] text-white"
        >
          Appeal status
        </h2>
        <p className="text-[13px] leading-[1.5] text-[#727272]">
          Look up your appeal using your reference ID or email address.
        </p>
      </div>

      {/* Lookup form */}
      <form className="flex w-full flex-col gap-[12px]" onSubmit={handleSearch} noValidate>
        <InputField
          id="appeal-lookup"
          type="text"
          placeholder="MB-2026-1234 or you@email.com"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            if (error) setError('')
            if (notFound) setNotFound(false)
          }}
          error={error}
        />
        <PrimaryButton>Check Status</PrimaryButton>
      </form>

      {notFound && (
        <p className="rounded-[12px] border border-white/8 bg-surface px-3.5 py-3 text-[13px] text-secondary">
          No appeal found for “{query.trim()}”. Appeals submitted in this browser
          are saved locally for preview.
        </p>
      )}

      {/* Found appeal details */}
      {appeal && (
        <div className="flex flex-col gap-[14px] rounded-[14px] border border-white/8 bg-surface p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-bold text-white">
                  {appeal.id}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyId(appeal.id)}
                  className="cursor-pointer rounded-[6px] bg-white/8 px-2 py-0.5 text-[11px] font-medium text-secondary transition-colors hover:bg-white/15 hover:text-white"
                >
                  Copy
                </button>
              </div>
              <p className="mt-0.5 truncate text-[12px] text-muted">
                {appeal.email} · {formatTimestamp(appeal.createdAt)}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-brand/20 px-2.5 py-0.5 text-[11px] font-semibold text-brand">
              {appeal.status}
            </span>
          </div>

          <div className="rounded-[10px] bg-black/40 p-3 text-[12.5px] leading-[1.5]">
            <p className="font-semibold text-white">{appeal.issueLabel}</p>
            <p className="mt-1 text-secondary">{appeal.details}</p>
          </div>

          {/* Review timeline */}
          <ol className="flex flex-col gap-[10px]" aria-label="Appeal progress">
            {timelineSteps.map((step) => (
              <li key={step.label} className="flex items-center gap-[10px]">
                <span
                  className={`flex size-[18px] shrink-0 items-center justify-center rounded-full ${
                    step.state === 'done'
                      ? 'bg-brand text-white'
                      : step.state === 'active'
                        ? 'border-2 border-brand bg-brand/20'
                        : 'border border-white/25 bg-transparent'
                  }`}
                  aria-hidden="true"
                >
                  {step.state === 'done' && <CheckIcon className="size-[10px]" />}
                  {step.state === 'active' && (
                    <span className="size-[6px] animate-pulse rounded-full bg-brand" />
                  )}
                </span>
                <span
                  className={`text-[13px] ${
                    step.state === 'pending'
                      ? 'text-muted'
                      : 'font-medium text-white'
                  }`}
                >
                  {step.label}
                </span>
              </li>
            ))}
          </ol>

          <button
            type="button"
            onClick={() => handleWithdraw(appeal.id)}
            className="mt-1 w-fit cursor-pointer bg-transparent p-0 text-[12.5px] font-medium text-[#ff6b6b] transition-opacity hover:opacity-80"
          >
            Withdraw appeal
          </button>
        </div>
      )}

      {/* Quick list of saved local appeals */}
      {!appeal && recentAppeals.length > 0 && (
        <div className="flex flex-col gap-[8px]">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
            Recent appeals (local)
          </p>
          {recentAppeals.slice(0, 3).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setQuery(item.id)
                setAppeal(item)
                setNotFound(false)
              }}
              className="flex cursor-pointer items-center justify-between rounded-[12px] bg-surface px-3.5 py-2.5 text-left transition-colors hover:bg-surface-hover"
            >
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-white">{item.id}</p>
                <p className="truncate text-[11.5px] text-muted">
                  {item.issueLabel}
                </p>
              </div>
              <span className="ml-2 shrink-0 rounded-full bg-brand/20 px-2 py-0.5 text-[10px] font-semibold text-brand">
                {item.status}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="flex  font-light flex-wrap items-center justify-between gap-2">
        <TextLinkButton onClick={onStartNewAppeal}>
          Submit new appeal
        </TextLinkButton>
        <TextLinkButton onClick={onBackToLogin}>Back to Log in</TextLinkButton>
      </div>
    </div>
  )
}
