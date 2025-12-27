import React, { useEffect, useMemo, useState } from "react";
import ProductCard from "../../components/productCard/productcard";
import "./HomePage.css";
const SORT_OPTIONS = {
  PRICE_ASC: "price_asc",
  PRICE_DESC: "price_desc",
  RATING_ASC: "rating_asc",
  RATING_DESC: "rating_desc",
};

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSort, setSelectedSort] = useState(SORT_OPTIONS.PRICE_ASC);

  // Initial load
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Fetch failed");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setErrMsg("Something went wrong. Please try again later.");
        setLoading(false);
      });
  }, []);

  // BONUS: Filtering + Sorting
  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    unique.sort();
    return ["all", ...unique];
  }, [products]);

  // Display the sorted + filtered products. By default, only sorted based on price in ascending order
  const visibleProducts = useMemo(() => {
    const filtered =
      selectedCategory === "all"
        ? products
        : products.filter((p) => p.category === selectedCategory);

    const getRating = (p) => p?.rating?.rate ?? 0;

    const sorted = [...filtered].sort((a, b) => {
      switch (selectedSort) {
        case SORT_OPTIONS.PRICE_ASC:
          return a.price - b.price;
        case SORT_OPTIONS.PRICE_DESC:
          return b.price - a.price;
        case SORT_OPTIONS.RATING_ASC:
          return getRating(a) - getRating(b);
        case SORT_OPTIONS.RATING_DESC:
          return getRating(b) - getRating(a);
        default:
          return 0;
      }
    });

    return sorted;
  }, [products, selectedCategory, selectedSort]);

  if (loading) {
    return (
      <div className="state-container">
        <h2 className="state-title">Loading products...</h2>
      </div>
    );
  }

  if (errMsg) {
    return (
      <div className="state-container">
        <h2 className="state-title error">{errMsg}</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="landingpage-upper">
        <h1 className="page-title">Products</h1>

        <div className="dropdowns">
          <label className="dropdown">
            <p className="dropdown-label">Category: </p>
            <select
              className="dropdown-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "all" ? "All" : cat}
                </option>
              ))}
            </select>
          </label>

          <label className="dropdown">
            <p className="dropdown-label">Sort: </p>
            <select
              className="dropdown-select"
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
            >
              <option value={SORT_OPTIONS.PRICE_ASC}>Price: Low - High</option>
              <option value={SORT_OPTIONS.PRICE_DESC}>Price: High - Low</option>
              <option value={SORT_OPTIONS.RATING_ASC}>
                Rating: Low - High
              </option>
              <option value={SORT_OPTIONS.RATING_DESC}>
                Rating: High - Low
              </option>
            </select>
          </label>
        </div>
      </div>
      <div className="grid">
        {visibleProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
