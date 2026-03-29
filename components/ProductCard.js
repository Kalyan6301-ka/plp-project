import { useState } from 'react';
import Image from 'next/image';

function StarRating({ rating, count }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <div className="product-rating-row">
      <div className="product-stars" aria-label={`Rating: ${rating.toFixed(1)} out of 5`}>
        {Array.from({ length: full }).map((_, i) => (
          <span key={`f-${i}`} className="product-star" aria-hidden="true">★</span>
        ))}
        {hasHalf && <span className="product-star" aria-hidden="true" style={{ opacity: 0.6 }}>★</span>}
        {Array.from({ length: Math.max(0, empty) }).map((_, i) => (
          <span key={`e-${i}`} className="product-star empty" aria-hidden="true">★</span>
        ))}
      </div>
      {count !== undefined && (
        <span className="rating-count">({count})</span>
      )}
    </div>
  );
}

export default function ProductCard({ product }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  // Read tags/discounts from product directly
  const badgeCls = product.tag === 'HOT' ? 'badge-hot' : product.tag === 'SALE' ? 'badge-sale' : product.tag === 'NEW' ? 'badge-new' : null;
  const badgeLabel = product.tag;

  const originalPrice = product.discount
    ? (product.price / (1 - product.discount / 100)).toFixed(2)
    : null;

  const categoryLabel = product.category
    ? product.category.split("'")[0].replace(/\b\w/g, (c) => c.toUpperCase())
    : '';

  const handleAddToCart = (e) => {
    e.preventDefault();
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    setWishlisted(!wishlisted);
  };

  return (
    <article
      className="product-card"
      aria-label={product.title}
      itemScope
      itemType="https://schema.org/Product"
    >
      <meta itemProp="name" content={product.title} />
      <meta itemProp="description" content={product.description} />

      {/* Image Area */}
      <div className="product-card-image">
        <Image
          src={product.image}
          alt={`${product.title} — product image`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          style={{ objectFit: 'contain', padding: '1rem' }}
          priority={product.id <= 4}
          itemProp="image"
        />

        {/* Badge */}
        {badgeLabel && badgeCls && (
          <span className={`product-badge ${badgeCls}`} aria-label={badgeLabel}>
            {badgeLabel}
          </span>
        )}

        {/* Quick Actions */}
        <div className="product-card-actions" role="group" aria-label="Product quick actions">
          <button
            className={`card-action-btn${wishlisted ? ' wishlisted' : ''}`}
            onClick={handleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wishlisted}
          >
            <svg width="16" height="16" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button
            className="card-action-btn"
            aria-label={`Quick view ${product.title}`}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="product-card-body">
        <span className="product-category" itemProp="category">{categoryLabel}</span>

        <h2 className="product-title" itemProp="name" title={product.title}>
          {product.title}
        </h2>

        {product.rating && (
          <div itemProp="aggregateRating" itemScope itemType="https://schema.org/AggregateRating">
            <meta itemProp="ratingValue" content={product.rating.rate} />
            <meta itemProp="reviewCount" content={product.rating.count} />
            <StarRating rating={product.rating.rate} count={product.rating.count} />
          </div>
        )}

        <div
          className="product-price-row"
          itemProp="offers"
          itemScope
          itemType="https://schema.org/Offer"
        >
          <meta itemProp="priceCurrency" content="USD" />
          <meta itemProp="price" content={product.price} />
          <meta itemProp="availability" content={product.stockStatus ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"} />
          <span className="product-price">${Number(product.price).toFixed(2)}</span>
          {originalPrice && (
            <>
              <span className="product-price-original">${originalPrice}</span>
              <span className="product-discount">-{product.discount}%</span>
            </>
          )}
        </div>
      </div>

      {/* Add to Cart */}
      <div className="product-card-footer">
        <button
          className={`add-to-cart-btn ${!product.stockStatus ? 'disabled' : ''}`}
          onClick={handleAddToCart}
          disabled={!product.stockStatus}
          aria-label={`Add ${product.title} to cart`}
          aria-live="polite"
        >
          {!product.stockStatus ? (
             'Out of Stock'
          ) : addedToCart ? (
            <>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Added!
            </>
          ) : (
            <>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  );
}
