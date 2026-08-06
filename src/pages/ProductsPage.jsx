import {
  startTransition,
  useDeferredValue,
  useState,
} from "react";

import FilterBar from "../components/FilterBar.jsx";
import ProductList from "../components/ProductList.jsx";
import ResultsSummary from "../components/ResultsSummary.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";

import useFavorites from "../hooks/useFavorites.js";
import useProducts from "../hooks/useProducts.js";

import {
  ALL_CATEGORIES,
  DEFAULT_SORT_OPTION,
  SORT_OPTIONS,
  buildCategoryOptions,
  filterProducts,
  getSortLabel,
} from "../utils/products.js";

function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState(ALL_CATEGORIES);
  const [sortBy, setSortBy] =
    useState(DEFAULT_SORT_OPTION);
  const [showFavoritesOnly, setShowFavoritesOnly] =
    useState(false);

 const {
  favoriteIds,
  toggleFavorite,
} = useFavorites();

  const {
    products,
    loading,
    error,
    retry,
  } = useProducts();

  const deferredSearchQuery =
    useDeferredValue(searchQuery);

  const categoryOptions =
    buildCategoryOptions(products);

  const filteredProducts =
    filterProducts(products, {
      favoriteIds,
      query: deferredSearchQuery,
      selectedCategory,
      showFavoritesOnly,
      sortBy,
    });

  const activeFilterCount = [
    searchQuery.trim().length > 0,
    selectedCategory !== ALL_CATEGORIES,
    showFavoritesOnly,
    sortBy !== DEFAULT_SORT_OPTION,
  ].filter(Boolean).length;

  function handleSearchChange(nextValue) {
    startTransition(() => {
      setSearchQuery(nextValue);
    });
  }

  function handleCategoryChange(nextCategory) {
    startTransition(() => {
      setSelectedCategory(nextCategory);
    });
  }

  function handleSortChange(nextSortOption) {
    setSortBy(nextSortOption);
  }

  function handleFavoritesOnlyChange() {
    setShowFavoritesOnly(
      (currentValue) => !currentValue
    );
  }

  function handleClearFilters() {
    setSearchQuery("");
    setSelectedCategory(ALL_CATEGORIES);
    setSortBy(DEFAULT_SORT_OPTION);
    setShowFavoritesOnly(false);
  }

   

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <ErrorState
       title="Unable to load products"
        message={error}
        onRetry={retry}
      />
    );
  }

  return (
    <div className="app-shell">
      <main
        className="page"
        aria-labelledby="page-title"
      >
        <section className="hero">
          <div className="hero__content">
            <p className="eyebrow">
              Curated gear, cleaner decisions
            </p>

            <h1 id="page-title">
              Discover products worth keeping an eye on
            </h1>

            <p className="hero__copy">
              Explore a focused collection, narrow it
              down quickly, and keep your favorites
              saved between visits.
            </p>
          </div>

          <div
            className="hero__stats"
            aria-label="Collection highlights"
          >
            <article className="stat-card">
              <span className="stat-card__value">
                {products.length}
              </span>

              <span className="stat-card__label">
                Products
              </span>
            </article>

            <article className="stat-card">
              <span className="stat-card__value">
                {Math.max(
                  categoryOptions.length - 1,
                  0
                )}
              </span>

              <span className="stat-card__label">
                Categories
              </span>
            </article>

            <article className="stat-card">
              <span className="stat-card__value">
                {favoriteIds.length}
              </span>

              <span className="stat-card__label">
                Saved
              </span>
            </article>
          </div>
        </section>

        <FilterBar
          activeFilterCount={activeFilterCount}
          categoryOptions={categoryOptions}
          onCategoryChange={handleCategoryChange}
          onClearFilters={handleClearFilters}
          onFavoritesOnlyChange={
            handleFavoritesOnlyChange
          }
          onSearchChange={handleSearchChange}
          onSortChange={handleSortChange}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          showFavoritesOnly={showFavoritesOnly}
          sortBy={sortBy}
          sortOptions={SORT_OPTIONS}
        />

        <ResultsSummary
          favoriteCount={favoriteIds.length}
          query={searchQuery}
          resultCount={filteredProducts.length}
          selectedCategory={selectedCategory}
          showFavoritesOnly={showFavoritesOnly}
          sortLabel={getSortLabel(sortBy)}
        />

        <ProductList
          favoriteIds={favoriteIds}
          onClearFilters={handleClearFilters}
          onToggleFavorite={toggleFavorite}
          products={filteredProducts}
        />
      </main>
    </div>
  );
}

export default ProductsPage;