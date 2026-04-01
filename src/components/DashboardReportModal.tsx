import { useEffect, useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import type { DashboardRow } from '../types'
import { AppIcon } from './AppIcon'
import { ScoreBadge } from './ScoreBadge'

interface DashboardReportModalProps {
  open: boolean
  onClose: () => void
  monthLabel: string
  rows: DashboardRow[]
}

export function DashboardReportModal({
  open,
  onClose,
  monthLabel,
  rows,
}: DashboardReportModalProps) {
  const reportRef = useRef<HTMLDivElement>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const reportRows = rows.slice(0, 7)

  useEffect(() => {
    if (!open) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  const generatedDate = new Intl.DateTimeFormat('en-US').format(new Date())
  const expandPercent = (value: string) =>
    `${Number(value.replace('%', '')).toFixed(2)}%`
  const monthFileLabel = monthLabel.toLowerCase().replace(/\s+/g, '-')

  const handleDownload = async () => {
    if (!reportRef.current || isDownloading) {
      return
    }

    try {
      setIsDownloading(true)
      const dataUrl = await toPng(reportRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#ffffff',
      })

      const link = document.createElement('a')
      link.href = dataUrl
      link.download = `team-kpi-performance-report-${monthFileLabel}.png`
      link.click()
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="report-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="print-kpi-report-title"
      >
        <div className="report-modal__header">
          <h2 className="report-modal__title" id="print-kpi-report-title">
            Print KPI Report
          </h2>

          <div className="report-modal__actions">
            <button
              className="action-button"
              type="button"
              onClick={handleDownload}
            >
              <AppIcon name="download" />
              <span>{isDownloading ? 'Preparing...' : 'Download Image'}</span>
            </button>

            <button className="action-button" type="button" onClick={onClose}>
              <span>Close</span>
            </button>
          </div>
        </div>

        <div className="report-modal__body">
          <div className="report-sheet" ref={reportRef}>
            <div className="report-sheet__hero">
              <h3 className="report-sheet__hero-title">
                Team KPI Performance Report
              </h3>
              <div className="report-sheet__hero-subtitle">
                Period: {monthLabel}
              </div>
              <div className="report-sheet__hero-meta">
                Generated on: {generatedDate}
              </div>
            </div>

            <div className="report-sheet__divider" />

            <section className="report-notice">
              <div className="report-notice__title">Data Source &amp; Usage Notice</div>
              <p className="report-notice__text">
                All data is automatically synchronized with the project
                management system at{' '}
                <a href="/" onClick={(event) => event.preventDefault()}>
                  project.cmlabs.dev
                </a>
                . This information is continuously updated and collaboratively
                reviewed by the team as part of our daily assessment process.
              </p>
            </section>

            <table className="report-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Team Member</th>
                  <th>Position</th>
                  <th>Level</th>
                  <th>Team</th>
                  <th className="align-right">Workload</th>
                  <th className="align-right">Efforts</th>
                  <th className="align-right">Communication</th>
                  <th className="align-right">KPI Result</th>
                </tr>
              </thead>
              <tbody>
                {reportRows.map((row) => (
                  <tr key={row.rank}>
                    <td>{row.rank}</td>
                    <td>{row.member}</td>
                    <td>{row.position}</td>
                    <td>{row.level}</td>
                    <td>{row.team}</td>
                    <td className="align-right">
                      <div className="report-table__metric">
                        <span>{expandPercent(row.workload.value)}</span>
                        <ScoreBadge value={row.workload.badge} tone={row.workload.tone} />
                      </div>
                    </td>
                    <td className="align-right">
                      <div className="report-table__metric">
                        <span>{expandPercent(row.efforts.value)}</span>
                        <ScoreBadge value={row.efforts.badge} tone={row.efforts.tone} />
                      </div>
                    </td>
                    <td className="align-right">
                      <div className="report-table__metric">
                        <span>{expandPercent(row.communication.value)}</span>
                        <ScoreBadge
                          value={row.communication.badge}
                          tone={row.communication.tone}
                        />
                      </div>
                    </td>
                    <td className="align-right">
                      <div className="report-table__metric report-table__metric--strong">
                        <span>{expandPercent(row.kpiResult.value)}</span>
                        <ScoreBadge value={row.kpiResult.badge} tone={row.kpiResult.tone} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
