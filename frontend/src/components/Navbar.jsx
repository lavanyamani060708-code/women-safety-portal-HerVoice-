
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleAdmin = () => {
    closeMenu();
    navigate("/admin");
  };

  return (
    <header className="hv-navbar">
      <div className="hv-navbar-container">

        <Link to="/" className="hv-logo" onClick={closeMenu}>
          <span className="hv-logo-icon">♀</span>
          <span>Her<span>Voice</span></span>
        </Link>

        <button
          type="button"
          className="hv-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`hv-nav-links ${menuOpen ? "hv-nav-open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/resources" onClick={closeMenu}>
            Resources
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          <button
            type="button"
            className="hv-admin-nav-btn"
            onClick={handleAdmin}
          >
            Admin
          </button>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
