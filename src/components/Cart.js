// src/components/Cart.js
import React, { useEffect, useState } from "react";
import { getCart, removeFromCart } from "../api";
import { FaTrash, FaBox } from "react-icons/fa";

function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCart();
  }, []);

  async function fetchCart() {
    try {
      setLoading(true);
      const data = await getCart();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      alert("⚠️ Please login to view your cart.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove(itemId) {
    await removeFromCart(itemId);
    fetchCart();
  }

  const total = items.reduce((sum, it) => sum + (it.price || 0), 0);

  return (
    <div>
      <h3 className="fw-bold mb-3">🛒 Your Cart</h3>

      {loading ? (
        <div className="text-center mt-4">
          <div className="spinner-border text-success" />
          <p className="mt-2">Loading cart...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="alert alert-warning text-center">
          <FaBox className="me-2" />
          Your cart is empty.
        </div>
      ) : (
        <>
          <div className="list-group mb-3 shadow-sm">
            {items.map((it) => (
              <div
                className="list-group-item d-flex justify-content-between align-items-center"
                key={it._id}
              >
                <div>
                  <strong>{it.name}</strong>
                  <div className="text-muted small">{it.category}</div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <span className="fw-semibold text-success">₹{it.price}</span>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleRemove(it._id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-between align-items-center p-3 bg-light rounded shadow-sm">
            <h5 className="mb-0">Total: <span className="text-success">₹{total}</span></h5>
            <button className="btn btn-success">Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
