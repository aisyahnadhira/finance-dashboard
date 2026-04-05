import EmptyState from '../common/EmptyState'
import TransactionFilters from './TransactionFilters'
import TransactionTable from './TransactionTable'
import './TransactionsSection.css'

export default function TransactionsSection({
  displayRows,
  totalCount,
  isAdmin,
  onAdd,
  onEdit,
  onDelete,
  search,
  onSearchChange,
  filterType,
  onFilterTypeChange,
  filterCategory,
  onFilterCategoryChange,
  categories,
  sortBy,
  onSortByChange,
  sortDir,
  onSortDirChange,
  onExportCsv,
  onExportJson,
}) {
  const hasNoData = totalCount === 0
  const hasNoMatches = !hasNoData && displayRows.length === 0

  return (
    <section className="tx-section panel" aria-labelledby="tx-heading">
      <div className="tx-section__head">
        <div>
          <h2 id="tx-heading" className="panel__title">
            Transactions
          </h2>
          <p className="panel__desc">Full list with search, filters, and sorting</p>
        </div>
        {isAdmin ? (
          <button type="button" className="btn btn--primary tx-section__add" onClick={onAdd}>
            Add transaction
          </button>
        ) : null}
      </div>

      {hasNoData ? (
        <EmptyState
          title="No transactions yet"
          description={
            isAdmin
              ? 'Add your first transaction, or refresh after clearing local storage.'
              : 'Nothing to show. Switch to the Admin role to add transactions.'
          }
        />
      ) : (
        <>
          <TransactionFilters
            search={search}
            onSearchChange={onSearchChange}
            filterType={filterType}
            onFilterTypeChange={onFilterTypeChange}
            filterCategory={filterCategory}
            onFilterCategoryChange={onFilterCategoryChange}
            categories={categories}
            sortBy={sortBy}
            onSortByChange={onSortByChange}
            sortDir={sortDir}
            onSortDirChange={onSortDirChange}
            onExportCsv={onExportCsv}
            onExportJson={onExportJson}
          />
          {hasNoMatches ? (
            <EmptyState
              title="No matching transactions"
              description="Try a different search term or adjust the type and category filters."
            />
          ) : (
            <TransactionTable
              rows={displayRows}
              isAdmin={isAdmin}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          )}
        </>
      )}
    </section>
  )
}
