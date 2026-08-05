
import ProductCard from "./ProductCard.jsx";

function ProductList({ products, favoriteIds, onToggleFavorite, onClearFilters }) {
  if (products.length === 0) {
    return (
      <section className="empty-state" aria-live="polite">
        <p className="empty-state__title">No products match these filters.</p>
        <p className="empty-state__copy">
          Try a wider search, switch categories, or reset the current filters.
        </p>
        <button type="button" className="secondary-button" onClick={onClearFilters}>
          Clear filters
        </button>
      </section>
    );
  }

  return (
    <section className="product-list" aria-label="Products">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={() => onToggleFavorite(product.id)}
          product={product}
        />
      ))}
    </section>
  );
}



export default ProductList;
