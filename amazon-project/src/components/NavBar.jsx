import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useCartContext } from "../features/cart/cartContext";
import useDarkMode from "../hooks/useDarkMode";

const NavBar = () => {
  const { itemCount } = useCartContext();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const qFromUrl = searchParams.get("q") ?? "";
  const [mobileOpen, setMobileOpen] = useState(false);

  const { dark, toggle } = useDarkMode();

  const categoryList = ["All", "Electronics", "Clothing", "Kitchen & Home", "Books"];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const trimmed = String(fd.get("q") ?? "").trim();
    const next = new URLSearchParams(location.search);
    if (trimmed) next.set("q", trimmed);
    else next.delete("q");
    const qs = next.toString();
    navigate({ pathname: location.pathname, search: qs ? `?${qs}` : "" });
  };

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary">
        <Link to="/" className="nav-logo" aria-label="Home">
          <span className="nav-logo__text">amazon</span>
        </Link>

        <section className="nav-group nav-group--location">
          <p className="nav-label">Deliver to</p>
          <h5 className="nav-strong">South Africa</h5>
        </section>

        <form className="search" onSubmit={handleSearchSubmit} role="search">
          <select aria-label="Search category" className="search__scope">
            {categoryList.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
          <input
            key={`search-${location.pathname}-${qFromUrl}`}
            type="search"
            name="q"
            placeholder="Search Amazon"
            className="search__input"
            defaultValue={qFromUrl}
          />
          <button type="submit" className="search__btn" aria-label="Search">
            Go
          </button>
        </form>

        <section className="nav-group">
          <select aria-label="Language" className="nav-select">
            <option value="en">EN</option>
          </select>
        </section>

        <section className="nav-group">
          <p className="nav-label">Hello, Sign in</p>
          <h5 className="nav-strong">Account &amp; Lists</h5>
        </section>

        <section className="nav-group">
          <p className="nav-label">Returns</p>
          <h5 className="nav-strong">&amp; Orders</h5>
        </section>

        <button
          type="button"
          className="dark-toggle"
          onClick={toggle}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          title={dark ? "Light mode" : "Dark mode"}
        >
          {dark ? "☀️" : "🌙"}
        </button>

        <section className="nav-group">
          <Link to="/cart" className="nav-cart-link">
            <span className="nav-cart__icon" aria-hidden="true">🛒</span>
            <p className="nav-cart__label">Cart</p>
            {itemCount > 0 ? (
              <span className="cart-badge" aria-label={`${itemCount} items in cart`}>
                {itemCount}
              </span>
            ) : null}
          </Link>
        </section>

        <button
          type="button"
          className="hamburger-btn"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      <nav className={`sub-nav${mobileOpen ? " sub-nav--open" : ""}`} aria-label="Browse categories">
        <Link to="/" className="sub-nav__all">
          <span className="sub-nav__burger" aria-hidden="true">≡</span>{" "}All
        </Link>
        <Link to="/?q=deals">Today&apos;s Deals</Link>
        <Link to="/category?category=Electronics">Electronics</Link>
        <Link to="/category?category=Kitchen%20%26%20Home">Kitchen</Link>
        <Link to="/category?category=Books">Books</Link>
        <Link to="/category?category=Clothing">Fashion</Link>
        <span className="sub-nav__spacer" />
        <Link to="/cart">Your Cart</Link>
      </nav>
    </header>
  );
};

export default NavBar;
