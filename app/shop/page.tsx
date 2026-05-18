"use client";

import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

const products = [
  {
    id: "1",
    name: "Noir Ébène",
    description: "Intense 70% dark Belgian chocolate mousse layered with a delicate hazelnut dacquoise and a crisp praline base.",
    price: 4500,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAD-szc8fYBmWfwdRAjfbI_XNO-kkkVsK721fClYFQRX_t3yOCrDcRnVmvgdqOkUjB04Jg8oBTZ7lhmEWFnVup-m2FqVOxlNEqHltghRJrwb1UWFJMFdBkwWiEa9buTAWotUF3Fd9WbexTRJtsWnBGNEst0z6ENFLtCulK37hvnjtMtC5Uit5FbsUzxCjhM4bRoUtkSR73iXeVhM4rfJUgx3fQ8MKPB3u7hDMjZJRJ-N4fihmkajKn3dXhuNr-ADYhUgMM4q85d-F4",
    badge: "Gluten-Free",
    badgeColor: "tertiary",
    flavor: "Belgian Chocolate",
    occasion: "Birthdays",
  },
  {
    id: "2",
    name: "Vanille Royale",
    description: "Madagascan vanilla chiffon layered with fresh berry compote and whipped mascarpone cream, topped with seasonal flowers.",
    price: 3800,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAB8ZY2YzK2BZ1dN5Vs1XqP_VJKz6tHCGKoA9vCuMcQQkz2bvXGEFPXZyBcNJFvFEgpwvl9Sz4W0rHmZfKoVNRQiB3r9mOCkWsEZC2WdXEFcEWKhqIFzIEJSwA7nFr6XFxX_yNy5tVbwvjq4pF2VJnqhJCpjgS-X5sBBTLLV5wy9OX7P9jWFIVqxEWb4APNbkXkVPOvWC3MX6UOFnJzXiW3bMYEhnSQfQAtbNRhG2EzqGt79AGsE6TBaVbDKm3Y7fXRfN0HFAI",
    badge: "Bestseller",
    badgeColor: "secondary",
    flavor: "Madagascan Vanilla",
    occasion: "Weddings",
  },
  {
    id: "3",
    name: "Rose Pistache",
    description: "Delicate pistachio sponge infused with rose water, layered with pistachio praline cream and adorned with crystallised rose petals.",
    price: 5200,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDk5XL2TQRM5A0aZO4q6T6L3BpNdF7LKL7HuR2MnEoxhRJGXVJMFHHPCbHbNV5_w3ZxZNYWFO2PkIaEWUuimrNKJ5IFGmqFuWFTkBpWPJFAXyEqHO8I0aZLdXn6qFZpXGBMCJfgk1bM_qXuFGxXCrE0sCvP8BhGmwM9T9IYsLVkrBHG2bQJnKT3rqoKY3Fns2u0JpHH0zY-9dRSmSCkFi0Nt0-gqK15Vz1xKj-GBCK-TkF8Q_5pFqSFpO1XAGbqJN9a7hF9JRYE",
    badge: "New",
    badgeColor: "primary",
    flavor: "Pistachio Rose",
    occasion: "Anniversaries",
  },
  {
    id: "4",
    name: "Citron Lavande",
    description: "Zesty lemon curd layered between light lavender-infused sponge, finished with a delicate lemon glaze and dried lavender.",
    price: 3500,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGZ6q4Hq1nHVF5VQ7wMbYAkbKfCuRPKbdH7KPbOZq-oO2C3jUQSuJjqcN3Bh4U7KwGDnDWk_PNk-lEzBBZvTjuPeOXS7l_6nCQCgTJn4JqjLkPL3qwdqBX4R1Y8GMakBfwOBU_cjW0J8JcpHvtxhBLCuXG0ufgFY4nDFWTzP84RqE9bz27gVNL8f8hFEn_yJUPMNTILYMh7XBuv8CRnOicfPBMPPNpM6RQXLbkC7-fSQAjlkBkz5dFxqBbMB9FKQ8BFVEiHhpE",
    badge: "Seasonal",
    badgeColor: "tertiary",
    flavor: "Lemon Lavender",
    occasion: "Birthdays",
  },
  {
    id: "5",
    name: "Gâteau Mariage",
    description: "Three-tiered wedding masterpiece with Madagascan vanilla and elderflower, draped in hand-crafted sugar flowers.",
    price: 18500,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAD-szc8fYBmWfwdRAjfbI_XNO-kkkVsK721fClYFQRX_t3yOCrDcRnVmvgdqOkUjB04Jg8oBTZ7lhmEWFnVup-m2FqVOxlNEqHltghRJrwb1UWFJMFdBkwWiEa9buTAWotUF3Fd9WbexTRJtsWnBGNEst0z6ENFLtCulK37hvnjtMtC5Uit5FbsUzxCjhM4bRoUtkSR73iXeVhM4rfJUgx3fQ8MKPB3u7hDMjZJRJ-N4fihmkajKn3dXhuNr-ADYhUgMM4q85d-F4",
    badge: "Wedding",
    badgeColor: "secondary",
    flavor: "Madagascan Vanilla",
    occasion: "Weddings",
  },
  {
    id: "6",
    name: "Anniversaire Doré",
    description: "Rich Belgian chocolate sponge with salted caramel layers, finished with gold leaf and hand-piped rosettes for that perfect anniversary celebration.",
    price: 6800,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDk5XL2TQRM5A0aZO4q6T6L3BpNdF7LKL7HuR2MnEoxhRJGXVJMFHHPCbHbNV5_w3ZxZNYWFO2PkIaEWUuimrNKJ5IFGmqFuWFTkBpWPJFAXyEqHO8I0aZLdXn6qFZpXGBMCJfgk1bM_qXuFGxXCrE0sCvP8BhGmwM9T9IYsLVkrBHG2bQJnKT3rqoKY3Fns2u0JpHH0zY-9dRSmSCkFi0Nt0-gqK15Vz1xKj-GBCK-TkF8Q_5pFqSFpO1XAGbqJN9a7hF9JRYE",
    badge: "Premium",
    badgeColor: "primary",
    flavor: "Belgian Chocolate",
    occasion: "Anniversaries",
  },
];

