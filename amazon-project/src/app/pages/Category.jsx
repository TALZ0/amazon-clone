import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Footer from "../../components/Footer";
import NavBar from "../../components/NavBar";
import Item from "../../components/Item";
import products from "../../data/products.js";

const SORT_OPTIONS = [
  { value: "featured",   label: "Featured" },
  { value: "price-asc",  label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating",     label: "Avg. Customer Review" },
];

function sortProducts(list, sortBy) {
  const copy = [...list];
  if (sortBy === "price-asc")  return copy.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") return copy.sort((a, b) => b.price - a.price);
  if (sortBy === "rating")     return copy.sort((a, b) => b.rating - a.rating);
  return copy;
}

const Category = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();

  const [sortBy, setSortBy] = useState("featured");

  const filtered = products.filter((p) => {
    const matchCat = !category || p.category === category;
    const matchQ   = !q || p.title.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const sorted = sortProducts(filtered, sortBy);

  return (
    <>
      <NavBar />
      <main className="category-page">
        <p className="breadcrumb">
          <Link to="/">Home</Link>
          {category ? (
            <> / <span>{category}</span></>
          ) : null}
        </p>

        <div className="category-header">
          <h1>{category ?? "All categories"}</h1>

          <div className="sort-bar">
            <label htmlFor="sort-select" className="sort-bar__label">
              Sort by:
            </label>
            <select
              id="sort-select"
              className="sort-bar__select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="category-count">{sorted.length} result{sorted.length !== 1 ? "s" : ""}</p>

        {sorted.length === 0 ? (
          <p>No products in this view. <Link to="/">Back to home</Link></p>
        ) : (
          <div className="product-grid">
            {sorted.map((product) => (
              <Item key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default Category;
