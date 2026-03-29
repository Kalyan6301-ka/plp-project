import { useState, useMemo, useEffect } from 'react';
import { filterProducts, sortProducts } from '../utils/filterUtils';

export function useProducts(initialProducts, filters, searchQuery, sortBy) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; // 12 fits rows of 4 or 2 well

  const filteredAndSorted = useMemo(() => {
    const filtered = filterProducts(initialProducts, filters, searchQuery);
    return sortProducts(filtered, sortBy);
  }, [initialProducts, filters, searchQuery, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredAndSorted.length / itemsPerPage);
  
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredAndSorted.slice(start, start + itemsPerPage);
  }, [filteredAndSorted, currentPage, itemsPerPage]);

  return {
    products: paginatedProducts,
    totalProducts: filteredAndSorted.length,
    currentPage,
    totalPages,
    setCurrentPage
  };
}
