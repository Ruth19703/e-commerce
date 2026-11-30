
import React, { useState, useMemo } from "react";

import Navbar from "../components/Navbar";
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

  const {
    products,
    totalPages,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useProducts(page);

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
    <div className="app-container">
      <Navbar search={search} setSearch={setSearch} />

      <main className="home-container">
        <section className="hero-section">
          <div>
            <p className="hero-label">WELCOME TO SHOPEASE</p>
            <h1>Find Products You'll Love</h1>
            <p>
              Explore our collection of products at great prices.
            </p>
          </div>

          <button
            type="button"
            className="add-product-button"
            onClick={handleAddProduct}
            disabled={isAdding}
          >
            <i className="fas fa-plus"></i>
            {isAdding ? "Adding..." : "Add Product"}
          </button>
        </section>

        {addError && (
          <p className="mutation-error" role="alert">
            {addError.message}
          </p>
        )}

        {deleteError && (
          <p className="mutation-error" role="alert">
            {deleteError.message}
          </p>
        )}

        <section className="products-section">
          <div className="section-heading">
            <div>
              <h2>Our Products</h2>
              <p>Discover something special today.</p>
            </div>

            {isFetching && !isPending && (
              <span className="refresh-indicator">
                Updating products...
              </span>
            )}
          </div>

          {isPending ? (
            <LoadingSkeleton />
          ) : isError ? (
            <ErrorState
              error={error}
              onRetry={refetch}
            />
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
