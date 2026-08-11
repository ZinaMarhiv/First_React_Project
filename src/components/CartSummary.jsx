import { formatCurrency } from "../utils/products.js";

function CartSummary({ subtotal, onClearCart }) {
  return (
    <div className="cart-summary">
      <h2 className="cart-summary__subtotal">
        Subtotal: {formatCurrency(subtotal)}
      </h2>

      <button
        type="button"
        className="secondary-button"
        onClick={onClearCart}
      >
        Clear Cart
      </button>
    </div>
  );
}

export default CartSummary;