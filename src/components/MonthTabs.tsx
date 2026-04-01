import type { MonthId } from '../types'
import { monthOptions } from '../data/mockData'
import { AppIcon } from './AppIcon'

interface MonthTabsProps {
  selectedMonth: MonthId
  onSelect: (monthId: MonthId) => void
}

export function MonthTabs({ selectedMonth, onSelect }: MonthTabsProps) {
  return (
    <div className="month-tabs">
      {monthOptions.map((month) => (
        <button
          key={month.id}
          type="button"
          className={`month-tab${month.id === selectedMonth ? ' month-tab--active' : ''}`}
          onClick={() => onSelect(month.id)}
        >
          <span className="month-tab__left">
            <AppIcon name="calendar" />
            <span>{month.label}</span>
          </span>
          <span className="month-tab__right">
            <span className="month-tab__meta">{month.meta}</span>
            <AppIcon name="trash" className="month-tab__trash" />
          </span>
        </button>
      ))}
    </div>
  )
}
