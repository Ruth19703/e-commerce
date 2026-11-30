
import React from "react";

function ProductCard({ product, onDelete, isDeleting }) {
  return (
    <article className="product-card">

      <div className="product-image-container">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />

        <span className="product-category">
          {product.category}
        </span>
      </div>

      <div className="product-info">

        <h3 className="product-title">
          {product.title}
        </h3>

        <div className="product-rating">
          <i className="fas fa-star"></i>
          <span>{product.rating}</span>
        </div>

        <div className="product-bottom">

          <span className="product-price">
            ${product.price.toFixed(2)}
          </span>

          <button
            type="button"
            className="delete-button"
            onClick={() => onDelete(product.id)}
            disabled={isDeleting}
            aria-label={`Delete ${product.title}`}
          >
            {isDeleting ? (
              "Deleting..."
            ) : (
              <i className="fas fa-trash"></i>
            )}
          </button>

        </div>
      </div>
    </article>
  );
}

export default ProductCard;

