
import React, { useState, useMemo } from "react";

import Navbar from "../components/Navbar";
import CategoryList from "../components/CategoryList";
import ProductGrid from "../components/ProductGrid";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";

import { useProducts } from "../hooks/useProducts";
import { useProductMutations } from "../hooks/useProductMutations";

function Home() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const {
    products,
    totalPages,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
    categories,
    categoriesLoading,
  } = useProducts(page, selectedCategory);

  const {
    addProduct,
    deleteProduct,
    isAdding,
    isDeleting,
    addError,
    deleteError,
  } = useProductMutations();

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setPage(1);
    setSearch("");
  };

  const handleAddProduct = () => {
    addProduct({
      title: "New Sample Product",
      price: 99.99,
      category: "beauty",
      thumbnail:
        "https://dummyjson.com/image/200x200/008080/ffffff?text=New+Product",
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <Navbar search={search} setSearch={setSearch} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">

        <section className="mb-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#E9D8C5] p-7 sm:p-10 md:flex-row md:items-center">
          <div>
            <p className="mb-3 text-xs font-extrabold tracking-[2px] text-[#8B6246]">
              WELCOME TO SHOPEASE
            </p>

            <h1 className="mb-3 text-3xl font-extrabold text-[#493326] sm:text-4xl">
              Find Products You'll Love
            </h1>

            <p className="max-w-lg leading-7 text-[#71543F]">
              Explore our collection of products at great prices.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddProduct}
            disabled={isAdding}
            className="rounded-lg bg-[#8B6246] px-6 py-3 font-semibold text-white transition hover:bg-[#694832] disabled:opacity-60"
          >
            <i className="fas fa-plus mr-2"></i>
            {isAdding ? "Adding..." : "Add Product"}
          </button>
        </section>

        {addError && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
            {addError.message}
          </p>
        )}

        {deleteError && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
            {deleteError.message}
          </p>
        )}

        <CategoryList
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
          isLoading={categoriesLoading}
        />

        <section>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="mb-2 text-2xl font-bold capitalize text-[#493326]">
                {selectedCategory
                  ? selectedCategory.replaceAll("-", " ")
                  : "Our Products"}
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
              title={search ? "No matching products" : "No products available"}
              message={
                search
                  ? "Try another search term."
                  : "There are currently no products to display."
              }
              onReset={search ? () => setSearch("") : undefined}
            />
          ) : (
            <ProductGrid
              products={filteredProducts}
              onDelete={deleteProduct}
              isDeleting={isDeleting}
            />
          )}

          {!isPending && !isError && !search && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
              isLoading={isFetching}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default Home;
