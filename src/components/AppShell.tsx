import { NavLink, Outlet } from 'react-router-dom'
import { AppIcon } from './AppIcon'

const navigationSections = [
  {
    heading: 'Navigation',
    items: [
      { label: 'Dashboard', path: '/', icon: 'dashboard' as const, end: true },
      { label: 'Members', path: '/members', icon: 'members' as const },
    ],
  },
  {
    heading: 'Metrics',
    items: [
      {
        label: 'Communication',
        path: '/communication',
        icon: 'communication' as const,
      },
      {
        label: 'Story Points',
        path: '/story-points',
        icon: 'storyPoints' as const,
      },
      { label: 'Workload', path: '/workload', icon: 'workload' as const },
    ],
  },
]

export function AppShell() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand__icon">
            <AppIcon name="brand" />
          </div>
          <div>
            <div className="brand__title">KPI Dashboard</div>
            <div className="brand__subtitle">Team Analytics</div>
          </div>
        </div>

        {navigationSections.map((section) => (
          <div className="sidebar__section" key={section.heading}>
            <div className="sidebar__heading">{section.heading}</div>
            <nav className="sidebar__nav">
              {section.items.map((item) => (
                <NavLink
                  end={item.path === '/'}
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
                  }
                >
                  <AppIcon name={item.icon} className="sidebar__link-icon" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        ))}

        <div className="sidebar__footer">
          <div className="sidebar__footer-user">
            <AppIcon name="lock" className="sidebar__footer-icon" />
            <div>
              <div className="sidebar__footer-title">Guest User</div>
              <div className="sidebar__footer-subtitle">Read Only</div>
            </div>
          </div>
          <AppIcon name="chevronUp" className="sidebar__footer-chevron" />
        </div>
      </aside>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
