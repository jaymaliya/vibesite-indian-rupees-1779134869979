"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [badgeAnimate, setBadgeAnimate] = useState(false);
  const prevTotalItems = useRef(totalItems);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (totalItems !== prevTotalItems.current) {
      setBadgeAnimate(true);
      const t = setTimeout(() => setBadgeAnimate(false), 400);
      prevTotalItems.current = totalItems;
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  const navLinks = [
    { label: "Signature Cakes", path: "/shop" },
    { label: "Custom Orders", path: "/shop?category=custom" },
    { label: "The Bakery", path: "/about" },
    { label: "Gifting", path: "/shop?category=gifting" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Montserrat:wght@400;500;600&display=swap');

        .navbar-root {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          background: rgba(255, 248, 239, 0.92);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(130, 116, 115, 0.15);
          transition: box-shadow 0.3s ease, background 0.3s ease;
          width: 100%;
        }

        .navbar-root.scrolled {
          box-shadow: 0 4px 24px -4px rgba(123, 84, 85, 0.12);
          background: rgba(255, 248, 239, 0.97);
        }

        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          margin: 0 auto;
          padding: 16px 40px;
        }

        .nav-logo {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 700;
          font-style: italic;
          color: #7b5455;
          cursor: pointer;
          text-decoration: none;
          transition: opacity 0.2s;
          letter-spacing: -0.01em;
          line-height: 1.1;
          white-space: nowrap;
        }

        .nav-logo:hover {
          opacity: 0.78;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-link {
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #504444;
          cursor: pointer;
          text-decoration: none;
          transition: color 0.25s ease;
          background: none;
          border: none;
          padding: 0;
        }

        .nav-link:hover {
          color: #7b5455;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .nav-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #504444;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.2s, transform 0.2s;
          border-radius: 50%;
          position: relative;
        }

        .nav-icon-btn:hover {
          color: #7b5455;
          transform: scale(1.08);
        }

        .cart-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          background: #7b5455;
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-size: 9px;
          font-weight: 700;
          min-width: 16px;
          height: 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 3px;
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s;
          transform: scale(1);
        }

        .cart-badge.animate {
          transform: scale(1.35);
          background: #b33;
        }

        .hamburger-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: #504444;
          padding: 4px;
          font-size: 22px;
          line-height: 1;
          transition: color 0.2s;
        }

        .hamburger-btn:hover {
          color: #7b5455;
        }

        .mobile-menu {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          background: rgba(255, 248, 239, 0.98);
          border-top: 1px solid rgba(130, 116, 115, 0.1);
        }

        .mobile-menu.open {
          max-height: 400px;
        }

        .mobile-menu-inner {
          display: flex;
          flex-direction: column;
          gap: 0;
          padding: 8px 0 16px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .mobile-nav-link {
          font-family: 'Montserrat', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #504444;
          padding: 14px 40px;
          cursor: pointer;
          background: none;
          border: none;
          text-align: left;
          transition: color 0.2s, background 0.2s;
          text-decoration: none;
          display: block;
        }

        .mobile-nav-link:hover {
          color: #7b5455;
          background: rgba(123, 84, 85, 0.05);
        }

        .mobile-view-cart {
          margin: 8px 40px 0;
          padding: 11px 20px;
          background: #7b5455;
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          text-align: center;
        }

        .mobile-view-cart:hover {
          background: #613d3e;
          transform: translateY(-1px);
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          .hamburger-btn {
            display: flex;
            align-items: center;
          }
          .nav-inner {
            padding: 14px 20px;
          }
          .mobile-nav-link {
            padding: 14px 20px;
          }
          .mobile-view-cart {
            margin: 8px 20px 0;
          }
        }

        /* Search icon SVG inline style */
        .icon-svg {
          width: 22px;
          height: 22px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
      `}</style>

      <header className={`navbar-root${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          {/* Logo */}
          <button
            className="nav-logo"
            onClick={() => router.push("/")}
            style={{ background: "none", border: "none" }}
          >
            L&apos;Artiste Pâtisserie
          </button>

          {/* Desktop Nav Links */}
          <nav className="nav-links">
            {navLinks.map((link) => (
              <button
                key={link.label}
                className="nav-link"
                onClick={() => router.push(link.path)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="nav-actions">
            {/* Search */}
            <button
              className="nav-icon-btn"
              aria-label="Search"
              onClick={() => router.push("/shop")}
            >
              <svg className="icon-svg" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="22" y2="22" />
              </svg>
            </button>

            {/* Cart */}
            <button
              className="nav-icon-btn"
              aria-label="Shopping Bag"
              onClick={() => router.push("/checkout")}
            >
              <svg className="icon-svg" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {totalItems > 0 && (
                <span className={`cart-badge${badgeAnimate ? " animate" : ""}`}>
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button
              className="hamburger-btn"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <line x1="3" y1="7" x2="21" y2="7" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="17" x2="21" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu${mobileOpen ? " open" : ""}`} aria-hidden={!mobileOpen}>
          <div className="mobile-menu-inner">
            {navLinks.map((link) => (
              <button
                key={link.label}
                className="mobile-nav-link"
                onClick={() => {
                  router.push(link.path);
                  setMobileOpen(false);
                }}
              >
                {link.label}
              </button>
            ))}
            <button
              className="mobile-view-cart"
              onClick={() => {
                router.push("/checkout");
                setMobileOpen(false);
              }}
            >
              View Cart {totalItems > 0 && `(${totalItems})`}
            </button>
          </div>
        </div>
      </header>

      {/* Spacer so content isn't hidden behind fixed navbar */}
      <div style={{ height: "73px" }} />
    </>
  );
}