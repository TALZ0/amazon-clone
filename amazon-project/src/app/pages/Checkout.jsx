// 🤖 Cursor Feature #2 — Checkout Flow UI
// 🧾 Multi-step checkout: Cart → Confirmation
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCartContext } from "../../features/cart/cartContext.jsx";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";
import Item from "../../components/Item";
import products from "../../data/products.js";

const STEPS = ["Cart", "Confirmation"];

const Checkout = () => {
  const { cart, subtotal, updateQty, removeFromCart, clearCart, itemCount } =
    useCartContext();

  const [step, setStep] = useState(0);
  const [orderNumber] = useState(
    () => Math.floor(100000 + Math.random() * 900000)
  );

  const cartCategories = [...new Set(cart.map((item) => item.category))];
  const cartIds = new Set(cart.map((item) => item.id));
  const recommended = products
    .filter((p) => cartCategories.includes(p.category) && !cartIds.has(p.id))
    .slice(0, 4);

  const handlePlaceOrder = () => {
    clearCart();
    setStep(1);
  };

  return (
    <>
      <NavBar />
      <main className="cart-page">

        <div className="checkout-steps">
          {STEPS.map((label, i) => (
            <span
              key={label}
              className={[
                "checkout-step",
                i === step ? "checkout-step--active" : "",
                i < step  ? "checkout-step--done"   : "",
              ].join(" ").trim()}
            >
              <span className="checkout-step__num">{i + 1}</span>
              {label}
              {i < STEPS.length - 1 && (
                <span className="checkout-step__arrow" aria-hidden="true">›</span>
              )}
            </span>
          ))}
        </div>

        {step === 0 && (
          <>
            <h1>Shopping Cart</h1>

            {cart.length === 0 ? (
              <p>Your cart is empty. <Link to="/">Continue shopping</Link></p>
            ) : (
              <>
                <ul className="cart-lines">
                  {cart.map((line) => (
                    <li key={line.id} className="cart-line">
                      <img src={line.image} alt="" width={80} height={80} />
                      <div className="cart-line-info">
                        <strong>{line.title}</strong>
                        <p>R {line.price.toFixed(2)} each</p>
                      </div>
                      <div className="cart-line-qty">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQty(line.id, -1)}
                        >−</button>
                        <span>{line.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQty(line.id, 1)}
                        >+</button>
                      </div>
                      <p className="cart-line-sub">
                        R {(line.price * line.qty).toFixed(2)}
                      </p>
                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => removeFromCart(line.id)}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>

                <p className="cart-subtotal">
                  <strong>
                    Subtotal ({itemCount} item{itemCount !== 1 ? "s" : ""}):
                  </strong>{" "}
                  R {subtotal.toFixed(2)}
                </p>

                <button
                  type="button"
                  className="checkout-btn"
                  onClick={handlePlaceOrder}
                >
                  Place order
                </button>
              </>
            )}

            {recommended.length > 0 && (
              <section className="recommendations">
                <h2 className="recommendations__title">You may also like</h2>
                <div className="product-grid">
                  {recommended.map((product) => (
                    <Item key={product.id} product={product} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* "Place order" — fake confirmation page */}
        {step === 1 && (
          <div className="order-confirmation">
            <div className="order-confirmation__icon">✓</div>
            <h1>Order placed!</h1>
            <p className="order-confirmation__num">Order #{orderNumber}</p>
            <p>Thanks for your order! It’s confirmed and on its way.</p>
            <Link to="/" className="checkout-btn checkout-btn--inline">
              Continue shopping
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default Checkout;
