import useCart from "../hooks/useCart";
import { CartContext } from "../features/cart/cartContext";


export function CartProvider({ children }) {
    const cartService = useCart();

    return (
        <CartContext.Provider value={cartService}>
            {children}
        </CartContext.Provider>
    );
}


