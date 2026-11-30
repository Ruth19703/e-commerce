
const API_URL = "https://dummyjson.com";

// GET: Fetch products with pagination
export const fetchProducts = async ({ page = 1, limit = 8 } = {}) => {
  const skip = (page - 1) * limit;

  const response = await fetch(
    `${API_URL}/products?limit=${limit}&skip=${skip}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products. Please try again.");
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
