import { formatUsd } from '../../utils/transactionUtils'
import './SummaryCards.css'

export default function SummaryCards({ balance, totalIncome, totalExpense }) {
  return (
    <section className="summary-cards" aria-label="Summary">
      <article className="summary-card">
        <h2 className="summary-card__label">Total balance</h2>
        <p className="summary-card__value summary-card__value--neutral">{formatUsd(balance)}</p>
        <p className="summary-card__hint">Income minus expenses</p>
      </article>
      <article className="summary-card">
        <h2 className="summary-card__label">Total income</h2>
        <p className="summary-card__value summary-card__value--income">{formatUsd(totalIncome)}</p>
        <p className="summary-card__hint">All incoming transactions</p>
      </article>
      <article className="summary-card">
        <h2 className="summary-card__label">Total expenses</h2>
        <p className="summary-card__value summary-card__value--expense">{formatUsd(totalExpense)}</p>
        <p className="summary-card__hint">All outgoing transactions</p>
      </article>
    </section>
  )
}
