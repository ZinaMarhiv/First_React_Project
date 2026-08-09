import { Link } from "react-router-dom";

function FavoritesEmptyState() {
  return (
    <section className="empty-state">
      <p className="empty-state__title">No saved products yet.</p>

      <p className="empty-state__copy">
        Save products from the catalog to see them here.
      </p>

      <Link className="secondary-button" to="/">
        Browse products
      </Link>
    </section>
  );
}

export default FavoritesEmptyState;