import { useEffect, useState } from 'react'
import { CheckCircleIcon, EyeIcon, EyeOffIcon } from '../Icons'
import { getPasswordChecks } from '../../utils/validation'

export function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="text-[12px] leading-[1.4] text-[#ff6b6b]">
      {message}
    </p>
  )
}

export function InputField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  autoComplete,
  inputMode,
  maxLength,
}) {
  const errorId = `${id}-error`
  return (
    <div className="flex w-full flex-col gap-[8px]">
      {label && (
        <label
          htmlFor={id}
          className="text-[14px] font-normal leading-[1.5] text-secondary"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`h-[45px] w-full scroll-mt-6 rounded-[12px] border bg-surface px-[12px] text-[16px] font-normal leading-[1.5] text-white outline-none transition-colors duration-150 placeholder:text-placeholder md:text-[14px] ${
          error ? 'border-[#ff6b6b] focus:border-[#ff6b6b]' : 'border-transparent focus:border-brand'
        }`}
      />
      <FieldError id={errorId} message={error} />
    </div>
  )
}

export function PasswordField({
  id,
  label = 'Password',
  value,
  onChange,
  onBlur,
  placeholder = 'Enter your password',
  error,
  autoComplete = 'current-password',
}) {
  const [visible, setVisible] = useState(false)
  const errorId = `${id}-error`

  return (
    <div className="flex w-full flex-col gap-[8px]">
      {label && (
        <label
          htmlFor={id}
          className="text-[14px] font-normal leading-[1.5] text-secondary"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`h-[45px] w-full scroll-mt-6 rounded-[12px] border bg-surface pl-[12px] pr-[44px] text-[16px] font-normal leading-[1.5] text-white outline-none transition-colors duration-150 placeholder:text-placeholder md:text-[14px] ${
            error ? 'border-[#ff6b6b] focus:border-[#ff6b6b]' : 'border-transparent focus:border-brand'
          }`}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="absolute right-[10px] inline-flex size-[28px] cursor-pointer items-center justify-center rounded-full text-[#727272] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-brand"
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}

const PASSWORD_RULE_ITEMS = [
  { key: 'length', label: '8 to 128 characters' },
  { key: 'number', label: 'At least 1 number' },
  { key: 'uppercase', label: 'At least 1 upper case letter' },
]

export function PasswordRules({ value }) {
  const checks = getPasswordChecks(value)
  return (
    <ul className="flex flex-col gap-[5px]" aria-label="Password requirements">
      {PASSWORD_RULE_ITEMS.map((rule) => {
        const passed = checks[rule.key]
        return (
          <li
            key={rule.key}
            className={`flex items-center gap-[7px] text-[13px] leading-[1.5] transition-colors duration-150 ${
              passed ? 'text-brand' : 'text-[#727272]'
            }`}
          >
            <CheckCircleIcon className="size-[14px] shrink-0" />
            <span className="whitespace-nowrap">{rule.label}</span>
          </li>
        )
      })}
    </ul>
  )
}

export function CodeInput({
  id = 'verification-code',
  label = 'Verification code',
  value,
  onChange,
  onBlur,
  onResend,
  error,
  initialSeconds = 44,
}) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)
  const errorId = `${id}-error`

  useEffect(() => {
    if (secondsLeft <= 0) return
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [secondsLeft])

  function handleResend() {
    if (secondsLeft > 0) return
    setSecondsLeft(initialSeconds)
    onResend?.()
  }

  return (
    <div className="flex w-full flex-col gap-[8px]">
      <label
        htmlFor={id}
        className="text-[14px] font-normal leading-[1.5] text-secondary"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={value}
          onChange={(e) => {
            const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 6)
            onChange(digitsOnly)
          }}
          onBlur={onBlur}
          placeholder="6-digit code"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`h-[45px] w-full scroll-mt-6 rounded-[12px] border bg-surface pl-[12px] pr-[108px] text-[16px] font-normal tracking-[0.14em] text-white outline-none transition-colors duration-150 placeholder:tracking-normal placeholder:text-placeholder md:text-[14px] ${
            error ? 'border-[#ff6b6b] focus:border-[#ff6b6b]' : 'border-transparent focus:border-brand'
          }`}
        />
        <button
          type="button"
          onClick={handleResend}
          disabled={secondsLeft > 0}
          className={`absolute right-[12px] bg-transparent p-0 text-[13px] font-medium whitespace-nowrap transition-colors ${
            secondsLeft > 0
              ? 'cursor-default text-[#727272]'
              : 'cursor-pointer text-brand hover:opacity-85'
          }`}
        >
          {secondsLeft > 0 ? `Resend(${secondsLeft}s)` : 'Resend code'}
        </button>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}

export function PrimaryButton({ children, type = 'submit', onClick, disabled }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="flex h-[47px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-brand text-[15px] font-medium leading-[1.5] text-white transition duration-150 hover:bg-brand-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </button>
  )
}

export function TextLinkButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer bg-transparent p-0 text-left text-[14px] font-normal leading-[32px] text-brand transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      {children}
    </button>
  )
}
