
import React from "react";

function ProductCard({ product, onDelete, isDeleting }) {
  return (
    <article className="overflow-hidden rounded-xl border border-[#E9D8C5] bg-[#FFFCF8] transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      <div className="relative flex h-52 items-center justify-center bg-[#F3E9DC] p-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain"
          loading="lazy"
        />

        <span className="absolute left-3 top-3 rounded-full bg-[#E9D8C5] px-3 py-1 text-xs font-semibold capitalize text-[#694832]">
          {product.category}
        </span>
      </div>

      <div className="p-4">
        <h3 className="mb-3 min-h-11 font-semibold leading-6 text-[#493326]">
          {product.title}
        </h3>

        <div className="mb-4 flex items-center gap-2 text-sm text-[#8B6246]">
          <i className="fas fa-star text-[#D69B35]"></i>
          <span>{product.rating}</span>
        </div>

        <div className="flex items-center justify-between border-t border-[#E9D8C5] pt-3">
          <span className="text-lg font-extrabold text-[#493326]">
            ${product.price.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={() => onDelete(product.id)}
            disabled={isDeleting}
            aria-label={`Delete ${product.title}`}
            className="grid h-9 w-9 place-items-center rounded-lg bg-[#F3E9DC] text-[#8B6246] transition hover:bg-[#8B6246] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? (
              <span className="text-xs">...</span>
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
