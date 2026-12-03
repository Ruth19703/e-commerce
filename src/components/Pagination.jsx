
function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  isLoading,
}) {
  if (totalPages <= 1) return null;

  return (
    <nav
      className="mt-8 flex flex-wrap items-center justify-center gap-1.5"
      aria-label="Product pages"
    >
      {/* Previous Button */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || isLoading}
        className="rounded-md border border-[#E9D8C5] bg-[#FFFCF8] px-2.5 py-1.5 text-xs font-semibold text-[#493326] transition hover:bg-[#8B6246] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <i className="fas fa-chevron-left mr-1"></i>
        Previous
      </button>

      {/* Page Numbers */}
      {[1, 2, 3].map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          disabled={isLoading || page > totalPages}
          aria-current={currentPage === page ? "page" : undefined}
          className={`h-8 w-8 rounded-md border text-xs font-bold transition ${
            currentPage === page
              ? "border-[#8B6246] bg-[#8B6246] text-white"
              : "border-[#E9D8C5] bg-[#FFFCF8] text-[#493326] hover:bg-[#E9D8C5]"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Dots */}
      {totalPages > 4 && (
        <span className="px-1 text-xs text-[#8A7768]">
          ...
        </span>
      )}

      {/* Last Page */}
      {totalPages > 3 && (
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={isLoading}
          aria-current={currentPage === totalPages ? "page" : undefined}
          className={`h-8 w-8 rounded-md border text-xs font-bold transition ${
            currentPage === totalPages
              ? "border-[#8B6246] bg-[#8B6246] text-white"
              : "border-[#E9D8C5] bg-[#FFFCF8] text-[#493326] hover:bg-[#E9D8C5]"
          }`}
        >
          {totalPages}
        </button>
      )}

      {/* Next Button */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages || isLoading}
        className="rounded-md border border-[#E9D8C5] bg-[#FFFCF8] px-2.5 py-1.5 text-xs font-semibold text-[#493326] transition hover:bg-[#8B6246] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
        <i className="fas fa-chevron-right ml-1"></i>
      </button>
    </nav>
  );
}

export default Pagination;
