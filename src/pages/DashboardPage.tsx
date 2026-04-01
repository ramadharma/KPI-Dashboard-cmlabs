import { useState } from 'react'
import { DataTable } from '../components/DataTable'
import { DashboardReportModal } from '../components/DashboardReportModal'
import { MetricCell } from '../components/MetricCell'
import { MonthTabs } from '../components/MonthTabs'
import { NoticeBanner } from '../components/NoticeBanner'
import { PageHeader } from '../components/PageHeader'
import { Pill } from '../components/Pill'
import { StatCard } from '../components/StatCard'
import {
  dashboardActions,
  defaultMonthId,
  getDashboardData,
} from '../data/mockData'
import type { TableColumn } from '../types'

const columns: TableColumn[] = [
  { label: '#', width: '42px' },
  { label: 'Member', width: '230px' },
  { label: 'Position', width: '150px' },
  { label: 'Level', width: '76px' },
  { label: 'Team', width: '150px' },
  { label: 'Workload', align: 'right', width: '120px' },
  { label: 'Efforts', align: 'right', width: '110px' },
  { label: 'Communication', align: 'right', width: '130px' },
  { label: 'KPI Result', align: 'right', width: '120px' },
]

export function DashboardPage() {
  const [isReportOpen, setIsReportOpen] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState(defaultMonthId)
  const { rows: dashboardRows, stats: dashboardStats, monthLabel } =
    getDashboardData(selectedMonth)

  const rows = dashboardRows.map((row) => [
    <span className="rank-cell" key={`rank-${row.rank}`}>
      {row.rank}
    </span>,
    <span className="name-text" key={`member-${row.rank}`}>
      {row.member}
    </span>,
    <Pill key={`position-${row.rank}`} tone={row.positionTone}>
      {row.position}
    </Pill>,
    <Pill key={`level-${row.rank}`} tone={row.levelTone}>
      {row.level}
    </Pill>,
    <Pill key={`team-${row.rank}`} tone={row.teamTone}>
      {row.team}
    </Pill>,
    <MetricCell key={`workload-${row.rank}`} metric={row.workload} />,
    <MetricCell key={`efforts-${row.rank}`} metric={row.efforts} />,
    <MetricCell key={`communication-${row.rank}`} metric={row.communication} />,
    <MetricCell key={`result-${row.rank}`} metric={row.kpiResult} />,
  ])

  return (
    <div className="page-panel">
      <PageHeader
        title="KPI Dashboard"
        subtitle="DASHBOARD / KPI METRICS"
        actions={dashboardActions}
        onActionClick={(action) => {
          if (action.label === 'Print Report') {
            setIsReportOpen(true)
          }
        }}
      />

      <div className="page-body">
        <MonthTabs
          selectedMonth={selectedMonth}
          onSelect={setSelectedMonth}
        />

        <div className="stat-grid">
          {dashboardStats.map((card) => (
            <StatCard card={card} key={card.title} />
          ))}
        </div>

        <NoticeBanner />

        <DataTable columns={columns} rows={rows} />
      </div>

      <DashboardReportModal
        open={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        monthLabel={monthLabel}
        rows={dashboardRows}
      />
    </div>
  )
}
