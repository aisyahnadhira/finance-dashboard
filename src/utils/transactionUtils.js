function monthKeyFromDate(isoDate) {
  return isoDate.slice(0, 7)
}

export function getSummary(transactions) {
  let totalIncome = 0
  let totalExpense = 0
  for (const t of transactions) {
    if (t.type === 'income') totalIncome += t.amount
    else totalExpense += t.amount
  }
  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  }
}

export function getMonthlyTrend(transactions, monthCount = 6) {
  const now = new Date()
  const buckets = []
  for (let i = monthCount - 1; i >= 0; i -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const label = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    buckets.push({ key, label, income: 0, expense: 0 })
  }
  const byKey = Object.fromEntries(buckets.map((b) => [b.key, b]))
  for (const t of transactions) {
    const key = monthKeyFromDate(t.date)
    const b = byKey[key]
    if (!b) continue
    if (t.type === 'income') b.income += t.amount
    else b.expense += t.amount
  }
  return buckets.map((b) => ({
    ...b,
    balance: b.income - b.expense,
  }))
}

export function getCategoryBreakdown(transactions) {
  const map = new Map()
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    map.set(t.category, (map.get(t.category) || 0) + t.amount)
  }
  return [...map.entries()]
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total)
}

export function getUniqueCategories(transactions) {
  const set = new Set()
  for (const t of transactions) set.add(t.category)
  return [...set].sort((a, b) => a.localeCompare(b, 'en'))
}

export function filterTransactions(transactions, { search, filterType, filterCategory }) {
  const q = (search || '').trim().toLowerCase()
  return transactions.filter((t) => {
    if (filterType !== 'all' && t.type !== filterType) return false
    if (filterCategory !== 'all' && t.category !== filterCategory) return false
    if (!q) return true
    const amountStr = String(t.amount)
    const dateStr = t.date.toLowerCase()
    const cat = (t.category || '').toLowerCase()
    const typ = (t.type || '').toLowerCase()
    return (
      cat.includes(q) ||
      typ.includes(q) ||
      amountStr.includes(q) ||
      dateStr.includes(q)
    )
  })
}

export function sortTransactions(list, sortBy, sortDir) {
  const dir = sortDir === 'asc' ? 1 : -1
  const copy = [...list]
  copy.sort((a, b) => {
    if (sortBy === 'amount') {
      return (a.amount - b.amount) * dir
    }
    const da = a.date
    const db = b.date
    if (da < db) return -1 * dir
    if (da > db) return 1 * dir
    return a.id.localeCompare(b.id) * dir
  })
  return copy
}

export function getInsights(transactions) {
  const breakdown = getCategoryBreakdown(transactions)
  const highestCategory = breakdown[0] || null

  const now = new Date()
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const thisMonthLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const lastMonth = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`
  const lastMonthLabel = prev.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const sumExpenseForPrefix = (prefix) =>
    transactions
      .filter((t) => t.type === 'expense' && t.date.startsWith(prefix))
      .reduce((s, t) => s + t.amount, 0)

  const thisMonthExpense = sumExpenseForPrefix(thisMonth)
  const lastMonthExpense = sumExpenseForPrefix(lastMonth)

  let largestExpense = null
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    if (!largestExpense || t.amount > largestExpense.amount) largestExpense = t
  }

  const diff = thisMonthExpense - lastMonthExpense
  const pct =
    lastMonthExpense > 0 ? Math.round((diff / lastMonthExpense) * 100) : thisMonthExpense > 0 ? 100 : 0

  return {
    highestCategory,
    thisMonthExpense,
    lastMonthExpense,
    thisMonthLabel,
    lastMonthLabel,
    expenseDiff: diff,
    expenseDiffPercent: pct,
    largestExpense,
  }
}

export function formatTransactionDate(iso) {
  try {
    return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

export function formatUsd(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}
