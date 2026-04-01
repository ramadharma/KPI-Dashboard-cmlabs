import { useState } from 'react'
import { AppIcon } from '../components/AppIcon'
import { DataTable } from '../components/DataTable'
import { MetricCell } from '../components/MetricCell'
import { MonthTabs } from '../components/MonthTabs'
import { PageHeader } from '../components/PageHeader'
import { Pill } from '../components/Pill'
import {
  defaultMonthId,
  getStoryPointData,
  metricActions,
} from '../data/mockData'
import type { TableColumn } from '../types'

const columns: TableColumn[] = [
  { label: 'EID', width: '60px' },
  { label: 'Member', width: '320px' },
  { label: 'Position', width: '190px' },
  { label: 'Target', align: 'right', width: '120px' },
  { label: 'Total', align: 'right', width: '110px' },
  { label: 'Sum', align: 'right', width: '140px' },
]

export function StoryPointsPage() {
  const [selectedMonth, setSelectedMonth] = useState(defaultMonthId)
  const storyPointRows = getStoryPointData(selectedMonth)

  const rows = storyPointRows.map((row) => [
    <div className="id-cell" key={`id-${row.eid}`}>
      <AppIcon name="document" className="row-leading-icon" />
      <span>#{row.eid}</span>
    </div>,
    <span className="name-text" key={`member-${row.eid}`}>
      {row.member}
    </span>,
    <Pill key={`position-${row.eid}`} tone={row.positionTone}>
      {row.position}
    </Pill>,
    <span className="number-text" key={`target-${row.eid}`}>
      {row.target}
    </span>,
    <span className="number-text" key={`total-${row.eid}`}>
      {row.total}
    </span>,
    <MetricCell key={`sum-${row.eid}`} metric={row.sum} />,
  ])

  return (
    <div className="page-panel">
      <PageHeader title="Story Points" subtitle="METRICS / STORY POINTS" actions={metricActions} />

      <div className="page-body">
        <MonthTabs
          selectedMonth={selectedMonth}
          onSelect={setSelectedMonth}
        />
        <DataTable columns={columns} rows={rows} />
      </div>
    </div>
  )
}
