import type { StatCardData } from '../types'
import { AppIcon } from './AppIcon'

interface StatCardProps {
  card: StatCardData
}

export function StatCard({ card }: StatCardProps) {
  return (
    <section className="stat-card">
      <div>
        <div className="stat-card__title">{card.title}</div>
        <div className="stat-card__value">{card.value}</div>
        <div className="stat-card__subtitle">{card.subtitle}</div>
      </div>
      <AppIcon name={card.icon} className="stat-card__icon" />
    </section>
  )
}
