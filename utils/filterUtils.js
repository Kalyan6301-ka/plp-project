export function filterProducts(products, filters, searchQuery = '') {
  let result = [...products];

  // 1. Search Query
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    result = result.filter((p) =>
      p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
    );
  }

  // 2. Categories
  if (filters.categories && filters.categories.length > 0) {
    result = result.filter((p) => filters.categories.includes(p.category));
  }

  // 3. Price
  result = result.filter((p) => p.price >= filters.minPrice && p.price <= filters.maxPrice);

  // 4. Rating
  if (filters.minRating !== null) {
    result = result.filter((p) => p.rating && p.rating.rate >= filters.minRating);
  }

  return result;
}

export function sortProducts(products, sortBy) {
  let result = [...products];
  switch (sortBy) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      result.sort((a, b) => ((b.rating?.rate || 0) - (a.rating?.rate || 0)));
      break;
    case 'name-asc':
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'featured':
    default:
      // Leave as API sorted (which is normally by ID or mock order)
      break;
  }
  return result;
}
