function ProductCard({

    title,
    price,
    isFavorite,
    onToggleFavorite

}){

    return(

        <article>

            <h2>{title}</h2>

            <p>${price}</p>

            <button
                onClick={onToggleFavorite}
            >
                {isFavorite
                    ? "★ Remove Favorite"
                    : "☆ Add Favorite"}
            </button>

        </article>

    );

}

export default ProductCard;