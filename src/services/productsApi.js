const PRODUCTS_API_URL =
  "https://dummyjson.com/products?limit=0";

function formatCategory(category) {
  if (!category) {
    return "Uncategorized";
  }

  return category
    .split("-")
    .map((word) => {
      return (
        word.charAt(0).toUpperCase() +
        word.slice(1)
      );
    })
    .join(" ");
}

export function normalizeProduct(product) {
  return {
    id: product.id,
    title: product.title,
    description: product.description,
    price: product.price,
    category: formatCategory(product.category),
    image: product.thumbnail,
    rating: product.rating,
    inventoryStatus:
      product.availabilityStatus ||
      (product.stock > 0
        ? "In Stock"
        : "Out of Stock"),
    featured: product.rating >= 4.5,
  };
}

export async function fetchProducts() {
  const response = await fetch(
    PRODUCTS_API_URL
  );

  if (!response.ok) {
    throw new Error(
      `Failed to load products. Status: ${response.status}`
    );
  }

  const data = await response.json();

  if (!Array.isArray(data.products)) {
    throw new Error(
      "The products response is invalid."
    );
  }

  return data.products.map(normalizeProduct);
}

export async function fetchProductById(productId) {
  const response = await fetch(
    `https://dummyjson.com/products/${productId}`
  );

  if (!response.ok) {
    throw new Error(
      `Failed to load product. Status: ${response.status}`
    );
  }

  const data = await response.json();

  return normalizeProduct(data);
}