
function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  isLoading,
}) {
  if (totalPages <= 1) return null;

  // Generate page numbers around the current page
  const getPageNumbers = () => {
    const pages = new Set([
      1,
      totalPages,
      currentPage - 1,
      currentPage,
      currentPage + 1,
    ]);

    const sortedPages = [...pages]
      .filter((page) => page >= 1 && page <= totalPages)
      .sort((a, b) => a - b);

    const result = [];

    sortedPages.forEach((page, index) => {
      if (index > 0 && page - sortedPages[index - 1] > 1) {
        result.push("...");
      }

      result.push(page);
    });

    return result;
  };

  return (
    <nav
      className="mt-8 flex flex-wrap items-center justify-center gap-1.5"
      aria-label="Product pages"
    >
      {/* Previous button */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || isLoading}
        className="rounded-md border border-[#E9D8C5] bg-[#FFFCF8] px-3 py-2 text-xs font-semibold text-[#493326] transition hover:bg-[#8B6246] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <i className="fas fa-chevron-left mr-1"></i>
        Previous
      </button>

      {/* Page numbers and ellipses */}
      {getPageNumbers().map((page, index) =>
        page === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="px-2 text-[#8A7768]"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            disabled={isLoading}
            aria-current={currentPage === page ? "page" : undefined}
            className={`h-9 w-9 rounded-md border text-xs font-bold transition ${
              currentPage === page
                ? "border-[#8B6246] bg-[#8B6246] text-white"
                : "border-[#E9D8C5] bg-[#FFFCF8] text-[#493326] hover:bg-[#E9D8C5]"
            }`}
          >
            {page}
          </button>
        )
      )}

      {/* Next button */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages || isLoading}
        className="rounded-md border border-[#E9D8C5] bg-[#FFFCF8] px-3 py-2 text-xs font-semibold text-[#493326] transition hover:bg-[#8B6246] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
        <i className="fas fa-chevron-right ml-1"></i>
      </button>
    </nav>
  );
}

export default Pagination;
