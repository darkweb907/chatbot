import { useState } from 'react'
import { validateEmail } from '../../utils/validation'
import { InputField, PrimaryButton, TextLinkButton } from './FormControls'

export function AccountAppealStep({
  email,
  setEmail,
  onNext,
  onCheckStatus,
  onGoForgotPassword,
}) {
  const [error, setError] = useState('')
  const [touched, setTouched] = useState(false)

  function handleChange(e) {
    const val = e.target.value
    setEmail(val)
    if (touched) setError(validateEmail(val))
  }

  function handleBlur() {
    setTouched(true)
    setError(validateEmail(email))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setTouched(true)
    const msg = validateEmail(email)
    setError(msg)
    if (msg) return
    onNext()
  }

  return (
    <div className="flex w-full flex-col gap-[24px]" data-node-id="85:199">
      <div className="flex flex-col gap-[5px]">
        <h2
          id="auth-modal-title"
          className="text-[20px] font-bold leading-[1.45] tracking-[-0.01em] text-white"
          data-node-id="85:158"
        >
          Account appeal
        </h2>
        <p className="text-[14px] leading-[1.5] text-[#727272]" data-node-id="85:159">
          We need your email to keep record of your appeal status.
        </p>
      </div>

      <form className="flex w-full flex-col gap-[12px]" onSubmit={handleSubmit} noValidate>
        <div className="flex w-full flex-col gap-[20px]">
          <InputField
            id="appeal-email"
            label="Email"
            type="email"
            placeholder="Your@email.com"
            autoComplete="email"
            value={email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={error}
          />
          <PrimaryButton>Next</PrimaryButton>
        </div>

        <div className="flex font-light flex-col items-start gap-[2px]">
          <TextLinkButton onClick={onCheckStatus}>
            Check appeal status
          </TextLinkButton>
          <TextLinkButton
            onClick={() => {
              setTouched(true)
              const msg = validateEmail(email)
              setError(msg)
              if (msg) return
              onGoForgotPassword()
            }}
          >
            Forgot password instead?
          </TextLinkButton>
        </div>
      </form>
    </div>
  )
}
