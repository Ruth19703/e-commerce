
const API_URL = "https://dummyjson.com";

// GET: Fetch products with pagination and optional category
export const fetchProducts = async ({
  page = 1,
  limit = 12,
  category = "",
} = {}) => {
  const skip = (page - 1) * limit;

  const endpoint = category
    ? `${API_URL}/products/category/${encodeURIComponent(category)}`
    : `${API_URL}/products`;

  const response = await fetch(
    `${endpoint}?limit=${limit}&skip=${skip}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products. Please try again.");
  }

  return response.json();
};

// GET: Fetch all product categories
export const fetchCategories = async () => {
  const response = await fetch(`${API_URL}/products/category-list`);

  if (!response.ok) {
    throw new Error("Failed to fetch product categories.");
  }

  return response.json();
};

// POST: Add a new product
export const addProduct = async (product) => {
  const response = await fetch(`${API_URL}/products/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!response.ok) {
    throw new Error("Failed to add product. Please try again.");
  }

  return response.json();
};

// DELETE: Delete a product
export const deleteProduct = async (productId) => {
  const response = await fetch(`${API_URL}/products/${productId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete product. Please try again.");
  }

  return response.json();
};
