
import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useProducts } from "../hooks/useProducts";
import { useInfiniteProducts } from "../hooks/useInfiniteProducts";
import { useProductMutations } from "../hooks/useProductMutations";

import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

function Products({ search = "" }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mode, setMode] = useState("numbered");
  const sentinelRef = useRef(null);

  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const selectedCategory = searchParams.get("category") || "";

  // Numbered pagination query
  const {
    products,
    total,
    totalPages,
    limit,
    categories,
    isPending,
    isError,
    error,
    isFetching,
  } = useProducts(page, selectedCategory, mode === "numbered");

  // Load More and Infinite Scroll query
  const infinite = useInfiniteProducts(
    selectedCategory,
    mode !== "numbered"
  );

  const {
    deleteProduct,
    isDeleting,
    deleteError,
  } = useProductMutations();

  // Scroll to the top when the numbered page changes
  useEffect(() => {
    if (mode === "numbered") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [page, mode]);

  // Infinite scroll observer
  useEffect(() => {
    if (
      mode !== "infinite" ||
      !sentinelRef.current ||
      !infinite.hasNextPage ||
      infinite.isFetchingNextPage
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          infinite.fetchNextPage();
        }
      },
      {
        rootMargin: "200px",
        threshold: 0,
      }
    );

    observer.observe(sentinelRef.current);

    return () => observer.disconnect();
  }, [
    mode,
    infinite.hasNextPage,
    infinite.isFetchingNextPage,
    infinite.fetchNextPage,
  ]);

  // Update the URL when changing numbered pages
  const handlePageChange = (newPage) => {
    const nextParams = new URLSearchParams(searchParams);

    if (newPage === 1) {
      nextParams.delete("page");
    } else {
      nextParams.set("page", newPage);
    }

    setSearchParams(nextParams);
  };

  // Update category and reset numbered pagination
  const handleCategoryChange = (event) => {
    const nextParams = new URLSearchParams(searchParams);
    const category = event.target.value;

    if (category) {
      nextParams.set("category", category);
    } else {
      nextParams.delete("category");
    }

    nextParams.delete("page");
    setSearchParams(nextParams);
  };

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredInfiniteProducts = infinite.products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const showingFrom = total === 0 ? 0 : (page - 1) * limit + 1;
  const showingTo = Math.min(page * limit, total);

  const categoryValue = (category) =>
    typeof category === "string" ? category : category.slug;

  const categoryLabel = (category) =>
    typeof category === "string" ? category : category.name;

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-[#493326]">
            Our Products
          </h1>
          <p className="mt-2 text-[#8B6246]">
            Explore our collection of products.
          </p>
        </div>

        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="rounded-lg border border-[#E9D8C5] bg-[#FFFCF8] px-4 py-3 text-[#493326] outline-none focus:border-[#8B6246]"
          aria-label="Filter products by category"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option
              key={categoryValue(category)}
              value={categoryValue(category)}
            >
              {categoryLabel(category)}
            </option>
          ))}
        </select>
      </div>

      {/* Pagination pattern selector */}
      <div className="mb-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setMode("numbered")}
          aria-pressed={mode === "numbered"}
          className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
            mode === "numbered"
              ? "bg-[#8B6246] text-white"
              : "border border-[#E9D8C5] bg-[#FFFCF8] text-[#493326]"
          }`}
        >
          Numbered Pagination
        </button>

        <button
          type="button"
          onClick={() => setMode("loadMore")}
          aria-pressed={mode === "loadMore"}
          className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
            mode === "loadMore"
              ? "bg-[#8B6246] text-white"
              : "border border-[#E9D8C5] bg-[#FFFCF8] text-[#493326]"
          }`}
        >
          Load More
        </button>

        <button
          type="button"
          onClick={() => setMode("infinite")}
          aria-pressed={mode === "infinite"}
          className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
            mode === "infinite"
              ? "bg-[#8B6246] text-white"
              : "border border-[#E9D8C5] bg-[#FFFCF8] text-[#493326]"
          }`}
        >
          Infinite Scroll
        </button>
      </div>

      {deleteError && (
        <div className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
          {deleteError.message}
        </div>
      )}

      {/* Numbered Pagination */}
      {mode === "numbered" && (
        <>
          {isPending ? (
            <LoadingSkeleton />
          ) : isError ? (
            <ErrorState message={error.message} />
          ) : filteredProducts.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <p className="mb-5 text-sm text-[#8B6246]">
                Showing {showingFrom}–{showingTo} of {total} products
              </p>

              <ProductGrid
                products={filteredProducts}
                onDelete={deleteProduct}
                isDeleting={isDeleting}
              />

              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                isLoading={isFetching}
              />
            </>
          )}
        </>
      )}

      {/* Load More */}
      {mode === "loadMore" && (
        <>
          {infinite.isPending ? (
            <LoadingSkeleton />
          ) : infinite.isError ? (
            <ErrorState message={infinite.error.message} />
          ) : filteredInfiniteProducts.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <p className="mb-5 text-sm text-[#8B6246]">
                Loaded {infinite.loadedCount} of {infinite.total} products
              </p>

              <ProductGrid
                products={filteredInfiniteProducts}
                onDelete={deleteProduct}
                isDeleting={isDeleting}
              />

              {infinite.hasNextPage && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => infinite.fetchNextPage()}
                    disabled={infinite.isFetchingNextPage}
                    className="rounded-lg bg-[#8B6246] px-8 py-3 font-semibold text-white transition hover:bg-[#694832] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {infinite.isFetchingNextPage
                      ? "Loading..."
                      : "Load More Products"}
                  </button>
                </div>
              )}

              {!infinite.hasNextPage && (
                <p className="mt-8 text-center text-[#8B6246]">
                  You have reached the end of the products.
                </p>
              )}
            </>
          )}
        </>
      )}

      {/* Infinite Scroll */}
      {mode === "infinite" && (
        <>
          {infinite.isPending ? (
            <LoadingSkeleton />
          ) : infinite.isError ? (
            <ErrorState message={infinite.error.message} />
          ) : filteredInfiniteProducts.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <p
                className="mb-5 text-sm text-[#8B6246]"
                aria-live="polite"
                aria-atomic="true"
              >
                Loaded {infinite.loadedCount} of {infinite.total} products
              </p>

              <ProductGrid
                products={filteredInfiniteProducts}
                onDelete={deleteProduct}
                isDeleting={isDeleting}
              />

              <div
                ref={sentinelRef}
                className="h-10"
                aria-hidden="true"
              />

              {infinite.isFetchingNextPage && (
                <p className="py-4 text-center text-[#8B6246]" role="status">
                  Loading more products...
                </p>
              )}

              {/* Keyboard-accessible fallback */}
              {infinite.hasNextPage && (
                <div className="mt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => infinite.fetchNextPage()}
                    disabled={infinite.isFetchingNextPage}
                    className="rounded-lg bg-[#8B6246] px-8 py-3 font-semibold text-white transition hover:bg-[#694832] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {infinite.isFetchingNextPage
                      ? "Loading..."
                      : "Load More Products"}
                  </button>
                </div>
              )}

              {!infinite.hasNextPage && (
                <p className="py-6 text-center text-[#8B6246]">
                  You have reached the end of the products.
                </p>
              )}
            </>
          )}
        </>
      )}
    </main>
  );
}

export default Products;
