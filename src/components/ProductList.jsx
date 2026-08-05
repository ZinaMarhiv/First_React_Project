import PropTypes from "prop-types";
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

ProductList.propTypes = {
  favoriteIds: PropTypes.arrayOf(PropTypes.number).isRequired,
  onClearFilters: PropTypes.func.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      category: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      image: PropTypes.string.isRequired,
      inventoryStatus: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      rating: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default ProductList;
