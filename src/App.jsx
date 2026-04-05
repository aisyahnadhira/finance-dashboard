import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header/Header.jsx'
import SummaryCards from './components/Dashboard/SummaryCards.jsx'
import TrendChart from './components/Dashboard/TrendChart.jsx'
import CategoryChart from './components/Dashboard/CategoryChart.jsx'
import InsightsPanel from './components/Insights/InsightsPanel.jsx'
import TransactionsSection from './components/Transactions/TransactionsSection.jsx'
import TransactionFormModal from './components/Transactions/TransactionFormModal.jsx'
import { DEFAULT_TRANSACTIONS, ROLES } from './data/dummyData.js'
import { loadTransactions, saveTransactions } from './utils/storage.js'
import { exportTransactionsCsv, exportTransactionsJson } from './utils/exportData.js'
import {
  filterTransactions,
  getCategoryBreakdown,
  getInsights,
  getMonthlyTrend,
  getSummary,
  getUniqueCategories,
  sortTransactions,
} from './utils/transactionUtils.js'
import './App.css'

function getInitialTransactions() {
  const stored = loadTransactions()
  if (Array.isArray(stored)) return stored
  return DEFAULT_TRANSACTIONS
}

export default function App() {
  const [transactions, setTransactions] = useState(getInitialTransactions)
  const [role, setRole] = useState(ROLES.VIEWER)
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [sortDir, setSortDir] = useState('desc')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState('add')
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    saveTransactions(transactions)
  }, [transactions])

  const summary = useMemo(() => getSummary(transactions), [transactions])
  const monthly = useMemo(() => getMonthlyTrend(transactions, 6), [transactions])
  const breakdown = useMemo(() => getCategoryBreakdown(transactions), [transactions])
  const insights = useMemo(() => getInsights(transactions), [transactions])
  const categories = useMemo(() => getUniqueCategories(transactions), [transactions])

  const displayRows = useMemo(
    () =>
      sortTransactions(
        filterTransactions(transactions, {
          search,
          filterType,
          filterCategory,
        }),
        sortBy,
        sortDir,
      ),
    [transactions, search, filterType, filterCategory, sortBy, sortDir],
  )

  const isAdmin = role === ROLES.ADMIN

  function handleSaveTransaction(tx) {
    setTransactions((prev) => {
      const exists = prev.some((p) => p.id === tx.id)
      if (exists) return prev.map((p) => (p.id === tx.id ? tx : p))
      return [tx, ...prev]
    })
  }

  function openAddModal() {
    setModalMode('add')
    setEditing(null)
    setModalOpen(true)
  }

  function openEditModal(row) {
    setModalMode('edit')
    setEditing(row)
    setModalOpen(true)
  }

  function handleDeleteTransaction(id) {
    if (!window.confirm('Are you sure to delete this transaction?')) return
    setTransactions((prev) => prev.filter((t) => t.id !== id))
    if (editing?.id === id) {
      setModalOpen(false)
      setEditing(null)
    }
  }

  return (
    <div className="app">
      <Header role={role} onRoleChange={setRole} />
      <main className="app__main">
        <div className="app__container">
          <SummaryCards
            balance={summary.balance}
            totalIncome={summary.totalIncome}
            totalExpense={summary.totalExpense}
          />

          <div className="app__dashboard-grid">
            <TrendChart monthly={monthly} />
            <CategoryChart breakdown={breakdown} />
          </div>

          <div className="app__insights-row">
            <InsightsPanel insights={insights} />
          </div>

          <TransactionsSection
            displayRows={displayRows}
            totalCount={transactions.length}
            isAdmin={isAdmin}
            onAdd={openAddModal}
            onEdit={openEditModal}
            onDelete={handleDeleteTransaction}
            search={search}
            onSearchChange={setSearch}
            filterType={filterType}
            onFilterTypeChange={setFilterType}
            filterCategory={filterCategory}
            onFilterCategoryChange={setFilterCategory}
            categories={categories}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            sortDir={sortDir}
            onSortDirChange={setSortDir}
            onExportCsv={() => exportTransactionsCsv(transactions)}
            onExportJson={() => exportTransactionsJson(transactions)}
          />
        </div>
      </main>

      <TransactionFormModal
        open={modalOpen}
        mode={modalMode}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTransaction}
      />
    </div>
  )
}
