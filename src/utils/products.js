export const ALL_CATEGORIES = "All categories";
export const DEFAULT_SORT_OPTION = "featured";

export const SORT_OPTIONS = [
  { label: "Featured", value: DEFAULT_SORT_OPTION },
  { label: "Price: Low to high", value: "price-ascending" },
  { label: "Price: High to low", value: "price-descending" },
  { label: "Rating", value: "rating-descending" },
  { label: "Name", value: "title-ascending" },
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  currency: "USD",
  style: "currency",
});

function normalizeText(value) {
  return value.trim().toLowerCase();
}

export function formatCurrency(value) {
  return currencyFormatter.format(value);
}

export function buildCategoryOptions(products) {
  const countsByCategory = products.reduce((counts, product) => {
    counts[product.category] = (counts[product.category] ?? 0) + 1;
    return counts;
  }, {});

  const categoryOptions = Object.keys(countsByCategory)
    .sort((firstCategory, secondCategory) => firstCategory.localeCompare(secondCategory))
    .map((category) => ({
      label: `${category} (${countsByCategory[category]})`,
      value: category,
    }));

  return [
    { label: `${ALL_CATEGORIES} (${products.length})`, value: ALL_CATEGORIES },
    ...categoryOptions,
  ];
}

export function getSortLabel(sortValue) {
  return (
    SORT_OPTIONS.find((option) => option.value === sortValue)?.label ??
    SORT_OPTIONS[0].label
  );
}

function sortProducts(products, sortBy) {
  const sortedProducts = [...products];

  switch (sortBy) {
    case "price-ascending":
      return sortedProducts.sort((firstProduct, secondProduct) => firstProduct.price - secondProduct.price);
    case "price-descending":
      return sortedProducts.sort((firstProduct, secondProduct) => secondProduct.price - firstProduct.price);
    case "rating-descending":
      return sortedProducts.sort((firstProduct, secondProduct) => secondProduct.rating - firstProduct.rating);
    case "title-ascending":
      return sortedProducts.sort((firstProduct, secondProduct) => firstProduct.title.localeCompare(secondProduct.title));
    default:
      return sortedProducts.sort((firstProduct, secondProduct) => {
        if (firstProduct.featured === secondProduct.featured) {
          return secondProduct.rating - firstProduct.rating;
        }

        return Number(secondProduct.featured) - Number(firstProduct.featured);
      });
  }
}

export function filterProducts(
  products,
  { favoriteIds, query, selectedCategory, showFavoritesOnly, sortBy },
) {
  const normalizedQuery = normalizeText(query);

  const matchingProducts = products.filter((product) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      normalizeText(`${product.title} ${product.description}`).includes(normalizedQuery);
    const matchesCategory =
      selectedCategory === ALL_CATEGORIES || product.category === selectedCategory;
    const matchesFavorites = !showFavoritesOnly || favoriteIds.includes(product.id);

    return matchesQuery && matchesCategory && matchesFavorites;
  });

  return sortProducts(matchingProducts, sortBy);
}
