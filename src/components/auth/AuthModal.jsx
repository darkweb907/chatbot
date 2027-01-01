import { useState } from 'react'
import closeIcon from '../../assets/figma/close-icon.svg'
import { generateDemoCode, saveAppeal } from '../../utils/appeals'
import { maskEmail } from '../../utils/validation'
import { BackArrowIcon } from '../Icons'
import { AccountAppealDetailsStep } from './AccountAppealDetailsStep'
import { AccountAppealStep } from './AccountAppealStep'
import { AppealStatusStep } from './AppealStatusStep'
import { AuthSuccessStep } from './AuthSuccessStep'
import { DidntReceiveStep } from './DidntReceiveStep'
import { EnterPasswordStep } from './EnterPasswordStep'
import { LoginStep } from './LoginStep'
import { RegisterStep } from './RegisterStep'
import { ResetPasswordStep } from './ResetPasswordStep'
import { VerifyEmailStep } from './VerifyEmailStep'

/**
 * Auth step router & responsive modal/bottom-sheet shell.
 * Steps:
 * - 'login' (24:504)
 * - 'enter-password' (49:775)
 * - 'forgot-verify' (96:45)
 * - 'reset-password' (96:91)
 * - 'appeal' (85:150)
 * - 'appeal-details' (issue + description form)
 * - 'appeal-verify' (85:200)
 * - 'appeal-status' (local lookup + timeline)
 * - 'register' (62:40)
 * - 'register-verify' (63:195)
 * - 'didnt-receive' (74:86)
 * - 'success'
 */
