import { useState } from "react";

export default function Navbar({
  watchlistCount,
  onLogin,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="cine-navbar">

      <div className="cine-logo">
        Cine<span>Flix</span>
      </div>

      <div className={`cine-links ${menuOpen ? "show" : ""}`}>

        <a href="#home" onClick={() => setMenuOpen(false)}>
          Home
        </a>

        <a href="#trending" onClick={() => setMenuOpen(false)}>
          Movies
        </a>

        <a href="#genres" onClick={() => setMenuOpen(false)}>
          Genres
        </a>

        <a href="#reviews" onClick={() => setMenuOpen(false)}>
          Reviews
        </a>

      </div>

      <div className="cine-actions">

        <button className="nav-search">
          🔍
        </button>

        <button className="watchlist-nav">
          ♡
          <span>{watchlistCount}</span>
        </button>

        <button
          className="nav-login"
          onClick={onLogin}
        >
          Login
        </button>

      </div>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

    </nav>
  );
}