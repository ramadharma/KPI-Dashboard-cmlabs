import type { PropsWithChildren } from 'react'
import type { Tone } from '../types'

interface PillProps extends PropsWithChildren {
  tone?: Tone
}

export function Pill({ children, tone = 'neutral' }: PillProps) {
  return <span className={`pill pill--${tone}`}>{children}</span>
}
