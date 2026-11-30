
import React from "react";

function EmptyState({
  title = "No products found",
  message = "We couldn't find any products to display.",
  onReset,
}) {
  return (
    <div className="rounded-xl border border-[#E9D8C5] bg-[#FFFCF8] px-6 py-14 text-center">
      <div className="mb-5 text-5xl text-[#8B6246]">
        <i className="fas fa-box-open"></i>
      </div>

      <h2 className="mb-3 text-xl font-bold text-[#493326]">
        {title}
      </h2>

      <p className="mb-6 text-sm leading-6 text-[#8A7768]">
        {message}
      </p>

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg bg-[#8B6246] px-5 py-3 font-semibold text-white transition hover:bg-[#694832]"
        >
          View all products
        </button>
      )}
    </div>
  );
}

export default EmptyState;
