
import React from "react";

import ProductGrid from "../components/ProductGrid";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorState from "../components/ErrorState";

import { useInfiniteProducts } from "../hooks/useInfiniteProducts";
import { useProductMutations } from "../hooks/useProductMutations";

function LoadMore() {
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

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">

        <section className="mb-10 rounded-2xl bg-[#E9D8C5] p-7 sm:p-10">
          <p className="mb-3 text-xs font-extrabold tracking-[2px] text-[#8B6246]">
            NOVA
          </p>

          <h1 className="mb-3 text-3xl font-extrabold text-[#493326] sm:text-4xl">
            Load More Products
          </h1>

          <p className="max-w-lg leading-7 text-[#71543F]">
            Explore more products by loading additional items whenever you want.
          </p>
        </section>

        {deleteError && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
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

              <p className="text-sm font-semibold text-[#8B6246]" aria-live="polite">
                Loaded {loadedCount} of {total}
              </p>
            </div>

            <ProductGrid
              products={products}
              onDelete={deleteProduct}
              isDeleting={isDeleting}
            />

            <div className="mt-10 flex justify-center">
              {hasNextPage ? (
                <button
                  type="button"
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                  className="rounded-lg bg-[#8B6246] px-8 py-3 text-sm font-bold text-white transition hover:bg-[#694832] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isFetchingNextPage ? "Loading..." : "Load More"}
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

export default LoadMore;
