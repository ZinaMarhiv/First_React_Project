
import { Link } from "react-router-dom";
import { formatCurrency } from "../utils/products.js";
import { useCart } from "../context/CartContext.jsx";
import { useToast } from "../hooks/useToast.js";
function ProductCard({ product, isFavorite, onToggleFavorite }) {
 
 const { addToCart } = useCart();
 const { showToast } = useToast();
 function handleAddToCart() {
  addToCart(product);
  showToast(product.title);
}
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
    <Link
      to={`/products/${product.id}`}
      className="product-card__link"
    >
      <div className="product-card__media">
        <img
          className="product-image"
          src={image}
          alt={title}
          loading="lazy"
        />

        <span className="product-badge">
          {category}
        </span>
      </div>

      <div className="product-card__content">
        <div className="product-card__header">
          <div>
            <h2>{title}</h2>

            <p className="product-description">
              {description}
            </p>
          </div>

          <p className="product-price">
            {formatCurrency(price)}
          </p>
        </div>

        <div
          className="product-meta"
          aria-label={`${title} details`}
        >
          <span className="meta-chip">
            Rating {rating.toFixed(1)} / 5
          </span>

          <span className="meta-chip">
            {inventoryStatus}
          </span>
        </div>
      </div>
    </Link>

    <button
      type="button"
      className="add-cart-button"
      onClick={handleAddToCart}
    >
      Add to Cart
    </button>


    <button
      type="button"
      className={`favorite-button${
        isFavorite
          ? " favorite-button--active"
          : ""
      }`}
      onClick={onToggleFavorite}
      aria-pressed={isFavorite}
      aria-label={
        isFavorite
          ? `Remove ${title} from saved items`
          : `Save ${title}`
      }
    >
      {isFavorite ? "Saved" : "Save for later"}
    </button>
  </article>
);
}


export default ProductCard;
