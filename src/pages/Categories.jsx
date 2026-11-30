
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";

function displayName(slug) {
  return slug
    .replaceAll("-", " ")
    .replace(/\b(mens|womens)\b/g, (word) =>
      word === "mens" ? "men's" : "women's"
    );
}

function Categories() {
  const [query, setQuery] = useState("");

  const {
    categories,
    categoriesLoading,
    categoriesError,
  } = useProducts(1, "");

  const filteredCategories = categories
    .filter((category) =>
      displayName(category)
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    )
    .sort((a, b) => a.localeCompare(b));

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-xs font-extrabold tracking-[2px] text-[#8B6246]">
            NOVA COLLECTION
          </p>
          <h1 className="text-3xl font-extrabold text-[#493326] sm:text-4xl">
            Explore Our Collections
          </h1>
          <p className="mt-2 text-[#8A7768]">
            Discover products from our different collections.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <input
            type="search"
            aria-label="Search collections"
            placeholder="Search collections..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full max-w-md rounded-lg border border-[#E9D8C5] bg-[#FFFCF8] px-4 py-3 text-[#493326] outline-none focus:border-[#8B6246]"
          />

          {!categoriesLoading && !categoriesError && (
            <span className="text-sm text-[#8A7768]">
              {filteredCategories.length} collections
            </span>
          )}
        </div>

        {categoriesLoading && (
          <p className="text-[#8A7768]" role="status">
            Loading collections...
          </p>
        )}

        {categoriesError && (
          <p className="rounded-lg bg-red-50 p-4 text-red-700" role="alert">
            Could not load collections. {categoriesError.message}
          </p>
        )}

        {!categoriesLoading && !categoriesError && (
          filteredCategories.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredCategories.map((category) => (
                <Link
                  key={category}
                  to={`/products?category=${encodeURIComponent(category)}`}
                  className="rounded-xl border border-[#E9D8C5] bg-[#FFFCF8] p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#8B6246] hover:shadow-md"
                >
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-[#E9D8C5] text-xl text-[#8B6246]">
                    <i className="fas fa-tags"></i>
                  </div>

                  <h2 className="text-lg font-bold capitalize text-[#493326]">
                    {displayName(category)}
                  </h2>

                  <p className="mt-2 text-sm text-[#8A7768]">
                    Explore collection
                    <i className="fas fa-arrow-right ml-2"></i>
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[#FFFCF8] p-8 text-center">
              <p className="text-[#493326]">
                {query.trim()
                  ? "No matching collections found."
                  : "No collections available."}
              </p>

              {query.trim() && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-3 font-semibold text-[#8B6246] underline"
                >
                  Clear search
                </button>
              )}
            </div>
          )
        )}
      </section>
    </main>
  );
}

export default Categories;
