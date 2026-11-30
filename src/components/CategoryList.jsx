
import React from "react";

function CategoryList({
  categories,
  selectedCategory,
  onSelectCategory,
  isLoading,
}) {
  if (isLoading) {
    return (
      <div className="mb-10">
        <h2 className="mb-4 text-xl font-bold text-[#493326]">
          Shop by Category
        </h2>

        <p className="text-sm text-[#8A7768]">
          Loading categories...
        </p>
      </div>
    );
  }

  return (
    <section className="mb-10">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-[#493326]">
          Shop by Category
        </h2>

        <span className="text-sm text-[#8A7768]">
          {categories.length} categories
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onSelectCategory("")}
          className={`rounded-full border px-5 py-2.5 text-sm font-semibold capitalize transition ${
            selectedCategory === ""
              ? "border-[#8B6246] bg-[#8B6246] text-white"
              : "border-[#E9D8C5] bg-[#FFFCF8] text-[#493326] hover:border-[#8B6246]"
          }`}
        >
          All Products
        </button>

        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold capitalize transition ${
              selectedCategory === category
                ? "border-[#8B6246] bg-[#8B6246] text-white"
                : "border-[#E9D8C5] bg-[#FFFCF8] text-[#493326] hover:border-[#8B6246]"
            }`}
          >
            {category.replaceAll("-", " ")}
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategoryList;
