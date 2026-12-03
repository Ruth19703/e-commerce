
import React, { useEffect, useRef } from "react";

import ProductGrid from "../components/ProductGrid";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorState from "../components/ErrorState";

import { useInfiniteProducts } from "../hooks/useInfiniteProducts";
import { useProductMutations } from "../hooks/useProductMutations";

function InfiniteScroll() {
  const sentinelRef = useRef(null);

  const {
    products,
    total,
    loadedCount,
    hasNextPage,
    isPending,
    isError,
    error,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteProducts();

  const {
    deleteProduct,
    isDeleting,
    deleteError,
  } = useProductMutations();

  // Automatically load more products when the sentinel enters view
  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (!sentinel || !hasNextPage || isFetchingNextPage) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0,
      }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">

        <section className="mb-10 rounded-2xl bg-[#E9D8C5] p-7 sm:p-10">
          <p className="mb-3 text-xs font-extrabold tracking-[2px] text-[#8B6246]">
            NOVA
          </p>

          <h1 className="mb-3 text-3xl font-extrabold text-[#493326] sm:text-4xl">
            Infinite Scroll
          </h1>

          <p className="max-w-lg leading-7 text-[#71543F]">
            Keep exploring. More products load automatically as you scroll down.
          </p>
        </section>

        {deleteError && (
          <p
            className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            role="alert"
          >
            {deleteError.message}
          </p>
        )}

        {isPending ? (
          <LoadingSkeleton />
        ) : isError ? (
          <ErrorState error={error} onRetry={refetch} />
        ) : (
          <>
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-2xl font-bold text-[#493326]">
                Our Products
              </h2>

              <p className="text-sm font-semibold text-[#8B6246]">
                Loaded {loadedCount} of {total}
              </p>
            </div>

            {/* Announces newly loaded products to screen readers */}
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              Loaded {loadedCount} of {total} products.
            </p>

            <ProductGrid
              products={products}
              onDelete={deleteProduct}
              isDeleting={isDeleting}
            />

            {/* IntersectionObserver watches this sentinel */}
            <div
              ref={sentinelRef}
              className="h-8"
              aria-hidden="true"
            />

            <div className="mt-6 flex flex-col items-center gap-3">
              {isFetchingNextPage && (
                <p className="text-sm text-[#8B6246]" role="status">
                  Loading more products...
                </p>
              )}

              {hasNextPage ? (
                <button
                  type="button"
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                  className="rounded-lg border border-[#8B6246] bg-[#FFFCF8] px-6 py-3 text-sm font-bold text-[#8B6246] transition hover:bg-[#8B6246] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isFetchingNextPage
                    ? "Loading..."
                    : "Load More Products"}
                </button>
              ) : (
                <p className="text-sm font-semibold text-[#8A7768]">
                  You have viewed all products.
                </p>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default InfiniteScroll;
