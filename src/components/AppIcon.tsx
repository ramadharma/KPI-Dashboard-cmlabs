import type { IconName } from '../types'

interface AppIconProps {
  name: IconName
  className?: string
}

export function AppIcon({ name, className }: AppIconProps) {
  const classes = ['app-icon', className].filter(Boolean).join(' ')

  switch (name) {
    case 'brand':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 15.5V8.5" />
          <path d="M8 15.5V5.5" />
          <path d="M12 15.5V11.5" />
          <path d="M16 15.5V3.5" />
          <path d="M3 16.5H17" />
        </svg>
      )
    case 'dashboard':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 9.5 10 4l6 5.5" />
          <path d="M5.5 8.5v7h9v-7" />
        </svg>
      )
    case 'members':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M7 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
          <path d="M13.5 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
          <path d="M3.5 15c0-2.2 2.1-4 4.5-4s4.5 1.8 4.5 4" />
          <path d="M11.5 15c.2-1.6 1.7-2.8 3.5-2.8 1 0 1.9.3 2.6.9" />
        </svg>
      )
    case 'communication':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="4" y="4.5" width="12" height="11" rx="2" />
          <path d="M7 8h6" />
          <path d="M7 11h4" />
        </svg>
      )
    case 'storyPoints':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 15.5V9.5" />
          <path d="M8 15.5V5.5" />
          <path d="M12 15.5V11.5" />
          <path d="M16 15.5V7.5" />
          <path d="M3 16.5H17" />
        </svg>
      )
    case 'workload':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="12" height="11" rx="2" />
          <path d="M7 5V3.5h6V5" />
          <path d="M10 8v5" />
          <path d="M7.5 10.5h5" />
        </svg>
      )
    case 'database':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <ellipse cx="10" cy="5" rx="5.5" ry="2.5" />
          <path d="M4.5 5v6c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V5" />
          <path d="M4.5 8c0 1.4 2.5 2.5 5.5 2.5S15.5 9.4 15.5 8" />
        </svg>
      )
    case 'calendar':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="3.5" y="4.5" width="13" height="11" rx="2" />
          <path d="M6.5 3.5v3" />
          <path d="M13.5 3.5v3" />
          <path d="M3.5 8h13" />
        </svg>
      )
    case 'trash':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M5.5 6h9" />
          <path d="M8 6V4.5h4V6" />
          <path d="M7 6l.5 8h5L13 6" />
        </svg>
      )
    case 'plus':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 4.5v11" />
          <path d="M4.5 10h11" />
        </svg>
      )
    case 'refresh':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M14.5 6.5V3.5h3" />
          <path d="M15.5 9a5.5 5.5 0 1 0 1 3.2" />
        </svg>
      )
    case 'printer':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M6 7V4.5h8V7" />
          <rect x="4" y="7" width="12" height="6" rx="2" />
          <path d="M6 11.5h8v4H6z" />
        </svg>
      )
    case 'trend':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M5 13.5 9 9.5l2.5 2.5 3.5-5" />
          <path d="M12.5 7h2.5v2.5" />
        </svg>
      )
    case 'award':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 10.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
          <path d="M7.5 10.5V15l2.5-1.5 2.5 1.5v-4.5" />
        </svg>
      )
    case 'document':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M6 3.5h5l3 3V16H6z" />
          <path d="M11 3.5v3h3" />
        </svg>
      )
    case 'lock':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="5" y="9" width="10" height="7" rx="2" />
          <path d="M7 9V7.5a3 3 0 1 1 6 0V9" />
        </svg>
      )
    case 'chevronUp':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="m6 12 4-4 4 4" />
        </svg>
      )
    case 'download':
      return (
        <svg className={classes} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 4.5v7" />
          <path d="m7.5 9 2.5 2.5L12.5 9" />
          <path d="M5 14.5h10" />
        </svg>
      )
    default:
      return null
  }
}
