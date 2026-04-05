import { formatTransactionDate, formatUsd } from '../../utils/transactionUtils'
import './TransactionTable.css'

export default function TransactionTable({ rows, isAdmin, onEdit, onDelete }) {
  return (
    <div className="tx-table-wrap">
      <table className="tx-table">
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Amount</th>
            <th scope="col">Category</th>
            <th scope="col">Type</th>
            {isAdmin ? <th scope="col">Actions</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.id}>
              <td data-label="Date">{formatTransactionDate(t.date)}</td>
              <td
                data-label="Amount"
                className={
                  t.type === 'income' ? 'tx-table__amount tx-table__amount--income' : 'tx-table__amount tx-table__amount--expense'
                }
              >
                {formatUsd(t.amount)}
              </td>
              <td data-label="Category">{t.category}</td>
              <td data-label="Type">
                <span className={`tx-table__pill tx-table__pill--${t.type}`}>
                  {t.type === 'income' ? 'Income' : 'Expense'}
                </span>
              </td>
              {isAdmin ? (
                <td data-label="Actions">
                  <div className="tx-table__actions">
                    <button type="button" className="tx-table__edit" onClick={() => onEdit(t)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="tx-table__delete"
                      onClick={() => onDelete(t.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
