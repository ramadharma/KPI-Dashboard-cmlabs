import type { ReactNode } from 'react'

export type Tone = 'neutral' | 'green' | 'blue' | 'amber' | 'gray'
export type MonthId =
  | '2025-06'
  | '2025-07'
  | '2025-08'
  | '2025-09'
  | '2025-10'
  | '2025-11'
  | '2025-12'

export type IconName =
  | 'brand'
  | 'dashboard'
  | 'members'
  | 'communication'
  | 'storyPoints'
  | 'workload'
  | 'database'
  | 'calendar'
  | 'trash'
  | 'plus'
  | 'refresh'
  | 'printer'
  | 'trend'
  | 'award'
  | 'document'
  | 'lock'
  | 'chevronUp'
  | 'download'

export interface HeaderAction {
  label: string
  icon?: IconName
  variant?: 'default' | 'muted'
}

export interface MonthOption {
  id: MonthId
  label: string
  meta: string
}

export interface StatCardData {
  title: string
  value: string
  subtitle: string
  icon: IconName
}

export interface MetricDatum {
  value: string
  badge: string
  tone: Tone
  emphasis?: 'default' | 'link' | 'muted'
}

export interface DashboardRow {
  rank: number
  member: string
  position: string
  positionTone?: Tone
  level: string
  levelTone?: Tone
  team: string
  teamTone?: Tone
  workload: MetricDatum
  efforts: MetricDatum
  communication: MetricDatum
  kpiResult: MetricDatum
}

export interface MemberRecord {
  name: string
  position: string
  positionTone?: Tone
  type: string
  typeTone?: Tone
  team: string
  teamTone?: Tone
  joinDate: string
  endDate: string
}

export interface CommunicationRecord {
  eid: number
  member: string
  position: string
  positionTone?: Tone
  clarity: MetricDatum
  responsiveness: MetricDatum
  collaboration: MetricDatum
  overall: MetricDatum
}

export interface StoryPointRecord {
  eid: number
  member: string
  position: string
  positionTone?: Tone
  target: string
  total: string
  sum: MetricDatum
}

export interface WorkloadRecord {
  eid: number
  teamBase: string
  tasks: string
  todo: string
  progress: string
  review: string
  done: string
  doneRate: MetricDatum
}

export interface TableColumn {
  label: ReactNode
  width?: string
  align?: 'left' | 'center' | 'right'
}
