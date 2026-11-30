
import React, { useState } from "react";
import { useProductMutations } from "../hooks/useProductMutations";

function AddProduct() {
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "beauty",
    description: "",
    thumbnail: "",
  });

  const { addProduct, isAdding, addError } = useProductMutations();

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    addProduct({
      ...formData,
      price: Number(formData.price),
    });
  };

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <p className="mb-2 text-xs font-extrabold tracking-[2px] text-[#8B6246]">
            SHOPEASE
          </p>

          <h1 className="text-3xl font-extrabold text-[#493326]">
            Add a New Product
          </h1>

          <p className="mt-2 text-[#8A7768]">
            Fill in the details below to add a product to your collection.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-[#E9D8C5] bg-[#FFFCF8] p-6 shadow-sm sm:p-8"
        >
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-semibold text-[#493326]"
            >
              Product Name
            </label>

            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter product name"
              required
              className="w-full rounded-lg border border-[#E9D8C5] bg-white px-4 py-3 text-[#493326] outline-none focus:border-[#8B6246]"
            />
          </div>

          <div>
            <label
              htmlFor="price"
              className="mb-2 block text-sm font-semibold text-[#493326]"
            >
              Price
            </label>

            <input
              id="price"
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter product price"
              required
              className="w-full rounded-lg border border-[#E9D8C5] bg-white px-4 py-3 text-[#493326] outline-none focus:border-[#8B6246]"
            />
          </div>

          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-semibold text-[#493326]"
            >
              Category
            </label>

            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-[#E9D8C5] bg-white px-4 py-3 text-[#493326] outline-none focus:border-[#8B6246]"
            >
              <option value="beauty">Beauty</option>
              <option value="fragrances">Fragrances</option>
              <option value="furniture">Furniture</option>
              <option value="groceries">Groceries</option>
              <option value="home-decoration">Home Decoration</option>
              <option value="kitchen-accessories">Kitchen Accessories</option>
              <option value="laptops">Laptops</option>
              <option value="mens-shirts">Men's Shirts</option>
              <option value="mens-shoes">Men's Shoes</option>
              <option value="smartphones">Smartphones</option>
              <option value="sports-accessories">Sports Accessories</option>
              <option value="sunglasses">Sunglasses</option>
              <option value="womens-dresses">Women's Dresses</option>
              <option value="womens-shoes">Women's Shoes</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-semibold text-[#493326]"
            >
              Description
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the product"
              rows="4"
              className="w-full rounded-lg border border-[#E9D8C5] bg-white px-4 py-3 text-[#493326] outline-none focus:border-[#8B6246]"
            />
          </div>

          <div>
            <label
              htmlFor="thumbnail"
              className="mb-2 block text-sm font-semibold text-[#493326]"
            >
              Product Image URL
            </label>

            <input
              id="thumbnail"
              name="thumbnail"
              type="url"
              value={formData.thumbnail}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border border-[#E9D8C5] bg-white px-4 py-3 text-[#493326] outline-none focus:border-[#8B6246]"
            />
          </div>

          {addError && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {addError.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isAdding}
            className="w-full rounded-lg bg-[#8B6246] px-6 py-3 font-semibold text-white transition hover:bg-[#694832] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isAdding ? "Adding Product..." : "Add Product"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default AddProduct;
