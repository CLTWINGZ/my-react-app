import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header({ cartCount }) {
  return (
    <header className="header">
      <h2 className="logo">Wingz Online Store</h2>
      <nav>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/productlistpage">Products</Link></li>
          <li><Link to="/cart">Cart 🛒 {cartCount}</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
