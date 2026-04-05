import { useEffect, useState } from 'react'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../data/dummyData'
import './TransactionFormModal.css'

const emptyForm = {
  date: '',
  amount: '',
  category: '',
  type: 'expense',
}

function categoriesForType(type) {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}

export default function TransactionFormModal({ open, mode, initial, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (!open) return
    if (mode === 'edit' && initial) {
      setForm({
        date: initial.date,
        amount: String(initial.amount),
        category: initial.category,
        type: initial.type,
      })
    } else {
      const today = new Date().toISOString().slice(0, 10)
      setForm({
        ...emptyForm,
        date: today,
        type: 'expense',
        category: EXPENSE_CATEGORIES[0],
      })
    }
  }, [open, mode, initial])

  if (!open) return null

  const options = categoriesForType(form.type)

  function handleSubmit(e) {
    e.preventDefault()
    const amountNum = parseFloat(String(form.amount).replace(/\s/g, '').replace(/,/g, ''))
    if (!form.date || !form.category || !Number.isFinite(amountNum) || amountNum <= 0) {
      return
    }
    onSave({
      id: mode === 'edit' && initial ? initial.id : `tx-${Date.now()}`,
      date: form.date,
      amount: Math.round(amountNum * 100) / 100,
      category: form.category,
      type: form.type,
    })
    onClose()
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__head">
          <h2 id="modal-title" className="modal__title">
            {mode === 'edit' ? 'Edit transaction' : 'Add transaction'}
          </h2>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <form className="modal__form" onSubmit={handleSubmit}>
          <div className="modal__field">
            <label htmlFor="tx-date">Date</label>
            <input
              id="tx-date"
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            />
          </div>
          <div className="modal__field">
            <label htmlFor="tx-type">Type</label>
            <select
              id="tx-type"
              value={form.type}
              onChange={(e) => {
                const type = e.target.value
                const nextCats = categoriesForType(type)
                setForm((f) => ({
                  ...f,
                  type,
                  category: nextCats.includes(f.category) ? f.category : nextCats[0],
                }))
              }}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="modal__field">
            <label htmlFor="tx-amount">Amount (USD)</label>
            <input
              id="tx-amount"
              type="number"
              min="0.01"
              step="0.01"
              required
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
            />
          </div>
          <div className="modal__field">
            <label htmlFor="tx-category">Category</label>
            <select
              id="tx-category"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            >
              {options.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="modal__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
