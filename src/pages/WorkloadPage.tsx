import { useState } from 'react'
import { AppIcon } from '../components/AppIcon'
import { DataTable } from '../components/DataTable'
import { MetricCell } from '../components/MetricCell'
import { MonthTabs } from '../components/MonthTabs'
import { PageHeader } from '../components/PageHeader'
import {
  defaultMonthId,
  getWorkloadData,
  metricActions,
} from '../data/mockData'
import type { TableColumn } from '../types'

const columns: TableColumn[] = [
  { label: 'EID', width: '60px' },
  { label: 'Team Base', width: '320px' },
  { label: 'Task (All)', align: 'right', width: '100px' },
  { label: 'Todo', align: 'right', width: '90px' },
  { label: 'Progress', align: 'right', width: '100px' },
  { label: 'Review', align: 'right', width: '100px' },
  { label: 'Done', align: 'right', width: '100px' },
  { label: 'Done (%)', align: 'right', width: '140px' },
]

export function WorkloadPage() {
  const [selectedMonth, setSelectedMonth] = useState(defaultMonthId)
  const workloadRows = getWorkloadData(selectedMonth)

  const rows = workloadRows.map((row) => [
    <div className="id-cell" key={`id-${row.eid}`}>
      <AppIcon name="document" className="row-leading-icon" />
      <span>#{row.eid}</span>
    </div>,
    <span className="name-text" key={`member-${row.eid}`}>
      {row.teamBase}
    </span>,
    <span className="number-text" key={`tasks-${row.eid}`}>
      {row.tasks}
    </span>,
    <span className="number-text" key={`todo-${row.eid}`}>
      {row.todo}
    </span>,
    <span className="number-text" key={`progress-${row.eid}`}>
      {row.progress}
    </span>,
    <span className="number-text" key={`review-${row.eid}`}>
      {row.review}
    </span>,
    <span className="number-text" key={`done-${row.eid}`}>
      {row.done}
    </span>,
    <MetricCell key={`doneRate-${row.eid}`} metric={row.doneRate} />,
  ])

  return (
    <div className="page-panel">
      <PageHeader title="Team Workload" subtitle="METRICS / WORKLOAD" actions={metricActions} />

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
