import { formatUsd } from '../../utils/transactionUtils'
import './TrendChart.css'

function maxOfRows(rows) {
  let m = 0
  for (const r of rows) {
    m = Math.max(m, r.income, r.expense, Math.abs(r.balance))
  }
  return m || 1
}

function barPercent(value, maxVal) {
  if (value <= 0 || maxVal <= 0) return 0
  return (value / maxVal) * 100
}

export default function TrendChart({ monthly }) {
  const maxVal = maxOfRows(monthly)

  return (
    <section className="trend-chart panel" aria-labelledby="trend-heading">
      <div className="panel__head">
        <h2 id="trend-heading" className="panel__title">
          Monthly trend
        </h2>
        <p className="panel__desc">Income, expenses, and net balance by month. Hover a bar to see the amount.</p>
      </div>
      <div className="trend-chart__legend" role="list" aria-label="Bar colors">
        <span className="trend-chart__legend-item" role="listitem">
          <span className="trend-chart__swatch trend-chart__swatch--income" /> Income
        </span>
        <span className="trend-chart__legend-item" role="listitem">
          <span className="trend-chart__swatch trend-chart__swatch--expense" /> Expenses
        </span>
        <span className="trend-chart__legend-item" role="listitem">
          <span className="trend-chart__swatch trend-chart__swatch--balance" /> Net
        </span>
      </div>
      <div className="trend-chart__grid">
        {monthly.map((row) => (
          <div key={row.key} className="trend-chart__col">
            <div className="trend-chart__bars" aria-hidden="true">
              <div
                className="trend-chart__bar trend-chart__bar--income"
                style={{ height: `${barPercent(row.income, maxVal)}%` }}
                title={`Income: ${formatUsd(row.income)}`}
              />
              <div
                className="trend-chart__bar trend-chart__bar--expense"
                style={{ height: `${barPercent(row.expense, maxVal)}%` }}
                title={`Expenses: ${formatUsd(row.expense)}`}
              />
              <div
                className={`trend-chart__bar trend-chart__bar--balance ${row.balance < 0 ? 'trend-chart__bar--balance-neg' : ''}`}
                style={{ height: `${barPercent(Math.abs(row.balance), maxVal)}%` }}
                title={`Net: ${formatUsd(row.balance)}`}
              />
            </div>
            <p className="trend-chart__label">{row.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
