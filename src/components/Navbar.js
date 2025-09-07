import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("cart");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">E-Commerce</Link>
        <div>
          <Link className="btn btn-outline-light me-2" to="/">Items</Link>
          <Link className="btn btn-outline-light me-2" to="/cart">Cart</Link>
          {!token ? (
            <>
              <Link className="btn btn-success me-2" to="/signup">Signup</Link>
              <Link className="btn btn-primary" to="/login">Login</Link>
            </>
          ) : (
            <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
