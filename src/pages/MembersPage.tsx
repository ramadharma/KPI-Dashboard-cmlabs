import { AppIcon } from '../components/AppIcon'
import { DataTable } from '../components/DataTable'
import { PageHeader } from '../components/PageHeader'
import { Pill } from '../components/Pill'
import { membersActions, membersRows } from '../data/mockData'
import type { TableColumn } from '../types'

const columns: TableColumn[] = [
  { label: 'Name', width: '320px' },
  { label: 'Position', width: '190px' },
  { label: 'Type', width: '110px' },
  { label: 'Team', width: '170px' },
  { label: 'Join Date', width: '130px' },
  { label: 'End Date', width: '120px' },
]

export function MembersPage() {
  const rows = membersRows.map((row) => [
    <div className="person-cell" key={`name-${row.name}`}>
      <AppIcon name="document" className="row-leading-icon" />
      <span className="name-text">{row.name}</span>
    </div>,
    <Pill key={`position-${row.name}`} tone={row.positionTone}>
      {row.position}
    </Pill>,
    <Pill key={`type-${row.name}`} tone={row.typeTone}>
      {row.type}
    </Pill>,
    <Pill key={`team-${row.name}`} tone={row.teamTone}>
      {row.team}
    </Pill>,
    <span className="date-text" key={`join-${row.name}`}>
      {row.joinDate}
    </span>,
    <span className="date-text" key={`end-${row.name}`}>
      {row.endDate}
    </span>,
  ])

  return (
    <div className="page-panel">
      <PageHeader title="Members" subtitle="DATA MANAGEMENT / MEMBERS" actions={membersActions} />

      <div className="page-body">
        <DataTable columns={columns} rows={rows} />
      </div>
    </div>
  )
}
