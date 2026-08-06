import { useNavigate, useParams } from "react-router-dom";

import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";

import useProduct from "../hooks/useProduct.js";

import { formatCurrency } from "../utils/products.js";



function ProductDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    product,
    loading,
    error,
    retry,
  } = useProduct(id);

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={retry}
      />
    );
  }

  return (
    <div className="app-shell">
      <main className="page">

        <button
            type="button"
            className="secondary-button"
            onClick={() => navigate(-1)}
            >
                 ← Back
        </button>

       <section className="panel product-details">
  <img
    src={product.image}
    alt={product.title}
    className="product-details__image"
  />

  <div className="product-details__content">
    <h1>{product.title}</h1>

    <p className="product-details__description">
      {product.description}
    </p>

    <dl className="product-details__meta">
      <div>
        <dt>Category</dt>
        <dd>{product.category}</dd>
      </div>

      <div>
        <dt>Price</dt>
        <dd>{formatCurrency(product.price)}</dd>
      </div>

      <div>
        <dt>Rating</dt>
        <dd>{product.rating.toFixed(1)} / 5</dd>
      </div>

      <div>
        <dt>Status</dt>
        <dd>{product.inventoryStatus}</dd>
      </div>
    </dl>
  </div>
</section>
      </main>
    </div>
  );
}

export default ProductDetailsPage;