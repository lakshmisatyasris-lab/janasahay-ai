
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link href="/" className="brand" onClick={closeMenu}>
        <span className="brand-icon">🇮🇳</span>
        <span>JanSahay AI</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕ Close" : "☰ Menu"}
      </button>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link href="/" onClick={closeMenu}>Home</Link>
        <Link href="/schemes" onClick={closeMenu}>Explore Schemes</Link>
        <Link href="/assistant" onClick={closeMenu}>AI Assistant</Link>
        <Link href="/saved" onClick={closeMenu}>Saved Schemes</Link>
        <Link href="/login" className="nav-auth" onClick={closeMenu}>
          Sign in
        </Link>
      </nav>
    </header>
  );
}
