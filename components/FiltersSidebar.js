import { useState, useEffect } from 'react';

const CATEGORIES = [
  { label: "Men's Clothing", value: "men's clothing", count: 4 },
  { label: "Women's Clothing", value: "women's clothing", count: 6 },
  { label: 'Jewelery', value: 'jewelery', count: 4 },
  { label: 'Electronics', value: 'electronics', count: 6 },
];

const RATINGS = [5, 4, 3, 2];

function StarRow({ rating }) {
  return (
    <div className="stars-display" aria-label={`${rating} stars and above`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={`star${s > rating ? ' empty' : ''}`} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

function FilterGroup({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="filter-group">
      <div
        className="filter-group-header"
        onClick={() => setOpen(!open)}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onKeyDown={(e) => e.key === 'Enter' && setOpen(!open)}
      >
        <h3 className="filter-group-title">{title}</h3>
        <svg
          className={`filter-chevron${open ? ' open' : ''}`}
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
      {open && children}
    </div>
  );
}

export default function FiltersSidebar({
  filters,
  handleCategoryToggle,
  handlePriceChange,
  setMinRating,
  clearFilters
}) {
  const [localMinPrice, setLocalMinPrice] = useState('');
  const [localMaxPrice, setLocalMaxPrice] = useState('');

  useEffect(() => {
    setLocalMinPrice(filters.minPrice > 0 ? filters.minPrice : '');
    setLocalMaxPrice(filters.maxPrice < Infinity ? filters.maxPrice : '');
  }, [filters.minPrice, filters.maxPrice]);

  const onPriceApply = () => {
    handlePriceChange({
      min: Number(localMinPrice) || 0,
      max: Number(localMaxPrice) || Infinity
    });
  };

  const onRatingChange = (rating) => {
    const next = filters.minRating === rating ? null : rating;
    setMinRating(next);
  };

  return (
    <aside className="filters-sidebar" aria-label="Product filters">
      <div className="filters-header">
        <h2 className="filters-title">Filters</h2>
        <button className="filters-clear" onClick={clearFilters} aria-label="Clear all filters">
          Clear all
        </button>
      </div>

      {/* Category Filter */}
      <FilterGroup title="Category">
        <div className="filter-options" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => {
            const checked = filters.categories.includes(cat.value);
            return (
              <label
                key={cat.value}
                className={`filter-option${checked ? ' checked' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => handleCategoryToggle(cat.value)}
                  aria-label={`Filter by ${cat.label}`}
                />
                <span className="filter-option-label">
                  {cat.label}
                </span>
              </label>
            );
          })}
        </div>
      </FilterGroup>

      {/* Price Filter */}
      <FilterGroup title="Price Range">
        <div className="price-inputs">
          <input
            className="price-input"
            type="number"
            placeholder="Min"
            value={localMinPrice}
            onChange={(e) => setLocalMinPrice(e.target.value)}
            min="0"
            aria-label="Minimum price"
          />
          <span className="price-sep">—</span>
          <input
            className="price-input"
            type="number"
            placeholder="Max"
            value={localMaxPrice}
            onChange={(e) => setLocalMaxPrice(e.target.value)}
            min="0"
            aria-label="Maximum price"
          />
        </div>
        <button
          onClick={onPriceApply}
          style={{
            marginTop: '12px',
            width: '100%',
            padding: '8px',
            background: 'var(--color-primary)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--border-radius)',
            fontSize: 'var(--text-sm)',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
          aria-label="Apply price filter"
        >
          Apply
        </button>
      </FilterGroup>

      {/* Rating Filter */}
      <FilterGroup title="Rating" defaultOpen={false}>
        <div role="group" aria-label="Filter by rating">
          {RATINGS.map((rating) => (
            <label
              key={rating}
              className="rating-option"
              style={{ cursor: 'pointer' }}
            >
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === rating}
                onChange={() => onRatingChange(rating)}
                style={{ accentColor: 'var(--color-primary)', cursor: 'pointer' }}
                aria-label={`${rating} stars and above`}
              />
              <StarRow rating={rating} />
              <span className="rating-label">& Up</span>
            </label>
          ))}
        </div>
      </FilterGroup>
    </aside>
  );
}
