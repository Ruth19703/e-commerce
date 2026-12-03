
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import ProductGrid from "../components/ProductGrid";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";

import { useProducts } from "../hooks/useProducts";
import { useProductMutations } from "../hooks/useProductMutations";

function Products() {
  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "";

  const pageFromUrl = Number(searchParams.get("page")) || 1;
  const page = Math.max(1, pageFromUrl);

  const {
    products,
    total,
    totalPages,
    limit,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useProducts(page, selectedCategory);

  const {
    deleteProduct,
    isDeleting,
    deleteError,
  } = useProductMutations();

  // Update the URL when the selected page changes
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;

    const nextParams = new URLSearchParams(searchParams);

    if (newPage === 1) {
      nextParams.delete("page");
    } else {
      nextParams.set("page", String(newPage));
    }

    setSearchParams(nextParams);
  };

  // Scroll to the top whenever the page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [page]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const showingFrom = total === 0 ? 0 : (page - 1) * limit + 1;
  const showingTo = Math.min(page * limit, total);

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">

        <section className="mb-10 rounded-2xl bg-[#E9D8C5] p-7 sm:p-10">
          <p className="mb-3 text-xs font-extrabold tracking-[2px] text-[#8B6246]">
            NOVA
          </p>

          <h1 className="mb-3 text-3xl font-extrabold text-[#493326] sm:text-4xl">
            Explore Our Products
          </h1>

          <p className="max-w-lg leading-7 text-[#71543F]">
            Discover products you will love at great prices.
          </p>
        </section>

        {selectedCategory && (
          <div className="mb-6 flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold capitalize text-[#493326]">
              {selectedCategory.replaceAll("-", " ")}
            </h2>

            <button
              type="button"
              onClick={() => {
                setSearchParams({});
              }}
              className="text-sm font-semibold text-[#8B6246] underline"
            >
              View all products
            </button>
          </div>
        )}

        {deleteError && (
          <p
            className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            role="alert"
          >
            {deleteError.message}
          </p>
        )}

        <section>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="mb-2 text-2xl font-bold text-[#493326]">
                {selectedCategory ? "Category Products" : "Our Products"}
              </h2>

              <p className="text-sm text-[#8A7768]">
                Discover something special today.
              </p>
            </div>

            {isFetching && !isPending && (
              <span className="text-sm text-[#8B6246]" role="status">
                Updating products...
              </span>
            )}
          </div>

          {isPending ? (
            <LoadingSkeleton />
          ) : isError ? (
            <ErrorState error={error} onRetry={refetch} />
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              title={
                search
                  ? "No matching products"
                  : "No products available"
              }
              message={
                search
                  ? "Try another search term."
                  : "There are currently no products to display."
              }
              onReset={
                search ? () => setSearch("") : undefined
              }
            />
          ) : (
            <>
              <p className="mb-5 text-sm text-[#8A7768]" aria-live="polite">
                Showing {showingFrom}–{showingTo} of {total} products
              </p>

              <ProductGrid
                products={filteredProducts}
                onDelete={deleteProduct}
                isDeleting={isDeleting}
              />
            </>
          )}

          {!isPending && !isError && !search && totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              isLoading={isFetching}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default Products;
