export function FlagIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 3v18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      <path d="M5 4h14l-2.5 4L19 12H5V4z" fill="currentColor" />
    </svg>
  );
}

export function LockIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" stroke="currentColor" strokeWidth="2.5" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="12" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function UnlockIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" stroke="currentColor" strokeWidth="2.5" />
      <path d="M8 11V7a4 4 0 0 1 7.6-1.7" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="12" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function CopyIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" stroke="currentColor" strokeWidth="2.5" />
      <path d="M5 15H4V4h11v1" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function CheckIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12.5l5.2 5.2L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
    </svg>
  );
}

export function DownloadIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      <path d="M4 19h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
    </svg>
  );
}

export function UserIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2.5" />
      <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function LogoutIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10 4H5v16h5" stroke="currentColor" strokeWidth="2.5" />
      <path d="M15 8l4 4-4 4m4-4H9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
    </svg>
  );
}

export function TrashIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M9 4h6M7 7v13h10V7" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function HomeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 11l8-7 8 7v9H4v-9z" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function BookIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 5h7v14H4V5zm9 0h7v14h-7V5z" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function TicketIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4V7z" stroke="currentColor" strokeWidth="2.5" />
      <path d="M10 7v10" stroke="currentColor" strokeWidth="2" strokeDasharray="2 2" />
    </svg>
  );
}

export function VolumeOnIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 10h4l5-4v12l-5-4H4v-4z" stroke="currentColor" strokeWidth="2.2" />
      <path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export function VolumeOffIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 10h4l5-4v12l-5-4H4v-4z" stroke="currentColor" strokeWidth="2.2" />
      <path d="M17 9l4 6m0-6l-4 6" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export function AlertIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4L3 20h18L12 4z" stroke="currentColor" strokeWidth="2.5" />
      <path d="M12 10v4m0 3v1" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}
