import { Link } from "react-router-dom";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const linkColumns = [
  {
    title: "Get to Know Us",
    links: [
      ["Careers", "#"],
      ["Blog", "#"],
      ["About Amazon", "#"],
      ["Investor Relations", "#"],
      ["Amazon Devices", "#"],
      ["Amazon Science", "#"],
    ],
  },
  {
    title: "Make Money with Us",
    links: [
      ["Sell products on Amazon", "#"],
      ["Sell on Amazon Business", "#"],
      ["Sell apps on Amazon", "#"],
      ["Become an Affiliate", "#"],
      ["Advertise Your Products", "#"],
      ["Self-Publish with Us", "#"],
      ["Host an Amazon Hub", "#"],
    ],
  },
  {
    title: "Amazon Payment Products",
    links: [
      ["Amazon Business Card", "#"],
      ["Shop with Points", "#"],
      ["Reload Your Balance", "#"],
      ["Amazon Currency Converter", "#"],
    ],
  },
  {
    title: "Let Us Help You",
    links: [
      ["Amazon and COVID-19", "#"],
      ["Your Account", "#"],
      ["Your Orders", "#"],
      ["Shipping Rates & Policies", "#"],
      ["Returns & Replacements", "#"],
      ["Manage Your Content and Devices", "#"],
      ["Help", "#"],
    ],
  },
];

const Footer = () => {
  return (
    <footer className="site-footer">
      <section className="site-footer__cta" aria-labelledby="footer-cta-heading">
        <h2 id="footer-cta-heading" className="site-footer__cta-title">
          See personalized recommendations
        </h2>
        <button type="button" className="site-footer__cta-btn">
          Sign in
        </button>
        <p className="site-footer__cta-new">
          New customer? <a href="#">Start here.</a>
        </p>
      </section>

      <button
        type="button"
        className="site-footer__back-top"
        onClick={scrollToTop}
      >
        Back to top
      </button>

      <div className="site-footer__main">
        <nav className="site-footer__grid" aria-label="Footer">
          {linkColumns.map((col) => (
            <div key={col.title} className="site-footer__col">
              <h3 className="site-footer__col-title">{col.title}</h3>
              <ul className="site-footer__list">
                {col.links.map(([label, to]) => (
                  <li key={label}>
                    {to.startsWith("/") ? (
                      <Link to={to}>{label}</Link>
                    ) : (
                      <a href={to}>{label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="site-footer__divider" aria-hidden="true" />

        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo" aria-label="Home">
            amazon
          </Link>
        </div>
      </div>

      <div className="site-footer__sub">
        <ul className="site-footer__legal">
          <li>
            <a href="#">Conditions of Use</a>
          </li>
          <li>
            <a href="#">Privacy Notice</a>
          </li>
          <li>
            <a href="#">Your Ads Privacy Choices</a>
          </li>
        </ul>
        <p className="site-footer__copy">
          © 1996–2026, Amazon.com, Inc. or its affiliates
        </p>
      </div>
    </footer>
  );
};

export default Footer;
