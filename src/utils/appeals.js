const STORAGE_KEY = 'moneibolt_appeals'

export const APPEAL_ISSUES = [
  {
    id: 'locked',
    label: 'Locked or suspended account',
    description: 'I cannot access my account due to a lock or suspension.',
  },
  {
    id: 'email-access',
    label: 'Lost access to email or code',
    description: 'I no longer receive sign-in codes on my registered email.',
  },
  {
    id: 'forgot-password',
    label: 'Forgot my password',
    description: 'Reset your password right away with email verification.',
  },
  {
    id: 'other',
    label: 'Other sign-in issue',
    description: 'Something else is preventing me from logging in.',
  },
]

export function generateDemoCode() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

export function generateAppealId() {
  const year = new Date().getFullYear()
  const suffix = String(Math.floor(1000 + Math.random() * 9000))
  return `MB-${year}-${suffix}`
}

export function loadAppeals() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveAppeal({ email, issue, details, nickname }) {
  const issueMeta = APPEAL_ISSUES.find((item) => item.id === issue)
  const record = {
    id: generateAppealId(),
    email: email.trim().toLowerCase(),
    issue,
    issueLabel: issueMeta ? issueMeta.label : 'Sign-in issue',
    details: details.trim(),
    nickname: (nickname || '').trim(),
    status: 'Under review',
    createdAt: new Date().toISOString(),
  }

  try {
    const existing = loadAppeals()
    const next = [record, ...existing].slice(0, 20)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage unavailable (private browsing / quota); return in-memory record
  }

  return record
}

export function findAppeal(query) {
  const normalized = (query || '').trim().toLowerCase()
  if (!normalized) return null
  const appeals = loadAppeals()
  return (
    appeals.find((a) => a.id.toLowerCase() === normalized) ||
    appeals.find((a) => a.email.toLowerCase() === normalized) ||
    null
  )
}

export function removeAppeal(id) {
  try {
    const next = loadAppeals().filter((a) => a.id !== id)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage errors
  }
}
