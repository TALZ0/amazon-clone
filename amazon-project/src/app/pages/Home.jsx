import { useSearchParams } from "react-router-dom";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer.jsx";
import heroReference from "../../assets/landing/hero-reference.png";
import Item from "../../components/Item";
import ItemGroup from "../../components/ItemGroup";
import products, { productCategories } from "../../data/products.js";

function shortLabel(title, max = 44) {
  if (title.length <= max) return title;
  return `${title.slice(0, max - 1)}…`;
}

function tilesForCategory(category) {
  const inCategory = products.filter((p) => p.category === category);
  const to = `/category?category=${encodeURIComponent(category)}`;
  const tiles = inCategory.slice(0, 4).map((p) => ({
    image: p.image,
    label: shortLabel(p.title),
    to,
  }));
  let i = 0;
  while (tiles.length < 4 && inCategory.length > 0) {
    const p = inCategory[i % inCategory.length];
    tiles.push({ image: p.image, label: shortLabel(p.title), to });
    i += 1;
  }
  return tiles;
}

const Home = () => {
  const [searchParams] = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();

  const filtered = q
    ? products.filter((p) => p.title.toLowerCase().includes(q))
    : products;

  return (
    <>
      <NavBar />

      <section className="banner banner--hero">
        <img
          src={heroReference}
          alt="Deals and featured departments"
          className="banner__img banner__img--reference"
        />
      </section>

      {q ? (
        <section className="section home-results">
          <h2 className="section__title">
            Results for &quot;{searchParams.get("q")}&quot;
          </h2>
          {filtered.length === 0 ? (
            <p>No products match your search.</p>
          ) : (
            <div className="product-grid">
              {filtered.map((product) => (
                <Item key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          <div className="home-deck">
            <div className="home-card-grid">
              {productCategories.map((cat) => (
                <ItemGroup
                  key={cat}
                  title={cat}
                  tiles={tilesForCategory(cat)}
                  seeMoreTo={`/category?category=${encodeURIComponent(cat)}`}
                  seeMoreText="See more"
                />
              ))}
            </div>
          </div>

          <section className="section section--spotlight">
            <h2 className="section__title">More to explore</h2>
            <div className="product-grid">
              {products.map((product) => (
                <Item key={product.id} product={product} />
              ))}
            </div>
          </section>
        </>
      )}

      <Footer />
    </>
  );
};

export default Home;
