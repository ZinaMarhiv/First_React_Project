import PropTypes from "prop-types";
import { formatCurrency } from "../utils/products.js";

function ProductCard({ product, isFavorite, onToggleFavorite }) {
  const {
    title,
    description,
    price,
    category,
    image,
    rating,
    inventoryStatus,
  } = product;

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img className="product-image" src={image} alt={title} loading="lazy" />
        <span className="product-badge">{category}</span>
      </div>

      <div className="product-card__content">
        <div className="product-card__header">
          <div>
            <h2>{title}</h2>
            <p className="product-description">{description}</p>
          </div>
          <p className="product-price">{formatCurrency(price)}</p>
        </div>

        <div className="product-meta" aria-label={`${title} details`}>
          <span className="meta-chip">Rating {rating.toFixed(1)} / 5</span>
          <span className="meta-chip">{inventoryStatus}</span>
        </div>

        <button
          type="button"
          className={`favorite-button${isFavorite ? " favorite-button--active" : ""}`}
          onClick={onToggleFavorite}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${title} from saved items` : `Save ${title}`}
        >
          {isFavorite ? "Saved" : "Save for later"}
        </button>
      </div>
    </article>
  );
}

ProductCard.propTypes = {
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  product: PropTypes.shape({
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    inventoryStatus: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    rating: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
};

export default ProductCard;
