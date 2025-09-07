// src/components/Items.js
import React, { useEffect, useState } from "react";
import { getItems, addToCart } from "../api";
import { FaShoppingCart, FaSearch } from "react-icons/fa";

function Items() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // filters
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems(filters = {}) {
    try {
      setLoading(true);
      const data = await getItems(filters);
      setItems(data);
    } catch (err) {
      console.error("fetchItems error:", err);
      alert("Failed to load items.");
    } finally {
      setLoading(false);
    }
  }

  function applyFilters() {
    const params = {};
    if (q) params.q = q;
    if (category) params.category = category;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    fetchItems(params);
  }

  async function handleAddToCart(itemId) {
    try {
      await addToCart(itemId);
      alert("✅ Added to cart");
    } catch (err) {
      alert("⚠️ Login required to add items to cart");
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-end mb-3">
        <h3 className="fw-bold">🛍️ Products</h3>
        <small className="text-muted">Cart persists after logout</small>
      </div>

      {/* Filter Panel */}
      <div className="card shadow-sm p-3 mb-4">
        <div className="row g-2 align-items-end">
          <div className="col-md-3">
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaSearch />
              </span>
              <input
                className="form-control"
                placeholder="Search products"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-2">
            <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="books">Books</option>
              <option value="home">Home</option>
            </select>
          </div>

          <div className="col-md-2">
            <input
              className="form-control"
              type="number"
              placeholder="Min ₹"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <input
              className="form-control"
              type="number"
              placeholder="Max ₹"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          <div className="col-md-3 text-end">
            <button className="btn btn-primary me-2" onClick={applyFilters}>
              Apply Filters
            </button>
            <button
              className="btn btn-outline-secondary"
              onClick={() => {
                setQ("");
                setCategory("");
                setMinPrice("");
                setMaxPrice("");
                fetchItems();
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Product Cards */}
      {loading ? (
        <div className="text-center mt-4">
          <div className="spinner-border text-primary" />
          <p className="mt-2">Loading items...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="alert alert-info text-center">No products found.</div>
      ) : (
        <div className="row">
          {items.map((item) => (
            <div className="col-md-4 mb-4" key={item._id}>
              <div className="card shadow-sm h-100 border-0 hover-shadow" style={{ transition: "transform 0.2s" }}>
                <img
                  src={item.imageUrl ? item.imageUrl : "/images/default.jpg"}
                  className="card-img-top"
                  alt={item.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{item.name}</h5>
                  <span className="badge bg-secondary mb-2">{item.category}</span>
                  <p className="card-text fs-5 fw-semibold text-success">₹{item.price}</p>

                  <button
                    className="btn btn-outline-primary mt-auto"
                    onClick={() => handleAddToCart(item._id)}
                  >
                    <FaShoppingCart className="me-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hover effect */}
      <style>{`
        .hover-shadow:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2) !important;
        }
      `}</style>
    </div>
  );
}

export default Items;
