function ProductCard({
  title,
  price,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <article className="product-card">
      <h2>{title}</h2>

      <p className="product-price">
        ${price}
      </p>

      <button
        type="button"
        onClick={onToggleFavorite}
        aria-pressed={isFavorite}
      >
        {isFavorite
          ? "★ Remove Favorite"
          : "☆ Add Favorite"}
      </button>
    </article>
  );
}

export default ProductCard;