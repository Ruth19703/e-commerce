
import React from "react";

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  isLoading,
}) {
  if (totalPages <= 1) return null;

  const visiblePages = [1, 2, 3].filter(
    (page) => page <= totalPages
  );

  return (
    <nav
      className="mt-10 flex flex-wrap items-center justify-center gap-3"
      aria-label="Product pages"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || isLoading}
        className="rounded-lg border border-[#E9D8C5] bg-[#FFFCF8] px-4 py-3 text-sm font-semibold text-[#493326] transition hover:bg-[#8B6246] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <i className="fas fa-chevron-left mr-2"></i>
        Previous
      </button>

      {visiblePages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          disabled={isLoading}
          aria-current={currentPage === page ? "page" : undefined}
          className={`h-11 w-11 rounded-lg border text-sm font-bold transition ${
            currentPage === page
              ? "border-[#8B6246] bg-[#8B6246] text-white"
              : "border-[#E9D8C5] bg-[#FFFCF8] text-[#493326] hover:bg-[#E9D8C5]"
          }`}
        >
          {page}
        </button>
      ))}

      <span className="px-1 text-[#8A7768]">...</span>

      <span className="text-sm font-semibold text-[#493326]">
        Page {currentPage} of {totalPages}
      </span>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages || isLoading}
        className="rounded-lg border border-[#E9D8C5] bg-[#FFFCF8] px-4 py-3 text-sm font-semibold text-[#493326] transition hover:bg-[#8B6246] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
        <i className="fas fa-chevron-right ml-2"></i>
      </button>
    </nav>
  );
}

export default Pagination;
