import { CheckIcon } from '../Icons'
import { PrimaryButton } from './FormControls'

export function AuthSuccessStep({ title, message, buttonLabel = 'Done', onAction }) {
  return (
    <div className="flex w-full flex-col items-center gap-[20px] py-3 text-center">
      <div className="flex size-[56px] items-center justify-center rounded-full bg-brand/20 text-brand">
        <CheckIcon className="size-[28px]" />
      </div>

      <div className="flex flex-col gap-[6px]">
        <h2
          id="auth-modal-title"
          className="text-[20px] font-bold leading-[1.4] tracking-[-0.01em] text-white"
        >
          {title}
        </h2>
        <p className="text-[14px] leading-[1.55] text-secondary">{message}</p>
      </div>

      <PrimaryButton type="button" onClick={onAction}>
        {buttonLabel}
      </PrimaryButton>
    </div>
  )
}