const flavorFilters = ["All", "Belgian Chocolate", "Madagascan Vanilla", "Pistachio Rose", "Lemon Lavender"];
const occasionFilters = ["All", "Weddings", "Anniversaries", "Birthdays"];

export default function ShopPage() {
  const router = useRouter();
  const { addItem, totalItems } = useCart();

  const [activeFlavor, setActiveFlavor] = useState("All");
  const [activeOccasion, setActiveOccasion] = useState("All");
  const [addedItems, setAddedItems] = useState<{ [key: string]: boolean }>({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [flavorsOpen, setFlavorsOpen] = useState(true);
  const [occasionsOpen, setOccasionsOpen] = useState(true);
  const [cartBounce, setCartBounce] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const [cardsVisible, setCardsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setCardsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (gridRef.current) observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  const filteredProducts = products.filter((p) => {
    const flavorMatch = activeFlavor === "All" || p.flavor === activeFlavor;
    const occasionMatch = activeOccasion === "All" || p.occasion === activeOccasion;
    return flavorMatch && occasionMatch;
  });

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 600);
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const getBadgeStyle = (color: string) => {
    if (color === "tertiary") return { background: "rgba(83,101,46,0.1)", borderColor: "rgba(83,101,46,0.2)", color: "#53652e" };
    if (color === "secondary") return { background: "rgba(115,92,0,0.1)", borderColor: "rgba(115,92,0,0.2)", color: "#735c00" };
    return { background: "rgba(123,84,85,0.1)", borderColor: "rgba(123,84,85,0.2)", color: "#7b5455" };
  };

  return (
    <div
      className="page-enter min-h-screen flex flex-col antialiased"
      style={{ backgroundColor: "#fff8ef", fontFamily: "Montserrat, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

        .glass-panel {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(212, 194, 194, 0.3);
        }
        .luxury-shadow {
          box-shadow: 0 10px 40px -10px rgba(244, 194, 194, 0.15);
        }
        .gold-divider {
          border-color: rgba(212, 175, 55, 0.2);
        }
        .card-hover {
          transition: transform 0.5s ease, box-shadow 0.3s ease;
        }
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 60px -10px rgba(244, 194, 194, 0.35);
        }
        .btn-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .btn-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(123, 84, 85, 0.3);
        }
        .img-zoom {
          transition: transform 0.7s ease-out;
        }
        .card-hover:hover .img-zoom {
          transform: scale(1.08);
        }
        .page-enter {
          animation: fadeInUp 0.6s ease forwards;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .cards-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .cards-reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .cart-bounce {
          animation: cartPop 0.5s ease;
        }
        @keyframes cartPop {
          0% { transform: scale(1); }
          40% { transform: scale(1.3); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .filter-chip {
          transition: all 0.2s ease;
          cursor: pointer;
          padding: 6px 16px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border: 1.5px solid rgba(123,84,85,0.25);
          background: transparent;
          color: #504444;
        }
        .filter-chip:hover {
          border-color: #7b5455;
          color: #7b5455;
        }
        .filter-chip.active {
          background: #7b5455;
          color: #ffffff;
          border-color: #7b5455;
        }
        .success-btn {
          background: #53652e !important;
          color: #ffffff !important;
        }
        .material-symbols-outlined {
          font-family: 'Material Symbols Outlined';
          font-weight: normal;
          font-style: normal;
          font-size: 24px;
          line-height: 1;
          letter-spacing: normal;
          text-transform: none;
          display: inline-block;
          white-space: nowrap;
          word-wrap: normal;
          direction: ltr;
        }
      `}</style>

      {/* TopNavBar */}
      <nav
        style={{
          backgroundColor: "rgba(255,248,239,0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(130,116,115,0.2)",
          position: "sticky",
          top: 0,
          zIndex: 50,
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            padding: "16px 40px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <button
            onClick={() => router.push("/")}
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "28px",
              color: "#7b5455",
              fontStyle: "italic",
              fontWeight: 700,
              background: "none",
              border: "none",
              cursor: "pointer",
              letterSpacing: "-0.02em",
            }}
          >
            L&apos;Artiste Pâtisserie
          </button>

          <div style={{ display: "flex", gap: "32px", alignItems: "center" }} className="hidden md:flex">
            {[
              { label: "Signature Cakes", active: true, action: () => router.push("/shop") },
              { label: "Custom Orders", active: false, action: () => router.push("/shop") },
              { label: "The Bakery", active: false, action: () => router.push("/") },
              { label: "Gifting", active: false, action: () => router.push("/shop") },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: item.active ? "#7b5455" : "#504444",
                  borderBottom: item.active ? "2px solid #7b5455" : "2px solid transparent",
                  paddingBottom: "4px",
                  background: "none",
                  border: "none",
                  borderBottomWidth: "2px",
                  borderBottomStyle: "solid",
                  borderBottomColor: item.active ? "#7b5455" : "transparent",
                  cursor: "pointer",
                  transition: "color 0.3s ease",
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "#7b5455" }}>
            <button
              aria-label="Search"
              style={{ background: "none", border: "none", cursor: "pointer", color: "#7b5455", padding: "4px" }}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0", fontSize: "24px" }}>
                search
              </span>
            </button>
            <button
              aria-label="Shopping Bag"
              onClick={() => router.push("/checkout")}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#7b5455", padding: "4px", position: "relative" }}
            >
              <span
                className={`material-symbols-outlined ${cartBounce ? "cart-bounce" : ""}`}
                style={{ fontVariationSettings: "'FILL' 0", fontSize: "24px" }}
              >
                shopping_bag
              </span>
              {totalItems > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-4px",
                    right: "-4px",
                    background: "#7b5455",
                    color: "#fff",
                    borderRadius: "999px",
                    width: "18px",
                    height: "18px",
                    fontSize: "10px",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Canvas */}
      <main
        style={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          width: "100%",
          padding: "64px 40px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Header Section */}
        <header style={{ marginBottom: "64px", textAlign: "center", maxWidth: "672px", margin: "0 auto 64px" }}>
          <h1
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "48px",
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
              fontWeight: 700,
              color: "#7b5455",
              marginBottom: "24px",
            }}
          >
            The Signature Collection
          </h1>
          <p
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: "18px",
              lineHeight: "1.6",
              fontWeight: 400,
              color: "#504444",
            }}
          >
            Explore our curated selection of artisanal masterpieces, meticulously crafted to elevate your celebrations. Each creation is a testament to culinary artistry.
          </p>
        </header>

        {/* Mobile Filter Toggle */}
        <div className="md:hidden" style={{ marginBottom: "16px" }}>
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(212,194,194,0.3)",
              borderRadius: "8px",
              padding: "10px 16px",
              fontFamily: "Montserrat, sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              color: "#7b5455",
              cursor: "pointer",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "18px", fontVariationSettings: "'FILL' 0" }}>
              tune
            </span>
            Filters
          </button>
        </div>

        {/* Layout Container */}
        <div style={{ display: "flex", flexDirection: "row", gap: "24px", alignItems: "flex-start" }}>
          {/* Sidebar Filters */}
          <aside
            className={`glass-panel luxury-shadow ${mobileFiltersOpen ? "block" : "hidden md:block"}`}
            style={{
              width: "256px",
              flexShrink: 0,
              borderRadius: "12px",
              padding: "24px",
              position: "sticky",
              top: "128px",
            }}
          >
            {/* Flavors */}
            <div style={{ marginBottom: "32px" }}>
              <button
                onClick={() => setFlavorsOpen(!flavorsOpen)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#7b5455",
                  marginBottom: "16px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Flavors
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>
                  {flavorsOpen ? "expand_less" : "expand_more"}
                </span>
              </button>
              {flavorsOpen && (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {flavorFilters.map((flavor) => (
                    <label
                      key={flavor}
                      style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}
                    >
                      <input
                        type="checkbox"
                        checked={activeFlavor === flavor}
                        onChange={() => setActiveFlavor(activeFlavor === flavor ? "All" : flavor)}
                        style={{ width: "16px", height: "16px", accentColor: "#7b5455" }}
                      />
                      <span
                        style={{
                          fontFamily: "Montserrat, sans-serif",
                          fontSize: "16px",
                          lineHeight: "1.6",
                          fontWeight: 400,
                          color: activeFlavor === flavor ? "#7b5455" : "#1e1b13",
                          transition: "color 0.2s",
                        }}
                      >
                        {flavor}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <hr className="gold-divider" style={{ marginBottom: "32px", borderWidth: "1px" }} />

            {/* Occasions */}
            <div>
              <button
                onClick={() => setOccasionsOpen(!occasionsOpen)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#7b5455",
                  marginBottom: "16px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Occasions
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>
                  {occasionsOpen ? "expand_less" : "expand_more"}
                </span>
              </button>
              {occasionsOpen && (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {occasionFilters.map((occ) => (
                    <label
                      key={occ}
                      style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}
                    >
                      <input
                        type="checkbox"
                        checked={activeOccasion === occ}
                        onChange={() => setActiveOccasion(activeOccasion === occ ? "All" : occ)}
                        style={{ width: "16px", height: "16px", accentColor: "#7b5455" }}
                      />
                      <span
                        style={{
                          fontFamily: "Montserrat, sans-serif",
                          fontSize: "16px",
                          lineHeight: "1.6",
                          fontWeight: 400,
                          color: activeOccasion === occ ? "#7b5455" : "#1e1b13",
                          transition: "color 0.2s",
                        }}
                      >
                        {occ}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* Product Grid */}
          <div style={{ flexGrow: 1 }}>
            {/* Active Filter Chips */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
              {flavorFilters.slice(1).map((flavor) => (
                <button
                  key={flavor}
                  className={`filter-chip ${activeFlavor === flavor ? "active" : ""}`}
                  onClick={() => setActiveFlavor(activeFlavor === flavor ? "All" : flavor)}
                >
                  {flavor}
                </button>
              ))}
            </div>

            <div
              ref={gridRef}
              className={`cards-reveal ${cardsVisible ? "visible" : ""}`}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "32px",
              }}
            >
              {filteredProducts.length === 0 ? (
                <div
                  style={{
                    gridColumn: "1 / -1",
                    textAlign: "center",
                    padding: "80px 40px",
                    color: "#504444",
                    fontFamily: "Montserrat, sans-serif",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "64px", color: "#d4c2c2", display: "block", marginBottom: "16px" }}>
                    bakery_dining
                  </span>
                  <p style={{ fontSize: "18px", fontWeight: 500 }}>No cakes found for this selection.</p>
                  <button
                    onClick={() => { setActiveFlavor("All"); setActiveOccasion("All"); }}
                    style={{
                      marginTop: "16px",
                      padding: "10px 24px",
                      background: "#7b5455",
                      color: "#fff",
                      border: "none",
                      borderRadius: "999px",
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                filteredProducts.map((product, index) => (
                  <article
                    key={product.id}
                    className="card-hover luxury-shadow"
                    style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "12px",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      animationDelay: `${index * 0.08}s`,
                    }}
                  >
                    {/* Image */}
                    <div
                      style={{
                        position: "relative",
                        height: "288px",
                        overflow: "hidden",
                        backgroundColor: "#f5edde",
                        cursor: "pointer",
                      }}
                      onClick={() => router.push("/product")}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="img-zoom"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                      {/* Badge */}
                      <div
                        style={{
                          position: "absolute",
                          top: "16px",
                          left: "16px",
                          backdropFilter: "blur(8px)",
                          padding: "4px 12px",
                          borderRadius: "999px",
                          border: `1px solid ${getBadgeStyle(product.badgeColor).borderColor}`,
                          background: getBadgeStyle(product.badgeColor).background,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: "10px",
                            fontWeight: 600,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: getBadgeStyle(product.badgeColor).color,
                          }}
                        >
                          {product.badge}
                        </span>
                      </div>
                      {/* Quick View overlay */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: "rgba(30,27,19,0)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "background 0.3s ease",
                        }}
                        className="quick-view-overlay"
                      />
                    </div>

                    {/* Content */}
                    <div
                      style={{
                        padding: "24px",
                        display: "flex",
                        flexDirection: "column",
                        flexGrow: 1,
                      }}
                    >
                      <h2
                        style={{
                          fontFamily: "Playfair Display, serif",
                          fontSize: "24px",
                          lineHeight: "1.4",
                          fontWeight: 600,
                          color: "#1e1b13",
                          marginBottom: "8px",
                        }}
                      >
                        {product.name}
                      </h2>
                      <p
                        style={{
                          fontFamily: "Montserrat, sans-serif",
                          fontSize: "16px",
                          lineHeight: "1.6",
                          fontWeight: 400,
                          color: "#504444",
                          marginBottom: "24px",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical" as const,
                          overflow: "hidden",
                        }}
                      >
                        {product.description}
                      </p>

                      {/* Footer */}
                      <div
                        style={{
                          marginTop: "auto",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          paddingTop: "16px",
                          borderTop: "1px solid rgba(212,175,55,0.2)",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: "20px",
                            lineHeight: "1",
                            letterSpacing: "0.05em",
                            fontWeight: 500,
                            color: "#7b5455",
                          }}
                        >
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>

                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            onClick={() => router.push("/product")}
                            style={{
                              padding: "8px 12px",
                              borderRadius: "999px",
                              background: "transparent",
                              border: "1.5px solid rgba(123,84,85,0.3)",
                              color: "#7b5455",
                              fontFamily: "Montserrat, sans-serif",
                              fontSize: "12px",
                              fontWeight: 600,
                              letterSpacing: "0.08em",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                            }}
                          >
                            Details
                          </button>
                          <button
                            className="btn-lift"
                            onClick={() => handleAddToCart(product)}
                            style={{
                              width: "40px",
                              height: "40px",
                              borderRadius: "999px",
                              background: addedItems[product.id] ? "#53652e" : "#f4c2c2",
                              color: addedItems[product.id] ? "#ffffff" : "#613d3e",
                              border: "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              transition: "background 0.3s ease, color 0.3s ease, transform 0.2s ease",
                            }}
                            aria-label="Add to cart"
                          >
                            <span
                              className="material-symbols-outlined"
                              style={{ fontSize: "20px", fontVariationSettings: "'FILL' 0" }}
                            >
                              {addedItems[product.id] ? "check" : "add"}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#343026",
          color: "#f8f0e1",
          padding: "48px 40px",
          marginTop: "80px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: "24px",
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: "24px",
                  fontWeight: 700,
                  fontStyle: "italic",
                  color: "#ecbaba",
                  marginBottom: "12px",
                }}
              >
                L&apos;Artiste Pâtisserie
              </h3>
              <p
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "14px",
                  color: "rgba(248,240,225,0.7)",
                  maxWidth: "280px",
                  lineHeight: "1.6",
                }}
              >
                Crafting extraordinary cake experiences, one masterpiece at a time.
              </p>
            </div>
            <div style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
              {[
                { title: "Explore", links: ["Signature Cakes", "Custom Orders", "Gifting", "Seasonal"] },
                { title: "Visit Us", links: ["Mumbai, Maharashtra", "Open Tue-Sun", "10am – 7pm", "Call: +91 98765 43210"] },
              ].map((col) => (
                <div key={col.title}>
                  <h4
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#ecbaba",
                      marginBottom: "16px",
                    }}
                  >
                    {col.title}
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                    {col.links.map((link) => (
                      <li key={link}>
                        <span
                          style={{
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: "14px",
                            color: "rgba(248,240,225,0.7)",
                            cursor: "pointer",
                            transition: "color 0.2s",
                          }}
                        >
                          {link}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <hr style={{ borderColor: "rgba(248,240,225,0.1)", borderWidth: "1px" }} />
          <p
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: "12px",
              color: "rgba(248,240,225,0.4)",
              textAlign: "center",
            }}
          >
            © {new Date().getFullYear()} L&apos;Artiste Pâtisserie. All rights reserved. Prices in Indian Rupees (₹).
          </p>
        </div>
      </footer>
    </div>
  );
}