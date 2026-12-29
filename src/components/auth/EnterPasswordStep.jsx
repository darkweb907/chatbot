import { useState } from 'react'
import { maskEmail, validateLoginPassword } from '../../utils/validation'
import { PasswordField, PrimaryButton, TextLinkButton } from './FormControls'

export function EnterPasswordStep({ email, onContinue, onForgotPassword }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState(false)

  function handleChange(e) {
    const val = e.target.value
    setPassword(val)
    if (touched) setError(validateLoginPassword(val))
  }

  function handleBlur() {
    setTouched(true)
    setError(validateLoginPassword(password))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setTouched(true)
    const msg = validateLoginPassword(password)
    setError(msg)
    if (msg) return
    onContinue(password)
  }

  return (
    <div className="flex w-full flex-col gap-[26px]" data-node-id="53:823">
      <div className="flex flex-col gap-[2px]">
        <h2
          id="auth-modal-title"
          className="text-[20px] font-bold leading-[1.45] tracking-[-0.01em] text-white"
          data-node-id="49:780"
        >
          Enter your password
        </h2>
        <p className="text-[14px] leading-[1.5] text-[#727272]" data-node-id="53:813">
          {maskEmail(email)}
        </p>
      </div>

      <form className="flex w-full flex-col gap-[12px]" onSubmit={handleSubmit} noValidate>
        <div className="flex w-full flex-col gap-[20px]">
          <PasswordField
            id="login-password"
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={error}
          />
          <PrimaryButton>Continue</PrimaryButton>
        </div>

        <div className="flex flex-col items-start">
          <TextLinkButton onClick={onForgotPassword}>Forgot password?</TextLinkButton>
        </div>
      </form>
    </div>
  )
}
