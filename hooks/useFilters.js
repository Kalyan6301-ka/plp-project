import { useState } from 'react';

export function useFilters() {
  const [categories, setCategories] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(Infinity);
  const [minRating, setMinRating] = useState(null);
  
  const handleCategoryToggle = (category) => {
    setCategories((prev) => 
      prev.includes(category) 
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handlePriceChange = ({ min, max }) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  const clearFilters = () => {
    setCategories([]);
    setMinPrice(0);
    setMaxPrice(Infinity);
    setMinRating(null);
  };

  return {
    filters: {
      categories,
      minPrice,
      maxPrice,
      minRating
    },
    handleCategoryToggle,
    handlePriceChange,
    setMinRating,
    clearFilters
  };
}
