
import React from "react";

function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        <a href="/" className="navbar-logo">
          <span className="logo-icon">E</span>
          <span>Shop<span className="logo-highlight">Ease</span></span>
        </a>

        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search products"
          />

          <button type="button" aria-label="Search">
            <i className="fas fa-search"></i>
          </button>
        </div>

        <div className="navbar-actions">
          <a href="#home" className="navbar-home">
            <i className="fas fa-home"></i>
            <span>Home</span>
          </a>

          <button
            type="button"
            className="cart-button"
            aria-label="Shopping cart"
          >
            <i className="fas fa-shopping-cart"></i>
            <span>Cart</span>
            <span className="cart-count">0</span>
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
