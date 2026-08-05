function ProductCard({
  title,
  price,
  category,
  image,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <article className="product-card">
       <img className="product-image" src={image} alt={title} />
      <h2>{title}</h2>

       <p className="product-category">{category}</p>
      <p className="product-price">${price}</p>

      <button type="button" onClick={onToggleFavorite} aria-pressed={isFavorite} >
        {isFavorite ? "★ Remove Favorite" : "☆ Add Favorite"}
      </button>
    </article>
  );
}

export default ProductCard;