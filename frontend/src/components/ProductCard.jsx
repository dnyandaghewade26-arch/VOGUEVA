function ProductCard({ product }) {
  return (
    <article className="product-card">

      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="product-price">
          ₹{product.price.toLocaleString('en-IN')}
        </p>

        <p className={product.stock > 0
          ? "in-stock"
          : "out-of-stock"}>

          {product.stock > 0
            ? `In Stock (${product.stock} available)`
            : "Out of Stock"}

        </p>

      </div>
    </article>
  )
}

export default ProductCard