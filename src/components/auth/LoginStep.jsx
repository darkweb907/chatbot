import { useState } from 'react'
import { validateEmail } from '../../utils/validation'
import { InputField, PrimaryButton, TextLinkButton } from './FormControls'

export function LoginStep({ email, setEmail, onNext, onGoRegister, onGoAppeal }) {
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
    <div className="flex w-full flex-col gap-[26px]" data-node-id="53:822">
      <h2
        id="auth-modal-title"
        className="text-[20px] font-bold leading-[1.45] tracking-[-0.01em] text-white"
        data-node-id="42:761"
      >
        Log in
      </h2>

      <form className="flex w-full flex-col gap-[12px]" onSubmit={handleSubmit} noValidate>
        <div className="flex w-full flex-col gap-[20px]">
          <InputField
            id="login-email"
            label="Email"
            type="email"
            placeholder="Your@email.com"
            autoComplete="email"
            value={email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={error}
          />
          <PrimaryButton>Log In</PrimaryButton>
        </div>

        <div className="flex font-light flex-col items-start gap-[2px]" data-node-id="42:772">
          <TextLinkButton onClick={onGoRegister}>
            Create a Moniebolt account
          </TextLinkButton>
          <TextLinkButton onClick={onGoAppeal}>Can’t log in?</TextLinkButton>
        </div>
      </form>
    </div>
  )
}
