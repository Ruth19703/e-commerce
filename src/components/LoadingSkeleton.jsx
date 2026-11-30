
import React from "react";

function ProductCardSkeleton() {
  return (
    <div className="product-card skeleton-card" aria-hidden="true">
      <div className="skeleton-image"></div>

      <div className="skeleton-info">
        <div className="skeleton-line skeleton-title"></div>
        <div className="skeleton-line skeleton-rating"></div>

        <div className="skeleton-bottom">
          <div className="skeleton-line skeleton-price"></div>
          <div className="skeleton-button"></div>
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton({ count = 8 }) {
  return (
    <div
      className="product-grid"
      role="status"
      aria-label="Loading products"
    >
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}

      <span className="sr-only">
        Loading products...
      </span>
    </div>
  );
}

export default LoadingSkeleton;

