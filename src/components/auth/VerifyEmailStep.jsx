import { useState } from 'react'
import { maskEmail, validateVerificationCode } from '../../utils/validation'
import { CodeInput, PrimaryButton, TextLinkButton } from './FormControls'

export function VerifyEmailStep({
  email,
  title = 'Verify your email',
  description,
  submitLabel = 'Continue',
  showHelpLink = true,
  expectedCode,
  onSubmit,
  onDidntReceive,
  onResend,
}) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState(false)

  const defaultDesc = `A 6-digit code has been sent to ${maskEmail(email)}. Please enter it within 30 minutes.`

  function handleCodeChange(val) {
    setCode(val)
    if (touched) setError(validateVerificationCode(val))
  }

  function handleBlur() {
    setTouched(true)
    setError(validateVerificationCode(code))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setTouched(true)
    const msg = validateVerificationCode(code)
    if (msg) {
      setError(msg)
      return
    }
    if (expectedCode && code !== expectedCode) {
      setError('Incorrect verification code. Please check and try again.')
      return
    }
    onSubmit(code)
  }

  return (
    <div className="flex w-full flex-col gap-[24px]" data-node-id="70:308">
      <div className="flex flex-col gap-[4px]">
        <h2
          id="auth-modal-title"
          className="text-[20px] font-bold leading-[1.45] tracking-[-0.01em] text-white"
          data-node-id="63:273"
        >
          {title}
        </h2>
        <p className="text-[14px] leading-[1.5] text-[#727272]" data-node-id="63:274">
          {description || defaultDesc}
        </p>
      </div>

      {expectedCode && (
        <div className="flex items-center justify-between rounded-[10px] border border-brand/25 bg-brand/10 px-3 py-2 text-[12px]">
          <span className="text-secondary">Demo code (frontend only)</span>
          <button
            type="button"
            onClick={() => {
              setCode(expectedCode)
              setError('')
            }}
            className="cursor-pointer rounded-[6px] bg-brand/20 px-2 py-0.5 font-semibold tracking-[0.12em] text-brand transition-opacity hover:opacity-85"
            title="Click to autofill"
          >
            {expectedCode}
          </button>
        </div>
      )}

      <form className="flex w-full flex-col gap-[12px]" onSubmit={handleSubmit} noValidate>
        <div className="flex w-full flex-col gap-[20px]">
          <CodeInput
            value={code}
            onChange={handleCodeChange}
            onBlur={handleBlur}
            onResend={onResend}
            error={error}
          />
          <PrimaryButton>{submitLabel}</PrimaryButton>
        </div>

        {showHelpLink && (
          <div className="flex items-start">
            <TextLinkButton onClick={onDidntReceive}>
              Didn’t receive code?
            </TextLinkButton>
          </div>
        )}
      </form>
    </div>
  )
}
