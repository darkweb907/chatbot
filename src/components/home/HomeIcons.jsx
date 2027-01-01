export function VerifiedBadgeIcon({ className = 'size-[14px]' }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81C14.67 2.63 13.43 1.75 12 1.75S9.33 2.63 8.66 3.94c-1.39-.46-2.9-.2-3.91.81s-1.27 2.52-.81 3.91C2.63 9.33 1.75 10.57 1.75 12s.88 2.67 2.19 3.34c-.46 1.39-.2 2.9.81 3.91s2.52 1.27 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.67-.88 3.34-2.19c1.39.46 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z"
        fill="#0086FF"
      />
      <path
        d="M10.54 16.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"
        fill="#ffffff"
      />
    </svg>
  )
}

export function InfoCircleIcon({ className = 'size-[12px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  )
}

export function CommandMenuIcon({ isOpen = false, className = 'w-[18px] h-[14px]' }) {
  return (
    <span
      className={`relative inline-block ${className}`}
      aria-hidden="true"
    >
      <span
        className={`absolute left-0 h-[2px] w-full rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? 'top-1/2 -translate-y-1/2 rotate-45'
            : 'top-[1px] translate-y-0 rotate-0'
        }`}
      />
      <span
        className={`absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 rounded-full bg-current transition-all duration-200 ease-out ${
          isOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
        }`}
      />
      <span
        className={`absolute left-0 h-[2px] w-full rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? 'top-1/2 -translate-y-1/2 -rotate-45'
            : 'bottom-[1px] translate-y-0 rotate-0'
        }`}
      />
    </span>
  )
}

export function SmileIcon({ className = 'size-[20px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2" />
      <circle cx="9" cy="10" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="15" cy="10" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function MicIcon({ className = 'size-[20px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3" />
    </svg>
  )
}

export function SendIcon({ className = 'size-[19px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  )
}

export function DoubleCheckIcon({ className = 'size-[14px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1.5 12.5l4.2 4.2L15 7.5" />
      <path d="M8.5 14l2.7 2.7L21 7" />
    </svg>
  )
}

export function RocketIcon({ className = 'size-[20px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  )
}

export function GamepadIcon({ className = 'size-[20px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="6" y1="12" x2="10" y2="12" />
      <line x1="8" y1="10" x2="8" y2="14" />
      <circle cx="15" cy="13" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="18" cy="11" r="0.8" fill="currentColor" stroke="none" />
      <rect x="2" y="6" width="20" height="12" rx="4" />
    </svg>
  )
}

export function WalletIcon({ className = 'size-[18px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5" />
      <path d="M16 13h2" />
    </svg>
  )
}

export function TasksIcon({ className = 'size-[18px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
      <path d="M8 10l1.8 1.8L13 8.5" />
      <path d="M15.5 10h1.5" />
      <path d="M8 15.5h9" />
    </svg>
  )
}

export function HomeIcon({ className = 'size-[18px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  )
}

export function BookmarkIcon({ className = 'size-[16px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  )
}

export function TicketIcon({ className = 'size-[18px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M13 5v2" />
      <path d="M13 17v2" />
      <path d="M13 11v2" />
    </svg>
  )
}

export function UsdtBadgeIcon({ className = 'size-[14px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="11" fill="#26A17B" />
      <path
        d="M7 7.5h10v2.2h-3.8v1.6c2.6.14 4.5.64 4.5 1.24 0 .6-1.9 1.1-4.5 1.24V17.5h-2.4v-3.72c-2.6-.14-4.5-.64-4.5-1.24 0-.6 1.9-1.1 4.5-1.24V9.7H7V7.5Z"
        fill="#fff"
      />
    </svg>
  )
}

export function DollarDropIcon({ className = 'size-[42px]', style }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dd-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#35d124" />
          <stop offset="100%" stopColor="#167c0b" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#dd-grad)" />
      <circle cx="32" cy="32" r="24" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <path
        d="M32 16v32M25 26.5c0-3 3.1-5 7-5s7 2 7 5c0 3.2-3.1 4.5-7 5.2-3.9.7-7 2-7 5.3 0 3 3.1 5 7 5s7-2 7-5"
        stroke="#fff"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function UsersIcon({ className = 'size-[18px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="3.5" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a3.5 3.5 0 0 1 0 6.75" />
    </svg>
  )
}

export function CopyIcon({ className = 'size-[16px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="13" height="13" rx="2.5" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

export function HistoryIcon({ className = 'size-[20px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function SparkleIcon({ className = 'size-[18px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9L12 3z" />
      <path d="M19 3v3" />
      <path d="M20.5 4.5h-3" />
    </svg>
  )
}

export function CoinsIcon({ className = 'size-[18px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="10" r="6" />
      <path d="M15 9.2a6 6 0 1 1-4.8 9.6" />
      <path d="M9 7.5v5" />
    </svg>
  )
}

export function LogoutIcon({ className = 'size-[18px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}

export function FlagIcon({ className = 'size-[18px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5 3a1 1 0 0 1 1 1v1h12.2a.8.8 0 0 1 .64 1.28L16.3 9.7l2.54 3.42a.8.8 0 0 1-.64 1.28H6v6a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1Z" />
    </svg>
  )
}

export function MoneyTokenIcon({ className = 'h-auto w-[20px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 38"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 15.5h5.2C11.4 8.2 17 3 23.6 3c1.6 0 2.9 1.3 2.9 2.9v3.6c0 1.4-1 2.5-2.4 2.7-3.4.5-6 3.3-6 6.8s2.6 6.3 6 6.8c.5.1 1 .3 1.3.7l5.8 5.2c1.1 1 .9 2.7-.4 3.4-1.9 1-4.1 1.5-6.4 1.5-7 0-12.8-5.1-14-12.1H5c-1.7 0-3-1.3-3-3v-3c0-1.7 1.3-3 3-3Z"
        fill="currentColor"
      />
      <path
        d="M59 22.5h-5.2C52.6 29.8 47 35 40.4 35c-1.6 0-2.9-1.3-2.9-2.9v-3.6c0-1.4 1-2.5 2.4-2.7 3.4-.5 6-3.3 6-6.8s-2.6-6.3-6-6.8c-.5-.1-1-.3-1.3-.7l-5.8-5.2c-1.1-1-.9-2.7.4-3.4 1.9-1 4.1-1.5 6.4-1.5 7 0 12.8 5.1 14 12.1H59c1.7 0 3 1.3 3 3v3c0 1.7-1.3 3-3 3Z"
        fill="currentColor"
      />
      <path
        d="M19.5 16.2 31.2 11.4 29.6 17.8 44.5 21.8 32.8 26.6 34.4 20.2 19.5 16.2Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function BitgetBadgeIcon({ className = 'size-[22px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="12" fill="#00F0FF" />
      <path
        d="M12.6 6.2H9.3l3.6 3.7-3.6 3.7h3.3l3.6-3.7-3.6-3.7Zm-1.2 11.6h3.3l-3.6-3.7 3.6-3.7h-3.3l-3.6 3.7 3.6 3.7Z"
        fill="#0B0E11"
      />
    </svg>
  )
}

export function BinanceBadgeIcon({ className = 'size-[22px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="12" fill="#F0B90B" />
      <path
        d="M12 5.4 8.7 8.7l1.3 1.3L12 8l2 2 1.3-1.3L12 5.4Zm-4.6 4.6L6 11.4 7.4 12.8 8.8 11.4 7.4 10Zm9.2 0L15.2 11.4 16.6 12.8 18 11.4 16.6 10ZM12 10.6 10.6 12 12 13.4 13.4 12 12 10.6Zm-2 3.4L8.7 15.3 12 18.6l3.3-3.3-1.3-1.3-2 2-2-2Z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

export function KuCoinBadgeIcon({ className = 'size-[22px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="12" fill="#23AF91" />
      <path
        d="M7.5 6.8h2v4.3l4.1-4.1c.5-.5 1.3-.5 1.8 0l1.4 1.4-1.4 1.4-1-1-3.1 3.2 3.1 3.2 1-1 1.4 1.4-1.4 1.4c-.5.5-1.3.5-1.8 0L9.5 12.9v4.3h-2V6.8Z"
        fill="#FFFFFF"
      />
      <circle cx="14.9" cy="12" r="1.25" fill="#FFFFFF" />
    </svg>
  )
}

export function BybitBadgeIcon({ className = 'size-[22px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="12" fill="#171A1E" />
      <text
        x="12"
        y="14.4"
        textAnchor="middle"
        fontSize="5.8"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.2"
        fill="#FFFFFF"
      >
        BYB
        <tspan fill="#F7A600">I</tspan>
        T
      </text>
    </svg>
  )
}

