"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import "./Style.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const links = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Men", path: "/men" },
    { name: "Women", path: "/women" },
    { name: "Sale", path: "/sale" },
  ];

  // 🛒 Get Cart Count
  const getCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const total = cart.reduce(
      (sum: number, item: any) => sum + item.quantity,
      0
    );
    setCartCount(total);
  };

  useEffect(() => {
    getCartCount();

    // 🔁 Listen for cart updates
    window.addEventListener("storage", getCartCount);

    return () => {
      window.removeEventListener("storage", getCartCount);
    };
  }, []);

  return (
    <div className="navbar">
      {/* LEFT */}
      <div className="left">
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
        <h1 className="logo">👟 VELOCITY</h1>
      </div>

      {/* CENTER */}
      <div className="nav-links desktop">
        {links.map((item, index) => (
          <Link key={index} href={item.path} className="link">
            {item.name}
          </Link>
        ))}
      </div>

      {/* RIGHT */}
      <div className="right">
        <input className="search" placeholder="Search..." />

        {/* 🛒 Cart Icon with Count */}
        <Link href="/cart" className="cart-wrapper">
          🛒
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </Link>
      </div>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>
        {links.map((item, index) => (
          <Link
            key={index}
            href={item.path}
            className="mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}