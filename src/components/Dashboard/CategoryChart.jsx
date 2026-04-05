import { formatUsd } from '../../utils/transactionUtils'
import './CategoryChart.css'

export default function CategoryChart({ breakdown }) {
  const max = breakdown[0]?.total || 1

  return (
    <section className="category-chart panel" aria-labelledby="category-heading">
      <div className="panel__head">
        <h2 id="category-heading" className="panel__title">
          Spending by category
        </h2>
        <p className="panel__desc">Share of expenses by category</p>
      </div>
      {breakdown.length === 0 ? (
        <p className="category-chart__empty">No expense data yet.</p>
      ) : (
        <ul className="category-chart__list">
          {breakdown.map((row) => (
            <li key={row.category} className="category-chart__row">
              <div className="category-chart__row-head">
                <span className="category-chart__name">{row.category}</span>
                <span className="category-chart__amount">{formatUsd(row.total)}</span>
              </div>
              <div
                className="category-chart__track"
                role="presentation"
                aria-hidden="true"
              >
                <div
                  className="category-chart__fill"
                  style={{ width: `${(row.total / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
