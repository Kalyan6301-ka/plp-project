import ProductCard from './ProductCard';

function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-img" />
      <div className="skeleton-body">
        <div className="skeleton skeleton-line short" />
        <div className="skeleton skeleton-line full" />
        <div className="skeleton skeleton-line medium" />
        <div className="skeleton skeleton-line price" />
      </div>
    </div>
  );
}

export default function ProductGrid({ products, loading, error, gridView = 4 }) {
  if (error) {
    return (
      <div className="error-state" role="alert" aria-live="assertive">
        <div className="error-icon" aria-hidden="true">⚠️</div>
        <h2 className="error-title">Failed to load products</h2>
        <p className="error-text">{error}</p>
        <button onClick={() => window.location.reload()} className="retry-btn" style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Try Again
        </button>
      </div>
    );
  }

  // Set CSS class based on grid architecture
  const gridClass = `product-grid ${gridView === 2 ? 'grid-view-2' : 'grid-view-4'}`;

  return (
    <section aria-label="Product listing" aria-live="polite" aria-busy={loading}>
      <div className={gridClass}>
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
          : products.length === 0
          ? (
            <div className="empty-state" style={{ gridColumn: '1 / -1', padding: '3rem 1rem', textAlign: 'center' }}>
              <div className="empty-icon" aria-hidden="true" style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛍️</div>
              <h2 className="empty-title" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No products found</h2>
              <p className="empty-text" style={{ color: 'var(--color-text-muted)' }}>Try adjusting your filters or search terms.</p>
            </div>
          )
          : products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
        }
      </div>
    </section>
  );
}
