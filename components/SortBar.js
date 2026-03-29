const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name-asc', label: 'Name: A → Z' },
];

export default function SortBar({
  totalProducts,
  sortBy,
  setSortBy,
  gridView,
  setGridView,
  filterDrawerOpen,
  setFilterDrawerOpen,
  activeFilterCount
}) {
  return (
    <div className="plp-toolbar" role="toolbar" aria-label="Product sorting and filtering controls">
      <div className="container">
        <div className="toolbar-inner">
          <p className="product-count">
            <strong>{totalProducts}</strong> products found
          </p>

          <div className="toolbar-controls">
            {/* Mobile filter toggle */}
            <button
              className="filter-toggle-btn"
              onClick={() => setFilterDrawerOpen(true)}
              aria-label="Open filters"
              aria-expanded={filterDrawerOpen}
              aria-controls="filter-drawer"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="8" y1="12" x2="20" y2="12" />
                <line x1="12" y1="18" x2="20" y2="18" />
              </svg>
              Filters
              {activeFilterCount > 0 && (
                <span
                  style={{
                    marginLeft: '4px',
                    background: 'var(--color-primary)',
                    color: '#fff',
                    borderRadius: '9999px',
                    padding: '1px 6px',
                    fontSize: '11px',
                    fontWeight: 700,
                  }}
                  aria-label={`${activeFilterCount} active filters`}
                >
                  {activeFilterCount}
                </span>
              )}
            </button>

            <span className="sort-label" id="sort-label">Sort by:</span>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-labelledby="sort-label"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {/* Grid view toggle */}
            <div className="view-btns" role="group" aria-label="Grid view">
              <button
                className={`view-btn ${gridView === 4 ? 'active' : ''}`}
                onClick={() => setGridView(4)}
                aria-label="4-column grid"
                aria-pressed={gridView === 4}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <rect x="0" y="0" width="6" height="6" rx="1" />
                  <rect x="10" y="0" width="6" height="6" rx="1" />
                  <rect x="0" y="10" width="6" height="6" rx="1" />
                  <rect x="10" y="10" width="6" height="6" rx="1" />
                </svg>
              </button>
              <button
                className={`view-btn ${gridView === 2 ? 'active' : ''}`}
                onClick={() => setGridView(2)}
                aria-label="2-column grid"
                aria-pressed={gridView === 2}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <rect x="0" y="0" width="14" height="4" rx="1" />
                  <rect x="0" y="6" width="14" height="4" rx="1" />
                  <rect x="0" y="12" width="14" height="4" rx="1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
