import { useState } from 'react'
import { AppIcon } from '../components/AppIcon'
import { DataTable } from '../components/DataTable'
import { MetricCell } from '../components/MetricCell'
import { MonthTabs } from '../components/MonthTabs'
import { PageHeader } from '../components/PageHeader'
import { Pill } from '../components/Pill'
import {
  defaultMonthId,
  getCommunicationData,
  metricActions,
} from '../data/mockData'
import type { TableColumn } from '../types'

const columns: TableColumn[] = [
  { label: 'EID', width: '60px' },
  { label: 'Member', width: '290px' },
  { label: 'Position', width: '170px' },
  { label: 'Clarity', align: 'right', width: '120px' },
  { label: 'Responsiveness', align: 'right', width: '140px' },
  { label: 'Collaboration', align: 'right', width: '130px' },
  { label: 'Overall Score', align: 'right', width: '130px' },
]

export function CommunicationPage() {
  const [selectedMonth, setSelectedMonth] = useState(defaultMonthId)
  const communicationRows = getCommunicationData(selectedMonth)

  const rows = communicationRows.map((row) => [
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
    <MetricCell key={`clarity-${row.eid}`} metric={row.clarity} />,
    <MetricCell key={`responsiveness-${row.eid}`} metric={row.responsiveness} />,
    <MetricCell key={`collaboration-${row.eid}`} metric={row.collaboration} />,
    <MetricCell key={`overall-${row.eid}`} metric={row.overall} />,
  ])

  return (
    <div className="page-panel">
      <PageHeader
        title="Communication Matrix"
        subtitle="METRICS / COMMUNICATION"
        actions={metricActions}
      />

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
