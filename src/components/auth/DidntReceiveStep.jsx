import { MailHelpIcon } from '../Icons'
import { PrimaryButton } from './FormControls'

export function DidntReceiveStep({ email, onOk }) {
  const displayEmail = (email || '').trim() || 'youremail@gmail.com'

  return (
    <div
      className="flex w-full flex-col items-center gap-[22px] pt-2"
      data-node-id="80:120"
    >
      <div className="flex flex-col items-center gap-[14px] text-center">
        <span className="text-white/70">
          <MailHelpIcon className="size-[40px]" />
        </span>
        <h2
          id="auth-modal-title"
          className="text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-white"
          data-node-id="74:96"
        >
          Didn’t Receive the Email Verification Code?
        </h2>
      </div>

      <ul className="flex w-full list-disc flex-col gap-[10px] pl-[20px] text-[14px] leading-[1.5] text-white">
        <li>Check if it is in your junk/spam mail.</li>
        <li>Make sure your email address is {displayEmail}.</li>
        <li>
          The email may be delayed for a few minutes. Try again after 20
          minutes.
        </li>
      </ul>

      <PrimaryButton type="button" onClick={onOk}>
        OK
      </PrimaryButton>
    </div>
  )
}
