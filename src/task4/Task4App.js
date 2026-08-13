import { useEffect, useMemo, useState } from 'react';
import './task4.css';

import FilterBar from './FilterBar';
import ProductGrid from './ProductGrid';
import Pagination from './Pagination';

const API_URL = 'https://dummyjson.com/products?limit=100';
const PER_PAGE = 8;

function Task4App() {
  // ============================================================
  // STATE
  // ============================================================

  // Only the raw API product list is stored.
  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const [category, setCategory] = useState('all');

  const [sortBy, setSortBy] = useState('price-asc');

  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // ============================================================
  // FETCH PRODUCTS - RUN ONLY ONCE
  // ============================================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Failed to fetch products.');
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (err) {
        setError('Something went wrong while loading products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ============================================================
  // SEARCH DEBOUNCE - 400ms
  // ============================================================

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    // Cancel previous timer when user types again
    return () => clearTimeout(timer);
  }, [search]);

  // ============================================================
  // GET UNIQUE CATEGORIES FROM API DATA
  // ============================================================

  const categories = useMemo(() => {
    return [...new Set(products.map((product) => product.category))].sort();
  }, [products]);

  // ============================================================
  // FILTER + SORT
  // ============================================================

  const visibleProducts = useMemo(() => {
    let result = [...products];

    // ----------------------------
    // SEARCH
    // ----------------------------

    if (debouncedSearch.trim() !== '') {
      const searchText = debouncedSearch.toLowerCase().trim();

      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchText)
      );
    }

    // ----------------------------
    // CATEGORY
    // ----------------------------

    if (category !== 'all') {
      result = result.filter((product) => product.category === category);
    }

    // ----------------------------
    // SORT
    // ----------------------------

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === 'rating-desc') {
      result.sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === 'name-asc') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [products, debouncedSearch, category, sortBy]);

  // ============================================================
  // PAGINATION
  // ============================================================

  const totalPages = Math.ceil(visibleProducts.length / PER_PAGE);

  const startIndex = (page - 1) * PER_PAGE;

  const pageProducts = visibleProducts.slice(
    startIndex,
    startIndex + PER_PAGE
  );

  // ============================================================
  // RESET PAGE WHEN FILTER CHANGES
  // ============================================================

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, sortBy]);

  // ============================================================
  // CLEAR FILTERS
  // ============================================================

  const handleClearFilters = () => {
    setSearch('');
    setDebouncedSearch('');
    setCategory('all');
    setSortBy('price-asc');
    setPage(1);
  };

  // ============================================================
  // LOADING
  // ============================================================

  if (loading) {
    return (
      <div className="t4-container">
        <div className="t4-status">
          <h2>Loading products...</h2>
          <p>Please wait while products are being loaded.</p>
        </div>
      </div>
    );
  }

  // ============================================================
  // ERROR
  // ============================================================

  if (error) {
    return (
      <div className="t4-container">
        <div className="t4-status t4-error">
          <h2>Unable to load products</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  // ============================================================
  // SUCCESS
  // ============================================================

  return (
    <div className="t4-container">
      <div className="t4-header">
        <h1 className="t4-title">Product Catalog</h1>
        <p className="t4-subtitle">
          Search, filter, sort and browse products.
        </p>
      </div>

      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
        categories={categories}
      />

      {visibleProducts.length === 0 ? (
        <ProductGrid
          products={pageProducts}
          onClearFilters={handleClearFilters}
        />
      ) : (
        <>
          <div className="t4-results-info">
            <span>
              Showing {startIndex + 1}-
              {Math.min(startIndex + PER_PAGE, visibleProducts.length)} of{' '}
              {visibleProducts.length} products
            </span>
          </div>

          <ProductGrid products={pageProducts} />

          <Pagination
            page={page}
            setPage={setPage}
            totalPages={totalPages}
          />
        </>
      )}
    </div>
  );
}

export default Task4App;