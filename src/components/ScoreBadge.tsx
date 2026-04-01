import type { Tone } from '../types'

interface ScoreBadgeProps {
  value: string
  tone: Tone
}

export function ScoreBadge({ value, tone }: ScoreBadgeProps) {
  return <span className={`score-badge score-badge--${tone}`}>{value}</span>
}
