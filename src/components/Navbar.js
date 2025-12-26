import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo">Inventory VELVET ROSÉ</span>
      </div>

      <div className="nav-menu">
        <Link to="/products" className={isActive("/products") ? "active" : ""}>
          Items
        </Link>
        <Link to="/categories" className={isActive("/categories") ? "active" : ""}>
          Product Categories
        </Link>
        <Link to="/suppliers" className={isActive("/suppliers") ? "active" : ""}>
          Partner Management
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
