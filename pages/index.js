import Head from 'next/head';
import { useState, useMemo } from 'react';
import Header from '../components/Header';
import FiltersSidebar from '../components/FiltersSidebar';
import SortBar from '../components/SortBar';
import ProductGrid from '../components/ProductGrid';
import Pagination from '../components/Pagination';
import Footer from '../components/Footer';

import { useFilters } from '../hooks/useFilters';
import { useProducts } from '../hooks/useProducts';

const SITE_NAME = 'Mansa Marketplace';
const PAGE_TITLE = `Shop All Products — ${SITE_NAME}`;
const PAGE_DESCRIPTION =
  'Browse our curated collection of clothing, accessories, jewellery, and electronics. Quality products at the best prices with fast shipping.';
const PAGE_URL = 'https://appscrip-task-candidate.netlify.app';

export default function Home({ initialProducts, fetchError }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [gridView, setGridView] = useState(4);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  // Custom Hooks for Logic
  const filterProps = useFilters();
  const { filters } = filterProps;
  
  const {
    products,
    totalProducts,
    currentPage,
    totalPages,
    setCurrentPage
  } = useProducts(initialProducts || [], filters, searchQuery, sortBy);

  const activeFilterCount = filters.categories.length + (filters.minRating ? 1 : 0) + (filters.minPrice > 0 || filters.maxPrice < Infinity ? 1 : 0);

  /* ── JSON-LD Schema ── */
  const jsonLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'All Products',
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.title,
        description: product.description,
        image: product.image,
        url: `${PAGE_URL}/product/${product.id}`,
        offers: {
          '@type': 'Offer',
          price: product.price,
          priceCurrency: 'USD',
          availability: product.stockStatus ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        },
        aggregateRating: product.rating
          ? {
              '@type': 'AggregateRating',
              ratingValue: product.rating.rate,
              reviewCount: product.rating.count,
            }
          : undefined,
      },
    })),
  }), [products]);

  return (
    <>
      <Head>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={PAGE_URL} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="en_IN" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <div className="page-wrapper">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        {/* ── Hero ── */}
        <section className="page-hero" aria-labelledby="page-heading">
          <div className="container">
            <div className="page-hero-inner">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span className="breadcrumb-sep" aria-hidden="true">›</span>
                <span className="breadcrumb-current" aria-current="page">Shop</span>
              </nav>
              <h1 className="page-title" id="page-heading">
                Discover <em>All</em> Products
              </h1>
              <p className="page-subtitle">
                Explore our handpicked collection — fashion, jewellery, electronics and beyond.
              </p>
            </div>
          </div>
        </section>

        {/* ── Toolbar ── */}
        <SortBar
          totalProducts={totalProducts}
          sortBy={sortBy}
          setSortBy={setSortBy}
          gridView={gridView}
          setGridView={setGridView}
          filterDrawerOpen={filterDrawerOpen}
          setFilterDrawerOpen={setFilterDrawerOpen}
          activeFilterCount={activeFilterCount}
        />

        {/* ── Main Content ── */}
        <main className="plp-main" id="main-content">
          <div className="container">
            <div className="plp-layout">
              {/* Sidebar Filters (Desktop) */}
              <FiltersSidebar {...filterProps} />

              {/* Product Grid Area */}
              <div className="product-grid-area">
                <ProductGrid
                  products={products}
                  loading={false}
                  error={fetchError}
                  gridView={gridView}
                />

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            </div>
          </div>
        </main>

        {/* ── Mobile Filter Drawer ── */}
        <div
          id="filter-drawer"
          className={`filter-overlay${filterDrawerOpen ? ' open' : ''}`}
          onClick={() => setFilterDrawerOpen(false)}
          aria-hidden={!filterDrawerOpen}
        >
          <div
            className={`filter-drawer${filterDrawerOpen ? ' open' : ''}`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Product filters"
          >
            <div className="filter-drawer-header">
              <h2 className="filter-drawer-title">Filters</h2>
              <button
                className="close-drawer-btn"
                onClick={() => setFilterDrawerOpen(false)}
                aria-label="Close filters"
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <FiltersSidebar {...filterProps} />
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}

/* ── Server Side Rendering ── */
export async function getServerSideProps() {
  try {
    const res = await fetch('https://fakestoreapi.com/products');

    if (!res.ok) {
      throw new Error(`API responded with status ${res.status}`);
    }

    const apiProducts = await res.json();
    
    // Add missing stockStatus to standard products, occasionally add tags
    const standardizedApi = apiProducts.map((p, i) => ({
      ...p,
      stockStatus: i % 15 !== 0, // Rare out of stock
      tag: i % 5 === 0 ? 'SALE' : null,
      discount: i % 5 === 0 ? 10 + i : null,
    }));

    // Generate Mock Products for Data Augmentation
    const mockProducts = [
      {
        id: 'mock-1',
        title: 'Premium Wireless Noise-Cancelling Headphones',
        price: 299.99,
        description: 'Industry leading noise cancellation headphones with clear sound and rich bass. 30 hours of battery life.',
        category: 'electronics',
        image: 'https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg',
        rating: { rate: 4.8, count: 542 },
        stockStatus: true,
        tag: 'HOT',
        discount: null,
      },
      {
        id: 'mock-2',
        title: 'Minimalist Titanium Watch',
        price: 195.00,
        description: 'Sleek, durable titanium watch with a scratch-resistant sapphire face. Waterproof up to 50 meters.',
        category: 'jewelery',
        image: 'https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg',
        rating: { rate: 4.5, count: 128 },
        stockStatus: true,
        tag: 'NEW',
        discount: 15,
      },
      {
        id: 'mock-3',
        title: 'Organic Cotton Classic Crew T-Shirt (Out of Stock)',
        price: 24.99,
        description: '100% organic cotton, breathable and sustainably sourced. A wardrobe staple.',
        category: "men's clothing",
        image: 'https://fakestoreapi.com/img/71li-ujtlTa._AC_UX679_.jpg',
        rating: { rate: 4.2, count: 88 },
        stockStatus: false,
        tag: null,
        discount: null,
      },
      {
        id: 'mock-4',
        title: 'Vintage Leather Crossbody Bag',
        price: 79.99,
        description: 'Handcrafted leather crossbody bag with vintage bronze hardware. Features multiple compartments.',
        category: "women's clothing",
        image: 'https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_.jpg',
        rating: { rate: 4.9, count: 410 },
        stockStatus: true,
        tag: 'SALE',
        discount: 30,
      },
      {
        id: 'mock-5',
        title: 'Ultra-thin Power Bank 10000mAh',
        price: 35.50,
        description: 'Fast charging power bank that easily slips into your pocket. Supports USB-C power delivery.',
        category: 'electronics',
        image: 'https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg',
        rating: { rate: 3.8, count: 56 },
        stockStatus: true,
        tag: null,
        discount: 5,
      }
    ];

    return {
      props: {
        initialProducts: [...standardizedApi, ...mockProducts],
        fetchError: null,
      },
    };
  } catch (err) {
    console.error('SSR fetch error:', err.message);
    return {
      props: {
        initialProducts: [],
        fetchError: 'Unable to load products at this time. Please try again later.',
      },
    };
  }
}
