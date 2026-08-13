import ProductCard from './ProductCard';

function ProductGrid({ products, onClearFilters }) {
  if (products.length === 0) {
    return (
      <div className="t4-empty-state">
        <h2>No products match your filters.</h2>

        <p>
          Try changing your search, category or sorting options.
        </p>

        {onClearFilters && (
          <button
            type="button"
            className="t4-clear-button"
            onClick={onClearFilters}
          >
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="t4-product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}

export default ProductGrid;