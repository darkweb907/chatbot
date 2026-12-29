const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NICKNAME_REGEX = /^[a-zA-Z0-9_ ]+$/
const REFERRAL_REGEX = /^[a-zA-Z0-9_-]+$/
const CODE_REGEX = /^\d{6}$/

export function maskEmail(email) {
  const trimmed = (email || '').trim()
  const atIndex = trimmed.indexOf('@')
  if (atIndex <= 0) return 'y***@gmail.com'
  const local = trimmed.slice(0, atIndex)
  const domain = trimmed.slice(atIndex)
  return `${local[0]}***${domain}`
}

export function validateEmail(value) {
  const trimmed = (value || '').trim()
  if (!trimmed) return 'Email is required.'
  if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.'
  return ''
}

export function validateNickname(value) {
  const trimmed = (value || '').trim()
  if (!trimmed) return 'Nickname is required.'
  if (trimmed.length < 2) return 'Nickname must be at least 2 characters.'
  if (trimmed.length > 24) return 'Nickname must be 24 characters or fewer.'
  if (!NICKNAME_REGEX.test(trimmed)) {
    return 'Use only letters, numbers, spaces, or underscores.'
  }
  return ''
}

export function getPasswordChecks(value = '') {
  return {
    length: value.length >= 8 && value.length <= 128,
    number: /\d/.test(value),
    uppercase: /[A-Z]/.test(value),
  }
}

export function isStrongPassword(value = '') {
  const checks = getPasswordChecks(value)
  return checks.length && checks.number && checks.uppercase
}

export function validateLoginPassword(value) {
  if (!value) return 'Password is required.'
  if (value.length < 8) return 'Password must be at least 8 characters.'
  return ''
}

export function validateNewPassword(value) {
  if (!value) return 'Password is required.'
  const checks = getPasswordChecks(value)
  if (!checks.length) return 'Password must be 8 to 128 characters.'
  if (!checks.number) return 'Password must include at least 1 number.'
  if (!checks.uppercase) {
    return 'Password must include at least 1 upper case letter.'
  }
  return ''
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return 'Please confirm your password.'
  if (password !== confirmPassword) return 'Passwords do not match.'
  return ''
}

export function validateReferral(value) {
  const trimmed = (value || '').trim()
  if (!trimmed) return ''
  if (trimmed.length < 3 || trimmed.length > 20) {
    return 'Referral code must be 3 to 20 characters.'
  }
  if (!REFERRAL_REGEX.test(trimmed)) {
    return 'Referral code can only use letters, numbers, - or _.'
  }
  return ''
}

export function validateVerificationCode(value) {
  const trimmed = (value || '').trim()
  if (!trimmed) return 'Verification code is required.'
  if (!CODE_REGEX.test(trimmed)) return 'Enter the 6-digit verification code.'
  return ''
}

export function validateTerms(accepted) {
  if (!accepted) {
    return 'Please agree to the Privacy Policy and waitlist terms.'
  }
  return ''
}

export function validateAppealIssue(issue) {
  if (!issue) return 'Please select the issue you are experiencing.'
  return ''
}

export function validateAppealDetails(value) {
  const trimmed = (value || '').trim()
  if (!trimmed) return 'Please describe the issue with your account.'
  if (trimmed.length < 10) {
    return 'Please provide at least 10 characters of detail.'
  }
  if (trimmed.length > 500) {
    return 'Description must be 500 characters or fewer.'
  }
  return ''
}

export function validateAppealLookup(value) {
  const trimmed = (value || '').trim()
  if (!trimmed) return 'Enter your appeal reference ID or email.'
  return ''
}

