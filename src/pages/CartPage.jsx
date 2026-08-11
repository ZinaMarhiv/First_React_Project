import { Link } from "react-router-dom";
import CartItem from "../components/CartItem.jsx";
import { useCart } from "../context/CartContext.jsx";
import { formatCurrency } from "../utils/products.js";
import CartSummary from "../components/CartSummary.jsx";

function CartPage(){
    const { cartItems, subtotal, clearCart, } = useCart();

    if(cartItems.length === 0){
        return(
            <div className="app-shell">
                <main className="page">
                    <section className="empty-state">
                        <h1 className="empty-state__title">
                        Your cart is empty.
                        </h1>

                        <p className="empty-state__copy">
                            Add some products to your cart to see them here.
                        </p>

                        <Link to="/" className="secondary-button">
                          Browse products
                        
                        </Link>
                    </section>
                </main>
            </div>

        );
    }


    return(

        <div className="app-shell">
            <main className="page">
                <section className="hero">
                    <div className="hero__content">
                        <p className="eyebrow">Your shopping cart</p>
                        <h1>Cart</h1>
                        <p className="hero__copy">
                           Review the products you've added before continuing.  
                        </p>
                    </div>
                </section>

                <section className="panel">
                    <h2 className="section-title">Cart items</h2>

                    <div className="cart-list">
                        {
                            cartItems.map((item) => (
                                <CartItem key={item.id} item={item}></CartItem>
                            ))
                        }
                    </div>
                    <CartSummary
                    subtotal={subtotal}
                    onClearCart={clearCart}
                    />

                </section>

            </main>
        </div>




    );

}

export default CartPage;