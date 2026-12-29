import { useState } from 'react'
import { APPEAL_ISSUES } from '../../utils/appeals'
import {
  maskEmail,
  validateAppealDetails,
  validateAppealIssue,
  validateNickname,
} from '../../utils/validation'
import { FieldError, InputField, PrimaryButton } from './FormControls'

export function AccountAppealDetailsStep({
  email,
  issue,
  setIssue,
  details,
  setDetails,
  nickname,
  setNickname,
  onContinue,
  onShortcutForgotPassword,
}) {
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  function validateOptionalNickname(value) {
    if (!value.trim()) return ''
    return validateNickname(value)
  }

  function handleSelectIssue(issueId) {
    setIssue(issueId)
    if (touched.issue) {
      setErrors((prev) => ({ ...prev, issue: validateAppealIssue(issueId) }))
    }
  }

  function handleDetailsChange(e) {
    const val = e.target.value.slice(0, 500)
    setDetails(val)
    if (touched.details) {
      setErrors((prev) => ({ ...prev, details: validateAppealDetails(val) }))
    }
  }

  function handleNicknameChange(e) {
    const val = e.target.value
    setNickname(val)
    if (touched.nickname) {
      setErrors((prev) => ({ ...prev, nickname: validateOptionalNickname(val) }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()

    // If the user just forgot their password, route straight to password reset verification
    if (issue === 'forgot-password') {
      onShortcutForgotPassword()
      return
    }

    const nextErrors = {
      issue: validateAppealIssue(issue),
      details: validateAppealDetails(details),
      nickname: validateOptionalNickname(nickname),
    }
    setTouched({ issue: true, details: true, nickname: true })
    setErrors(nextErrors)

    if (Object.values(nextErrors).some(Boolean)) return
    onContinue()
  }

  return (
    <div className="flex w-full flex-col gap-[20px]">
      <div className="flex flex-col gap-[4px]">
        <h2
          id="auth-modal-title"
          className="text-[20px] font-bold leading-[1.45] tracking-[-0.01em] text-white"
        >
          What went wrong?
        </h2>
        <p className="text-[13px] leading-[1.5] text-[#727272]">
          Submitting appeal for{' '}
          <span className="text-secondary">{maskEmail(email)}</span>
        </p>
      </div>

      <form className="flex w-full flex-col gap-[16px]" onSubmit={handleSubmit} noValidate>
        {/* Issue selector */}
        <div className="flex flex-col gap-[8px]">
          <span className="text-[14px] font-normal leading-[1.5] text-secondary">
            Select an issue
          </span>
          <div className="flex flex-col gap-[8px]" role="radiogroup" aria-label="Sign-in issue">
            {APPEAL_ISSUES.map((item) => {
              const selected = issue === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelectIssue(item.id)}
                  className={`flex w-full cursor-pointer items-start gap-[10px] rounded-[12px] border px-[12px] py-[10px] text-left transition-colors duration-150 ${
                    selected
                      ? 'border-brand bg-brand/10'
                      : 'border-transparent bg-surface hover:bg-surface-hover'
                  }`}
                >
                  <span
                    className={`mt-[3px] flex size-[16px] shrink-0 items-center justify-center rounded-full border ${
                      selected ? 'border-brand' : 'border-white/35'
                    }`}
                    aria-hidden="true"
                  >
                    {selected && (
                      <span className="size-[8px] rounded-full bg-brand" />
                    )}
                  </span>
                  <span className="flex flex-col gap-[2px]">
                    <span className="text-[13.5px] font-medium leading-[1.35] text-white">
                      {item.label}
                    </span>
                    <span className="text-[12px] leading-[1.4] text-muted">
                      {item.description}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
          <FieldError id="appeal-issue-error" message={errors.issue} />
        </div>

        {/* Hide description/nickname when jumping straight to password reset */}
        {issue !== 'forgot-password' && (
          <>
            <InputField
              id="appeal-nickname"
              label="Account nickname (Optional)"
              type="text"
              placeholder="Your nickname"
              maxLength={24}
              value={nickname}
              onChange={handleNicknameChange}
              onBlur={() => {
                setTouched((prev) => ({ ...prev, nickname: true }))
                setErrors((prev) => ({
                  ...prev,
                  nickname: validateOptionalNickname(nickname),
                }))
              }}
              error={errors.nickname}
            />

            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="appeal-details"
                  className="text-[14px] font-normal leading-[1.5] text-secondary"
                >
                  Describe the issue
                </label>
                <span className="text-[11px] text-muted">
                  {details.length}/500
                </span>
              </div>
              <textarea
                id="appeal-details"
                rows={3}
                value={details}
                onChange={handleDetailsChange}
                onBlur={() => {
                  setTouched((prev) => ({ ...prev, details: true }))
                  setErrors((prev) => ({
                    ...prev,
                    details: validateAppealDetails(details),
                  }))
                }}
                placeholder="Tell us what happened when you tried to log in..."
                aria-invalid={Boolean(errors.details)}
                aria-describedby={errors.details ? 'appeal-details-error' : undefined}
                className={`w-full resize-none rounded-[12px] border bg-surface p-[12px] text-[14px] leading-[1.5] text-white outline-none transition-colors duration-150 placeholder:text-placeholder ${
                  errors.details
                    ? 'border-[#ff6b6b] focus:border-[#ff6b6b]'
                    : 'border-transparent focus:border-brand'
                }`}
              />
              <FieldError id="appeal-details-error" message={errors.details} />
            </div>
          </>
        )}

        <PrimaryButton>
          {issue === 'forgot-password'
            ? 'Reset Password'
            : 'Send Verification Code'}
        </PrimaryButton>
      </form>
    </div>
  )
}
