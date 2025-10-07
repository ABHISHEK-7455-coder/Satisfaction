// src/components/Header.jsx
import React from "react";
import "../styles/Header.css";

const Header = () => {
  return (
    <header className="app-header">
      <div className="logo">✨ Oddly Satisfying Animations ✨</div>
      <nav>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          {/* Future: Add more pages */}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
