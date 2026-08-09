import ProductList from "../components/ProductList.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import FavoritesEmptyState from "../components/FavoritesEmptyState";

import useProducts from "../hooks/useProducts.js";
import useFavorites from "../hooks/useFavorites.js";

function FavoritesPage() {
  const {
    products,
    loading,
    error,
    retry,
  } = useProducts();

  const {
    favoriteIds,
    toggleFavorite,
  } = useFavorites();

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

  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id)
  );

  

  return (
    <div className="app-shell">
      <main className="page">
        <section className="hero favorites-hero">
          <div className="hero__content">
            <p className="eyebrow">
              Your saved collection
            </p>

            <h1>Your Favorite Products</h1>

            <p className="hero__copy">
              All of the products you've saved for
              later appear here.
            </p>
          </div>
        </section>

        <section className="favorites-content">
          {favoriteProducts.length === 0 ? (
            <FavoritesEmptyState />
          ) : (
            <ProductList
              products={favoriteProducts}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
              onClearFilters={() => {}}
            />
          )}
          </section>
      </main>
    </div>
  );
}

export default FavoritesPage;