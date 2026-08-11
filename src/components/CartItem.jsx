import { useCart } from "../context/CartContext.jsx";
import { formatCurrency } from "../utils/products.js";

function CartItem({item}){
    const {
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
    } = useCart();


    const itemTotal = item.price * item.quantity;

    return(
        <article className="cart-item">
            <img className="cart-item__image" src={item.image} alt={item.title}></img>
            <div className="cart-item__content">
                <h3 className="cart-item__title">
                {item.title}
                </h3>


                <p className="cart-item__price">
                    {formatCurrency(item.price)}
                </p>

                <div className="cart-item__quantity" aria-label={`Quantity for ${item.title}`}>
                    <button type="button" className="secondary-button" onClick={()=> decreaseQuantity(item.id)} disabled={item.quantity === 1 } aria-label={`Decrease ${item.title} quantity`}> - </button>

                    <span>{item.quantity}</span>
                    <button type="button" className="secondary-button" onClick={()=> increaseQuantity(item.id)} aria-label={`Increase ${item.title} quantity`}> + </button>

                  
                </div>

                <p className="cart-item__total">
                    Total: {formatCurrency(itemTotal)}
                </p>

                <button type="button" className="secondary-button" onClick={()=> removeFromCart(item.id)}>Remove</button>
            </div>
        </article>
    );
}

export default CartItem;