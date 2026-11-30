
import React from "react";

function ProductCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl border border-[#E9D8C5] bg-[#FFFCF8]">
      <div className="h-52 bg-[#E9D8C5]"></div>

      <div className="space-y-4 p-4">
        <div className="h-4 w-4/5 rounded bg-[#E9D8C5]"></div>

        <div className="h-3 w-2/5 rounded bg-[#E9D8C5]"></div>

        <div className="flex items-center justify-between border-t border-[#E9D8C5] pt-3">
          <div className="h-5 w-1/3 rounded bg-[#E9D8C5]"></div>
          <div className="h-9 w-9 rounded-lg bg-[#E9D8C5]"></div>
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton({ count = 8 }) {
  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      role="status"
      aria-label="Loading products"
    >
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}

      <span className="sr-only">Loading products...</span>
    </div>
  );
}

export default LoadingSkeleton;