export function AuthModal({ onClose, onAuthSuccess, onToast }) {
  const [history, setHistory] = useState(['login'])
  const [email, setEmail] = useState('')
  const [nickname, setNickname] = useState('')
  const [password, setPassword] = useState('')
  const [referral, setReferral] = useState('')

  // Frontend-only "Can't log in?" appeal state
  const [appealIssue, setAppealIssue] = useState('')
  const [appealDetails, setAppealDetails] = useState('')
  const [appealNickname, setAppealNickname] = useState('')
  const [latestAppeal, setLatestAppeal] = useState(null)

  // Frontend-only demo verification code
  const [demoCode, setDemoCode] = useState('')
  const [successInfo, setSuccessInfo] = useState(null)

  const step = history[history.length - 1]
  const canGoBack = history.length > 1 && step !== 'success'

  function pushStep(nextStep) {
    setHistory((prev) => [...prev, nextStep])
  }

  function goBack() {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev))
  }

  function resetTo(nextStep) {
    setHistory([nextStep])
  }

  function issueNewDemoCode() {
    const code = generateDemoCode()
    setDemoCode(code)
    onToast(`Demo code sent to ${maskEmail(email)}: ${code}`)
  }

  function handleClose() {
    setHistory(['login'])
    setSuccessInfo(null)
    onClose()
  }

  function handleLoginComplete() {
    const cleanEmail = email.trim()
    const displayName = nickname.trim() || cleanEmail.split('@')[0]
    onAuthSuccess({ email: cleanEmail, nickname: displayName })
    onToast(`Welcome back, ${displayName}!`)
    handleClose()
  }

  function handleRegisterVerified() {
    const cleanEmail = email.trim()
    const cleanNickname = nickname.trim()
    onAuthSuccess({ email: cleanEmail, nickname: cleanNickname })
    onToast(`Welcome to Moniebolt, ${cleanNickname}!`)
    handleClose()
  }

  function handleResetComplete() {
    setSuccessInfo({
      title: 'Password updated',
      message:
        'Your password has been reset successfully. You can now log in with your new password.',
      buttonLabel: 'Back to Log in',
      onAction: () => {
        setSuccessInfo(null)
        resetTo('login')
      },
    })
    pushStep('success')
  }

  function handleAppealVerified() {
    const saved = saveAppeal({
      email,
      issue: appealIssue,
      details: appealDetails,
      nickname: appealNickname,
    })
    setLatestAppeal(saved)
    setAppealIssue('')
    setAppealDetails('')
    setAppealNickname('')
    onToast(`Appeal ${saved.id} submitted`)
    resetTo('appeal-status')
  }

  return (
    <div
      className="animate-backdrop fixed inset-x-0 top-[var(--app-offset-top,0px)] z-40 flex h-[var(--app-height,100dvh)] items-end justify-center overflow-hidden bg-black/35 backdrop-blur-md sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div className="animate-sheet sm:animate-modal relative max-h-[calc(var(--app-height,100dvh)-16px)] w-full overflow-y-auto overscroll-contain rounded-t-[24px] border-t border-white/[0.14] bg-black px-4 pt-[54px] pb-[max(24px,env(safe-area-inset-bottom))] shadow-[0_-18px_50px_rgba(0,0,0,0.75)] sm:max-h-[calc(var(--app-height,100dvh)-32px)] sm:max-w-[440px] sm:rounded-[20px] sm:border sm:border-white/[0.14] sm:px-6 sm:pt-14 sm:pb-6 sm:shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        {/* Back button */}
        {canGoBack && (
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="absolute top-4 left-3.5 inline-flex size-[30px] cursor-pointer items-center justify-center rounded-[22px] bg-surface text-white transition-colors duration-150 hover:bg-[#2c2c2e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:left-5"
          >
            <BackArrowIcon className="size-[18px]" />
          </button>
        )}

        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close dialog"
          className="absolute top-4 right-3.5 inline-flex size-[30px] cursor-pointer items-center justify-center rounded-[22px] bg-surface transition-all duration-150 hover:bg-[#2c2c2e] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:right-5"
        >
          <img
            className="block shrink-0"
            src={closeIcon}
            alt=""
            width="18"
            height="18"
          />
        </button>

        <div key={step} className="animate-step-in">
        {step === 'login' && (
          <LoginStep
            email={email}
            setEmail={setEmail}
            onNext={() => pushStep('enter-password')}
            onGoRegister={() => resetTo('register')}
            onGoAppeal={() => pushStep('appeal')}
          />
        )}

        {step === 'enter-password' && (
          <EnterPasswordStep
            email={email}
            onContinue={handleLoginComplete}
            onForgotPassword={() => {
              issueNewDemoCode()
              pushStep('forgot-verify')
            }}
          />
        )}

        {step === 'forgot-verify' && (
          <VerifyEmailStep
            key="forgot-verify"
            email={email}
            title="Email Verification"
            description={`Enter the 6-digit verification code sent to ${maskEmail(email)}.`}
            submitLabel="Submit"
            expectedCode={demoCode}
            showHelpLink
            onResend={issueNewDemoCode}
            onDidntReceive={() => pushStep('didnt-receive')}
            onSubmit={() => pushStep('reset-password')}
          />
        )}

        {step === 'reset-password' && (
          <ResetPasswordStep onComplete={handleResetComplete} />
        )}

        {step === 'appeal' && (
          <AccountAppealStep
            email={email}
            setEmail={setEmail}
            onNext={() => pushStep('appeal-details')}
            onCheckStatus={() => {
              setLatestAppeal(null)
              pushStep('appeal-status')
            }}
            onGoForgotPassword={() => {
              issueNewDemoCode()
              pushStep('forgot-verify')
            }}
          />
        )}

        {step === 'appeal-details' && (
          <AccountAppealDetailsStep
            email={email}
            issue={appealIssue}
            setIssue={setAppealIssue}
            details={appealDetails}
            setDetails={setAppealDetails}
            nickname={appealNickname}
            setNickname={setAppealNickname}
            onShortcutForgotPassword={() => {
              issueNewDemoCode()
              pushStep('forgot-verify')
            }}
            onContinue={() => {
              issueNewDemoCode()
              pushStep('appeal-verify')
            }}
          />
        )}

        {step === 'appeal-verify' && (
          <VerifyEmailStep
            key="appeal-verify"
            email={email}
            title="Enter Verification Code"
            description={
              <>
                Code has been sent to{' '}
                <span className="text-white">{maskEmail(email)}</span>
              </>
            }
            submitLabel="Submit"
            expectedCode={demoCode}
            showHelpLink
            onResend={issueNewDemoCode}
            onDidntReceive={() => pushStep('didnt-receive')}
            onSubmit={handleAppealVerified}
          />
        )}

        {step === 'appeal-status' && (
          <AppealStatusStep
            key={latestAppeal?.id || 'lookup'}
            initialAppeal={latestAppeal}
            onStartNewAppeal={() => {
              setLatestAppeal(null)
              resetTo('appeal')
            }}
            onBackToLogin={() => {
              setLatestAppeal(null)
              resetTo('login')
            }}
            onToast={onToast}
          />
        )}

        {step === 'register' && (
          <RegisterStep
            email={email}
            setEmail={setEmail}
            nickname={nickname}
            setNickname={setNickname}
            password={password}
            setPassword={setPassword}
            referral={referral}
            setReferral={setReferral}
            onRegister={() => {
              issueNewDemoCode()
              pushStep('register-verify')
            }}
            onGoLogin={() => resetTo('login')}
            onOpenPrivacy={() => onToast('Privacy Policy opened')}
          />
        )}

        {step === 'register-verify' && (
          <VerifyEmailStep
            key="register-verify"
            email={email}
            title="Verify your email"
            submitLabel="Continue"
            expectedCode={demoCode}
            showHelpLink
            onResend={issueNewDemoCode}
            onDidntReceive={() => pushStep('didnt-receive')}
            onSubmit={handleRegisterVerified}
          />
        )}

        {step === 'didnt-receive' && (
          <DidntReceiveStep email={email} onOk={goBack} />
        )}

        {step === 'success' && successInfo && (
          <AuthSuccessStep {...successInfo} />
        )}
        </div>
      </div>
    </div>
  )
}
