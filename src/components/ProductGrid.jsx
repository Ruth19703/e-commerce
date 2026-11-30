
import React from "react";
import ProductCard from "./ProductCard";

function ProductGrid({ products, onDelete, isDeleting }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={onDelete}
          isDeleting={isDeleting}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
