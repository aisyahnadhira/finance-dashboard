/**
 * Sample finance transactions (USD).
 * Used when localStorage has no saved data yet.
 */
export const DEFAULT_TRANSACTIONS = [
  {
    id: 'tx-001',
    date: '2026-01-08',
    amount: 5200,
    category: 'Salary',
    type: 'income',
  },
  {
    id: 'tx-002',
    date: '2026-01-10',
    amount: 55,
    category: 'Food',
    type: 'expense',
  },
  {
    id: 'tx-003',
    date: '2026-01-12',
    amount: 22,
    category: 'Transport',
    type: 'expense',
  },
  {
    id: 'tx-004',
    date: '2026-01-15',
    amount: 35,
    category: 'Utilities',
    type: 'expense',
  },
  {
    id: 'tx-005',
    date: '2026-01-18',
    amount: 80,
    category: 'Freelance',
    type: 'income',
  },
  {
    id: 'tx-006',
    date: '2026-01-20',
    amount: 140,
    category: 'Shopping',
    type: 'expense',
  },
  {
    id: 'tx-007',
    date: '2026-01-22',
    amount: 18,
    category: 'Entertainment',
    type: 'expense',
  },
  {
    id: 'tx-008',
    date: '2026-02-05',
    amount: 5200,
    category: 'Salary',
    type: 'income',
  },
  {
    id: 'tx-009',
    date: '2026-02-07',
    amount: 62,
    category: 'Food',
    type: 'expense',
  },
  {
    id: 'tx-010',
    date: '2026-02-09',
    amount: 12,
    category: 'Transport',
    type: 'expense',
  },
  {
    id: 'tx-011',
    date: '2026-02-14',
    amount: 34,
    category: 'Utilities',
    type: 'expense',
  },
  {
    id: 'tx-012',
    date: '2026-02-19',
    amount: 110,
    category: 'Health',
    type: 'expense',
  },
  {
    id: 'tx-013',
    date: '2026-02-25',
    amount: 23,
    category: 'Entertainment',
    type: 'expense',
  },
  {
    id: 'tx-014',
    date: '2026-03-01',
    amount: 35,
    category: 'Investment',
    type: 'income',
  },
  {
    id: 'tx-015',
    date: '2026-03-04',
    amount: 52,
    category: 'Food',
    type: 'expense',
  },
]

export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Utilities',
  'Shopping',
  'Entertainment',
  'Health',
  'Other',
]

export const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Bonus', 'Other']

export const ROLES = {
  VIEWER: 'viewer',
  ADMIN: 'admin',
}
