import './TransactionFilters.css'

export default function TransactionFilters({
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
  return (
    <div className="tx-filters">
      <div className="tx-filters__row tx-filters__row--grow">
        <label className="tx-filters__label" htmlFor="tx-search">
          Search
        </label>
        <input
          id="tx-search"
          type="search"
          className="tx-filters__input"
          placeholder="Category, type, date, or amount…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="tx-filters__grid">
        <div className="tx-filters__field">
          <label htmlFor="tx-filter-type">Type</label>
          <select
            id="tx-filter-type"
            value={filterType}
            onChange={(e) => onFilterTypeChange(e.target.value)}
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div className="tx-filters__field">
          <label htmlFor="tx-filter-cat">Category</label>
          <select
            id="tx-filter-cat"
            value={filterCategory}
            onChange={(e) => onFilterCategoryChange(e.target.value)}
          >
            <option value="all">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="tx-filters__field">
          <label htmlFor="tx-sort">Sort by</label>
          <select id="tx-sort" value={sortBy} onChange={(e) => onSortByChange(e.target.value)}>
            <option value="date">Date</option>
            <option value="amount">Amount</option>
          </select>
        </div>
        <div className="tx-filters__field">
          <label htmlFor="tx-sort-dir">Order</label>
          <select id="tx-sort-dir" value={sortDir} onChange={(e) => onSortDirChange(e.target.value)}>
            <option value="desc">Newest / Largest</option>
            <option value="asc">Oldest / Smallest</option>
          </select>
        </div>
      </div>
      <div className="tx-filters__exports">
        <span className="tx-filters__exports-label">Export</span>
        <button type="button" className="btn btn--small btn--outline" onClick={onExportCsv}>
          CSV
        </button>
        <button type="button" className="btn btn--small btn--outline" onClick={onExportJson}>
          JSON
        </button>
      </div>
    </div>
  )
}
