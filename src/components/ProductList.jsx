import ProductCard from "./ProductCard.jsx";

function ProductList({
        products,
        favorites,
        onToggleFavorite,
   })

{
  if (products.length === 0) {
    return (
      <p className="no-products">
        No products match your search.
      </p>
    );
  }

  return (

    <section
      className="product-list"
      aria-label="Products"
    >
      {products.map((product) => (
        <ProductCard

          key={product.id}
          title={product.title}
          price={product.price}
          category={product.category}
          image={product.image}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={() => onToggleFavorite(product.id)
          }
        />
      ))}
    </section>
  );
}

export default ProductList;