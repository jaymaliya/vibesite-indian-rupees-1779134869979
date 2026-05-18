"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "../../components/CartContext"

const product = {
  id: "cake-001",
  name: "Rose Petal Dream Cake",
  subtitle: "Artisanal Layered Sponge with Rosewater Buttercream",
  price: 1899,
  originalPrice: 2499,
  description:
    "A masterpiece of flavour and artistry — our Rose Petal Dream Cake is crafted with layers of vanilla sponge soaked in rosewater syrup, filled with silky rosewater buttercream, and adorned with hand-pressed edible rose petals. Each cake is baked fresh to order, using only the finest ingredients sourced locally.",
  images: [
    "https://images.unsplash.com/photo-1562440499-64916a2b4c55?w=800&q=80",
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800&q=80",
    "https://images.unsplash.com/photo-1558636508-e0969431e371?w=800&q=80",
  ],
  colors: [
    { name: "Blush Pink", hex: "#f4a7b9" },
    { name: "Ivory White", hex: "#fdf6ec" },
    { name: "Dusty Rose", hex: "#c8848f" },
    { name: "Sage Green", hex: "#8aad87" },
  ],
  tags: ["Eggless Available", "Customisable", "Serves 8–10"],
}

const reviews = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    date: "12 Jan 2025",
    text: "Absolutely stunning cake! The rose flavour was delicate and the layers were perfectly moist. Everyone at the birthday party was in awe. Will definitely order again.",
    avatar: "PS",
  },
  {
    name: "Rohan Mehta",
    location: "Delhi",
    rating: 5,
    date: "3 Feb 2025",
    text: "Ordered for my wife's anniversary and she was speechless. The presentation was exquisite and the taste even better. True artisan quality.",
    avatar: "RM",
  },
  {
    name: "Ananya Krishnan",
    location: "Bangalore",
    rating: 4,
    date: "28 Jan 2025",
    text: "Beautiful cake and excellent flavour. Delivery was prompt and the packaging kept everything perfect. The rose petal decorations were gorgeous.",
    avatar: "AK",
  },
]

declare global {
  interface Window {
    Razorpay: any
  }
}

