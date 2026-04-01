import type { HeaderAction } from '../types'
import { AppIcon } from './AppIcon'

interface PageHeaderProps {
  title: string
  subtitle: string
  actions: HeaderAction[]
  onActionClick?: (action: HeaderAction) => void
}

export function PageHeader({
  title,
  subtitle,
  actions,
  onActionClick,
}: PageHeaderProps) {
  return (
    <header className="page-header">
      <div className="page-header__title-group">
        <h1 className="page-header__title">{title}</h1>
        <p className="page-header__subtitle">{subtitle}</p>
      </div>

      <div className="page-header__actions">
        <div className="status-badge">
          <AppIcon name="database" className="status-badge__icon" />
          <span>Database Connected</span>
        </div>

        {actions.map((action) => (
          <button
            className={`action-button${
              action.variant === 'muted' ? ' action-button--muted' : ''
            }`}
            key={action.label}
            type="button"
            onClick={() => onActionClick?.(action)}
          >
            {action.icon ? <AppIcon name={action.icon} /> : null}
            <span>{action.label}</span>
          </button>
        ))}
      </div>
    </header>
  )
}
