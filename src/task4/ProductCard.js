function ProductCard({ product }) {
  return (
    <article className="t4-product-card">
      <div className="t4-image-wrapper">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="t4-product-image"
        />
      </div>

      <div className="t4-product-content">
        <h3 className="t4-product-title">{product.title}</h3>

        <p className="t4-product-category">{product.category}</p>

        <p className="t4-product-description">
          {product.description}
        </p>

        <div className="t4-product-bottom">
          <span className="t4-product-price">
            ${product.price}
          </span>

          <span className="t4-product-rating">
            ★ {product.rating}
          </span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;