export default function ProductPage() {
  const router = useRouter()
  const { addItem } = useCart()

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.async = true
    document.body.appendChild(script)
    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      color: product.colors[selectedColor].name,
      image: product.images[0],
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleBuyNow = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      color: product.colors[selectedColor].name,
      image: product.images[0],
    })

    const options = {
      key: "rzp_test_",
      amount: product.price * quantity * 100,
      currency: "INR",
      name: "Indian Rupees Cakes",
      description: product.name,
      image: product.images[0],
      handler: function () {
        router.push("/checkout")
      },
      prefill: {
        name: "",
        email: "",
        contact: "",
      },
      theme: {
        color: "#7b5455",
      },
    }

    if (window.Razorpay) {
      const rzp = new window.Razorpay(options)
      rzp.open()
    } else {
      router.push("/checkout")
    }
  }

  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        style={{
          color: i < rating ? "#735c00" : "#d1c4c4",
          fontSize: "18px",
        }}
      >
        ★
      </span>
    ))

  return (
    <div
      style={{
        backgroundColor: "#fff8ef",
        minHeight: "100vh",
        fontFamily: "'Montserrat', sans-serif",
        color: "#1e1b13",
      }}
    >
      {/* NAV */}
      <nav
        style={{
          backgroundColor: "#fff8ef",
          borderBottom: "1px solid #e9e2d3",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "64px",
          }}
        >
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Playfair Display', serif",
              fontSize: "22px",
              fontWeight: 700,
              color: "#7b5455",
              letterSpacing: "0.02em",
            }}
          >
            Indian Rupees
          </button>
          <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
            <button
              onClick={() => router.push("/")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 500,
                color: "#504444",
                letterSpacing: "0.05em",
              }}
            >
              Home
            </button>
            <button
              onClick={() => router.push("/shop")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 500,
                color: "#504444",
                letterSpacing: "0.05em",
              }}
            >
              Shop
            </button>
            <button
              onClick={() => router.push("/checkout")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px 20px",
                backgroundColor: "#7b5455",
                color: "#fff",
                borderRadius: "4px",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.08em",
              }}
            >
              Checkout
            </button>
          </div>
        </div>
      </nav>

      {/* BREADCRUMB */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          gap: "8px",
          alignItems: "center",
          fontSize: "13px",
          color: "#504444",
        }}
      >
        <button
          onClick={() => router.push("/")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#7b5455",
            fontSize: "13px",
          }}
        >
          Home
        </button>
        <span style={{ color: "#827473" }}>/</span>
        <button
          onClick={() => router.push("/shop")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#7b5455",
            fontSize: "13px",
          }}
        >
          Shop
        </button>
        <span style={{ color: "#827473" }}>/</span>
        <span style={{ color: "#504444" }}>{product.name}</span>
      </div>

      {/* PRODUCT SECTION */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "16px 24px 64px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "56px",
          alignItems: "start",
        }}
      >
        {/* LEFT: GALLERY */}
        <div>
          {/* Main Image */}
          <div
            style={{
              borderRadius: "12px",
              overflow: "hidden",
              marginBottom: "16px",
              backgroundColor: "#efe7d9",
              aspectRatio: "1 / 1",
            }}
          >
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          {/* Thumbnails */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "10px",
            }}
          >
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                style={{
                  border:
                    selectedImage === idx
                      ? "2px solid #7b5455"
                      : "2px solid transparent",
                  borderRadius: "8px",
                  overflow: "hidden",
                  cursor: "pointer",
                  padding: 0,
                  aspectRatio: "1 / 1",
                  backgroundColor: "#efe7d9",
                  transition: "border-color 0.2s",
                  outline: "none",
                }}
              >
                <img
                  src={img}
                  alt={`View ${idx + 1}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    opacity: selectedImage === idx ? 1 : 0.75,
                    transition: "opacity 0.2s",
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: PRODUCT INFO */}
        <div style={{ paddingTop: "8px" }}>
          {/* Tags */}
          <div
            style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}
          >
            {product.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "4px 12px",
                  backgroundColor: "#c1d693",
                  color: "#3c4c18",
                  borderRadius: "999px",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Name */}
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(26px, 4vw, 38px)",
              fontWeight: 700,
              color: "#2f1314",
              lineHeight: 1.2,
              marginBottom: "8px",
            }}
          >
            {product.name}
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "#735c00",
              fontWeight: 500,
              marginBottom: "20px",
              fontStyle: "italic",
            }}
          >
            {product.subtitle}
          </p>

          {/* Price */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "34px",
                fontWeight: 700,
                color: "#7b5455",
              }}
            >
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            <span
              style={{
                fontSize: "20px",
                color: "#827473",
                textDecoration: "line-through",
              }}
            >
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
            <span
              style={{
                padding: "4px 10px",
                backgroundColor: "#fce8ea",
                color: "#ba1a1a",
                borderRadius: "4px",
                fontSize: "12px",
                fontWeight: 700,
              }}
            >
              {Math.round(
                ((product.originalPrice - product.price) / product.originalPrice) * 100
              )}
              % OFF
            </span>
          </div>

          {/* Description */}
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.8,
              color: "#504444",
              marginBottom: "28px",
            }}
          >
            {product.description}
          </p>

          {/* Divider */}
          <hr
            style={{ border: "none", borderTop: "1px solid #e9e2d3", marginBottom: "24px" }}
          />

          {/* Colour Swatches */}
          <div style={{ marginBottom: "24px" }}>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#504444",
                marginBottom: "12px",
              }}
            >
              Colour:{" "}
              <span style={{ color: "#1e1b13", fontWeight: 700 }}>
                {product.colors[selectedColor].name}
              </span>
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              {product.colors.map((color, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColor(idx)}
                  title={color.name}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    backgroundColor: color.hex,
                    border:
                      selectedColor === idx
                        ? "3px solid #7b5455"
                        : "2px solid #d1c4c4",
                    cursor: "pointer",
                    outline: "none",
                    boxShadow:
                      selectedColor === idx
                        ? "0 0 0 2px #fff8ef, 0 0 0 4px #7b5455"
                        : "none",
                    transition: "box-shadow 0.2s, border 0.2s",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div style={{ marginBottom: "28px" }}>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#504444",
                marginBottom: "12px",
              }}
            >
              Quantity
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                border: "1px solid #d1c4c4",
                borderRadius: "6px",
                overflow: "hidden",
              }}
            >
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={{
                  width: "44px",
                  height: "44px",
                  background: "#fbf3e4",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "20px",
                  color: "#7b5455",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                −
              </button>
              <span
                style={{
                  width: "52px",
                  height: "44px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#1e1b13",
                  backgroundColor: "#fff",
                  borderLeft: "1px solid #d1c4c4",
                  borderRight: "1px solid #d1c4c4",
                }}
              >
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                style={{
                  width: "44px",
                  height: "44px",
                  background: "#fbf3e4",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "20px",
                  color: "#7b5455",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              onClick={handleAddToCart}
              style={{
                flex: 1,
                minWidth: "160px",
                padding: "14px 24px",
                backgroundColor: addedToCart ? "#53652e" : "transparent",
                border: "2px solid #7b5455",
                color: addedToCart ? "#fff" : "#7b5455",
                borderRadius: "6px",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                cursor: "pointer",
                transition: "all 0.25s",
                textTransform: "uppercase",
              }}
            >
              {addedToCart ? "✓ Added!" : "Add to Cart"}
            </button>
            <button
              onClick={handleBuyNow}
              style={{
                flex: 1,
                minWidth: "160px",
                padding: "14px 24px",
                backgroundColor: "#7b5455",
                border: "2px solid #7b5455",
                color: "#fff",
                borderRadius: "6px",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                cursor: "pointer",
                transition: "background 0.2s",
                textTransform: "uppercase",
              }}
            >
              Buy Now
            </button>
          </div>

          {/* Trust badges */}
          <div
            style={{
              marginTop: "24px",
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            {[
              { icon: "🚚", text: "Free delivery above ₹1,500" },
              { icon: "🎂", text: "Baked fresh to order" },
              { icon: "✨", text: "100% natural ingredients" },
            ].map((badge) => (
              <div
                key={badge.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  color: "#504444",
                  fontWeight: 500,
                }}
              >
                <span style={{ fontSize: "18px" }}>{badge.icon}</span>
                {badge.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* REVIEWS SECTION */}
      <div
        style={{
          backgroundColor: "#fbf3e4",
          borderTop: "1px solid #e9e2d3",
          borderBottom: "1px solid #e9e2d3",
          padding: "64px 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <p
              style={{
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#735c00",
                marginBottom: "12px",
              }}
            >
              Customer Love
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 700,
                color: "#2f1314",
                marginBottom: "12px",
              }}
            >
              What Our Customers Say
            </h2>
            <div style={{ display: "flex", justifyContent: "center", gap: "4px" }}>
              {renderStars(5)}
              <span
                style={{
                  marginLeft: "8px",
                  fontSize: "14px",
                  color: "#504444",
                  fontWeight: 500,
                }}
              >
                4.9 out of 5 (127 reviews)
              </span>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {reviews.map((review, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "12px",
                  padding: "28px",
                  border: "1px solid #e9e2d3",
                  boxShadow: "0 2px 12px rgba(123,84,85,0.06)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    marginBottom: "16px",
                  }}
                >
                  <div
                    style={{
                      width: "46px",
                      height: "46px",
                      borderRadius: "50%",
                      backgroundColor: "#7b5455",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "15px",
                      flexShrink: 0,
                    }}
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <p
                      style={{ fontWeight: 700, fontSize: "15px", color: "#1e1b13" }}
                    >
                      {review.name}
                    </p>
                    <p style={{ fontSize: "12px", color: "#827473" }}>
                      {review.location} · {review.date}
                    </p>
                  </div>
                </div>
                <div style={{ marginBottom: "12px" }}>{renderStars(review.rating)}</div>
                <p
                  style={{
                    fontSize: "14px",
                    lineHeight: 1.75,
                    color: "#504444",
                    fontStyle: "italic",
                  }}
                >
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RELATED / CTA SECTION */}
      <div style={{ padding: "64px 24px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(24px, 3.5vw, 36px)",
              fontWeight: 700,
              color: "#2f1314",
              marginBottom: "16px",
            }}
          >
            Explore More Creations
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "#504444",
              marginBottom: "32px",
              maxWidth: "480px",
              margin: "0 auto 32px",
            }}
          >
            Browse our full collection of handcrafted cakes for every occasion and
            celebration.
          </p>
          <button
            onClick={() => router.push("/shop")}
            style={{
              padding: "14px 40px",
              backgroundColor: "#7b5455",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Shop All Cakes
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <footer
        style={{
          backgroundColor: "#2f1314",
          color: "#f8f0e1",
          textAlign: "center",
          padding: "32px 24px",
        }}
      >
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "20px",
            fontWeight: 700,
            marginBottom: "8px",
            color: "#fff",
          }}
        >
          Indian Rupees
        </p>
        <p style={{ fontSize: "13px", color: "#c8848f", marginBottom: "16px" }}>
          Handcrafted cakes baked with love · Across India
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "24px" }}>
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#f8f0e1",
              fontSize: "13px",
            }}
          >
            Home
          </button>
          <button
            onClick={() => router.push("/shop")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#f8f0e1",
              fontSize: "13px",
            }}
          >
            Shop
          </button>
          <button
            onClick={() => router.push("/checkout")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#f8f0e1",
              fontSize: "13px",
            }}
          >
            Checkout
          </button>
        </div>
        <p style={{ fontSize: "12px", color: "#827473", marginTop: "20px" }}>
          © {new Date().getFullYear()} Indian Rupees. All rights reserved.
        </p>
      </footer>
    </div>
  )
}