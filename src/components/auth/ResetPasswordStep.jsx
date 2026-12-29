import { useState } from 'react'
import {
  validateConfirmPassword,
  validateNewPassword,
} from '../../utils/validation'
import { PasswordField, PasswordRules, PrimaryButton } from './FormControls'

export function ResetPasswordStep({ onComplete }) {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  function handleNewChange(e) {
    const val = e.target.value
    setNewPassword(val)
    if (touched.newPassword) {
      setErrors((prev) => ({
        ...prev,
        newPassword: validateNewPassword(val),
        confirmPassword: touched.confirmPassword
          ? validateConfirmPassword(val, confirmPassword)
          : prev.confirmPassword,
      }))
    }
  }

  function handleConfirmChange(e) {
    const val = e.target.value
    setConfirmPassword(val)
    if (touched.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateConfirmPassword(newPassword, val),
      }))
    }
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({
      ...prev,
      [field]:
        field === 'newPassword'
          ? validateNewPassword(newPassword)
          : validateConfirmPassword(newPassword, confirmPassword),
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = {
      newPassword: validateNewPassword(newPassword),
      confirmPassword: validateConfirmPassword(newPassword, confirmPassword),
    }
    setTouched({ newPassword: true, confirmPassword: true })
    setErrors(nextErrors)
    if (nextErrors.newPassword || nextErrors.confirmPassword) return
    onComplete(newPassword)
  }

  return (
    <div className="flex w-full flex-col gap-[24px]" data-node-id="96:99">
      <h2
        id="auth-modal-title"
        className="text-[20px] font-bold leading-[1.45] tracking-[-0.01em] text-white"
        data-node-id="96:101"
      >
        Reset Password
      </h2>

      <form className="flex w-full flex-col gap-[20px]" onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-[10px]">
          <PasswordField
            id="reset-new-password"
            label="New Password"
            placeholder="Enter new password"
            autoComplete="new-password"
            value={newPassword}
            onChange={handleNewChange}
            onBlur={() => handleBlur('newPassword')}
            error={errors.newPassword}
          />
          <PasswordRules value={newPassword} />
        </div>

        <PasswordField
          id="reset-confirm-password"
          label="Confirm Password"
          placeholder="Re-enter new password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={handleConfirmChange}
          onBlur={() => handleBlur('confirmPassword')}
          error={errors.confirmPassword}
        />

        <PrimaryButton>Continue</PrimaryButton>
      </form>
    </div>
  )
}
