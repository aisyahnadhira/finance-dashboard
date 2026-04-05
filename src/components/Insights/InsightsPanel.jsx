import { formatTransactionDate, formatUsd } from '../../utils/transactionUtils'
import './InsightsPanel.css'

function ExpenseComparisonSub({ insights }) {
  const { thisMonthExpense, lastMonthExpense, expenseDiff, expenseDiffPercent } = insights

  if (lastMonthExpense === 0 && thisMonthExpense === 0) {
    return <span className="insights__sub">No expenses recorded in either month yet.</span>
  }

  const sign = expenseDiffPercent > 0 ? '+' : ''

  return (
    <span className="insights__sub">
      Change{' '}
      <span className="insights__amt insights__amt--expense">{formatUsd(expenseDiff)}</span>
      {lastMonthExpense > 0 && (
        <>
          {' '}
          · {sign}
          {expenseDiffPercent}% vs prior month
        </>
      )}
      {lastMonthExpense === 0 && thisMonthExpense > 0 && <> · no expense baseline last month</>}
    </span>
  )
}

export default function InsightsPanel({ insights }) {
  const {
    highestCategory,
    thisMonthExpense,
    lastMonthExpense,
    thisMonthLabel,
    lastMonthLabel,
    largestExpense,
  } = insights

  return (
    <section className="insights panel" aria-labelledby="insights-heading">
      <div className="panel__head">
        <h2 id="insights-heading" className="panel__title">
          Quick insights
        </h2>
        <p className="panel__desc">Based on your full transaction history (calendar months)</p>
      </div>
      <ul className="insights__list">
        <li className="insights__item">
          <span className="insights__label">Top spending category</span>
          <span className="insights__value">
            {highestCategory ? (
              <>
                {highestCategory.category}{' '}
                <span className="insights__amt insights__amt--expense">
                  ({formatUsd(highestCategory.total)})
                </span>
              </>
            ) : (
              '—'
            )}
          </span>
        </li>
        <li className="insights__item">
          <span className="insights__label">Spending vs previous month</span>
          <span className="insights__value">
            <span className="insights__months">
              {thisMonthLabel} ·{' '}
              <span className="insights__amt insights__amt--expense">{formatUsd(thisMonthExpense)}</span>
              <span className="insights__vs"> vs </span>
              {lastMonthLabel} ·{' '}
              <span className="insights__amt insights__amt--expense">{formatUsd(lastMonthExpense)}</span>
            </span>
            <ExpenseComparisonSub insights={insights} />
          </span>
        </li>
        <li className="insights__item">
          <span className="insights__label">Largest single expense</span>
          <span className="insights__value">
            {largestExpense ? (
              <>
                <span className="insights__amt insights__amt--expense">
                  {formatUsd(largestExpense.amount)}
                </span>
                {' · '}
                {largestExpense.category} ({formatTransactionDate(largestExpense.date)})
              </>
            ) : (
              '—'
            )}
          </span>
        </li>
      </ul>
    </section>
  )
}
