import { useState } from 'react'
import {
  validateEmail,
  validateNewPassword,
  validateNickname,
  validateReferral,
  validateTerms,
} from '../../utils/validation'
import { CheckIcon } from '../Icons'
import {
  FieldError,
  InputField,
  PasswordField,
  PasswordRules,
  PrimaryButton,
  TextLinkButton,
} from './FormControls'

export function RegisterStep({
  email,
  setEmail,
  nickname,
  setNickname,
  password,
  setPassword,
  referral,
  setReferral,
  onRegister,
  onGoLogin,
  onOpenPrivacy,
}) {
  const [accepted, setAccepted] = useState(false)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  function runFieldValidation(field, nextValues = {}) {
    const e = nextValues.email ?? email
    const n = nextValues.nickname ?? nickname
    const p = nextValues.password ?? password
    const r = nextValues.referral ?? referral
    const a = nextValues.accepted ?? accepted

    switch (field) {
      case 'email':
        return validateEmail(e)
      case 'nickname':
        return validateNickname(n)
      case 'password':
        return validateNewPassword(p)
      case 'referral':
        return validateReferral(r)
      case 'accepted':
        return validateTerms(a)
      default:
        return ''
    }
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: runFieldValidation(field) }))
  }

  function handleFieldChange(field, setter, value) {
    setter(value)
    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: runFieldValidation(field, { [field]: value }),
      }))
    }
  }

  function handleToggleAccepted() {
    const next = !accepted
    setAccepted(next)
    if (touched.accepted) {
      setErrors((prev) => ({
        ...prev,
        accepted: validateTerms(next),
      }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = {
      email: validateEmail(email),
      nickname: validateNickname(nickname),
      password: validateNewPassword(password),
      referral: validateReferral(referral),
      accepted: validateTerms(accepted),
    }
    setTouched({
      email: true,
      nickname: true,
      password: true,
      referral: true,
      accepted: true,
    })
    setErrors(nextErrors)

    const hasError = Object.values(nextErrors).some(Boolean)
    if (hasError) return

    onRegister()
  }

  return (
    <div className="flex w-full flex-col gap-[22px]" data-node-id="63:245">
      <h2
        id="auth-modal-title"
        className="text-[20px] font-bold leading-[1.45] tracking-[-0.01em] text-white"
        data-node-id="62:49"
      >
        Welcome to Moniebolt
      </h2>

      <form className="flex w-full flex-col gap-[16px]" onSubmit={handleSubmit} noValidate>
        <div className="flex w-full flex-col gap-[12px]">
          <InputField
            id="register-email"
            label="Email"
            type="email"
            placeholder="Your@email.com"
            autoComplete="email"
            value={email}
            onChange={(e) => handleFieldChange('email', setEmail, e.target.value)}
            onBlur={() => handleBlur('email')}
            error={errors.email}
          />

          <InputField
            id="register-nickname"
            label="Nickname"
            type="text"
            placeholder="John"
            autoComplete="username"
            maxLength={24}
            value={nickname}
            onChange={(e) => handleFieldChange('nickname', setNickname, e.target.value)}
            onBlur={() => handleBlur('nickname')}
            error={errors.nickname}
          />

          <div className="flex flex-col gap-[8px]">
            <PasswordField
              id="register-password"
              label="Password"
              placeholder="Create a password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => handleFieldChange('password', setPassword, e.target.value)}
              onBlur={() => handleBlur('password')}
              error={errors.password}
            />
            {password.length > 0 && <PasswordRules value={password} />}
          </div>

          <InputField
            id="register-referral"
            label="Referral (Optional)"
            type="text"
            placeholder="Enter referral code"
            maxLength={20}
            value={referral}
            onChange={(e) => handleFieldChange('referral', setReferral, e.target.value)}
            onBlur={() => handleBlur('referral')}
            error={errors.referral}
          />
        </div>

        {/* Terms checkbox */}
        <div className="flex flex-col gap-[6px]">
          <label className="flex cursor-pointer items-start gap-[10px]">
            <input
              type="checkbox"
              checked={accepted}
              onChange={handleToggleAccepted}
              aria-invalid={Boolean(errors.accepted)}
              className="peer sr-only"
            />
            <span
              className={`mt-[2px] flex size-[18px] shrink-0 items-center justify-center rounded-[4px] border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand ${
                accepted
                  ? 'border-brand bg-brand text-white'
                  : errors.accepted
                    ? 'border-[#ff6b6b] bg-transparent'
                    : 'border-white/40 bg-transparent'
              }`}
              aria-hidden="true"
            >
              {accepted && <CheckIcon className="size-[12px]" />}
            </span>
            <span className="text-[12.5px] leading-[1.45] text-secondary">
              By creating an account, I agree to Moniebolt’s{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  onOpenPrivacy?.()
                }}
                className="cursor-pointer bg-transparent p-0 font-normal text-[#9bd45a] underline underline-offset-2 hover:opacity-85"
              >
                Privacy Policy
              </button>{' '}
              <span className="underline underline-offset-2">
                and to joining the waitlist to receive an email when Moniebolt
                goes live.
              </span>
            </span>
          </label>
          <FieldError id="register-terms-error" message={errors.accepted} />
        </div>

        <div className="flex flex-col gap-[8px]">
          <PrimaryButton>Register</PrimaryButton>
          <div className="flex items-start">
            <TextLinkButton onClick={onGoLogin}>Log in</TextLinkButton>
          </div>
        </div>
      </form>
    </div>
  )
}
