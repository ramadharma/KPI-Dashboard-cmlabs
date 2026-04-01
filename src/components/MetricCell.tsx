import type { MetricDatum } from '../types'
import { ScoreBadge } from './ScoreBadge'

interface MetricCellProps {
  metric: MetricDatum
}

export function MetricCell({ metric }: MetricCellProps) {
  const emphasis = metric.emphasis ?? 'default'

  return (
    <div className="metric-cell">
      <span className={`metric-cell__value metric-cell__value--${emphasis}`}>
        {metric.value}
      </span>
      <ScoreBadge value={metric.badge} tone={metric.tone} />
    </div>
  )
}
