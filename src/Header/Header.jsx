import React, { useState } from "react";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <picture>
            <source
              media="(min-width: 769px)"
              srcSet="https://www.terumomedical.com/content/terumo-tmc-internet/en_us/shared/global-elements/menus-and-nav/headers/header-v2/_jcr_content/module-par/layout_container/grid-content-par/columncontainer/column1_par/columncontainer/column1_par/image.img.png/1669277099972.png"
            />
            <img
              src="https://www.terumomedical.com/etc/designs/terumo-tmc-internet/favicon/favicon-32x32.png"
              alt="Terumo logo"
            />
          </picture>
        </div>

        <button
          className={`menu-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <a href="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a
            href="/solutions"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Solutions
          </a>
          <a
            href="/contact"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
