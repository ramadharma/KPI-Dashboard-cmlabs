import type { ReactNode } from 'react'
import type { TableColumn } from '../types'

interface DataTableProps {
  columns: TableColumn[]
  rows: ReactNode[][]
}

export function DataTable({ columns, rows }: DataTableProps) {
  return (
    <div className="table-card">
      <table className="data-table">
        <colgroup>
          {columns.map((column, index) => (
            <col key={`${index}-${column.width ?? 'auto'}`} style={{ width: column.width }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                className={column.align ? `align-${column.align}` : undefined}
                key={`${index}-${String(column.label)}`}
                scope="col"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`row-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td
                  className={columns[cellIndex]?.align ? `align-${columns[cellIndex].align}` : undefined}
                  key={`cell-${rowIndex}-${cellIndex}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
