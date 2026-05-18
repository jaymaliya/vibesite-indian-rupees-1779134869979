"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Montserrat:wght@400;500;600&display=swap');

        .footer-root {
          background: #2a1f1f;
          color: #f8f0e1;
          font-family: 'Montserrat', sans-serif;
          margin-top: auto;
        }

        .footer-top {
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 40px 48px;
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1.6fr;
          gap: 48px;
        }

        .footer-brand-col {}

        .footer-logo {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 700;
          font-style: italic;
          color: #ecbaba;
          margin-bottom: 16px;
          display: block;
          letter-spacing: -0.01em;
        }

        .footer-tagline {
          font-size: 13px;
          font-weight: 400;
          color: rgba(248, 240, 225, 0.65);
          line-height: 1.7;
          margin-bottom: 24px;
          max-width: 260px;
        }

        .footer-social-row {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .footer-social-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(236, 186, 186, 0.1);
          border: 1px solid rgba(236, 186, 186, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
          font-size: 16px;
          text-decoration: none;
          color: #ecbaba;
        }

        .footer-social-btn:hover {
          background: rgba(236, 186, 186, 0.2);
          border-color: rgba(236, 186, 186, 0.4);
          transform: translateY(-2px);
        }

        .footer-col-title {
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #ecbaba;
          margin-bottom: 20px;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-link {
          font-size: 13px;
          font-weight: 400;
          color: rgba(248, 240, 225, 0.65);
          cursor: pointer;
          background: none;
          border: none;
          text-align: left;
          padding: 0;
          transition: color 0.2s;
          font-family: 'Montserrat', sans-serif;
          text-decoration: none;
          display: inline-block;
        }

        .footer-link:hover {
          color: #ecbaba;
        }

        .footer-contact-item {
          font-size: 13px;
          font-weight: 400;
          color: rgba(248, 240, 225, 0.65);
          line-height: 1.6;
          margin-bottom: 10px;
        }

        .footer-contact-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(236, 186, 186, 0.6);
          display: block;
          margin-bottom: 2px;
        }

        .footer-newsletter-col {}

        .footer-newsletter-desc {
          font-size: 13px;
          font-weight: 400;
          color: rgba(248, 240, 225, 0.65);
          line-height: 1.65;
          margin-bottom: 20px;
        }

        .footer-newsletter-form {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-email-input {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(236, 186, 186, 0.2);
          border-radius: 4px;
          padding: 11px 14px;
          font-family: 'Montserrat', sans-serif;
          font-size: 13px;
          color: #f8f0e1;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          width: 100%;
          box-sizing: border-box;
        }

        .footer-email-input::placeholder {
          color: rgba(248, 240, 225, 0.35);
        }

        .footer-email-input:focus {
          border-color: rgba(236, 186, 186, 0.5);
          background: rgba(255, 255, 255, 0.09);
        }

        .footer-subscribe-btn {
          background: #7b5455;
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border: none;
          border-radius: 4px;
          padding: 12px 20px;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          width: 100%;
        }

        .footer-subscribe-btn:hover {
          background: #613d3e;
          transform: translateY(-1px);
        }

        .footer-subscribed-msg {
          font-size: 12px;
          color: #bace8c;
          font-weight: 500;
          letter-spacing: 0.04em;
        }

        .footer-divider {
          border: none;
          border-top: 1px solid rgba(236, 186, 186, 0.1);
          margin: 0;
        }

        .footer-bottom {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .footer-copyright {
          font-size: 12px;
          color: rgba(248, 240, 225, 0.4);
          font-family: 'Montserrat', sans-serif;
          font-weight: 400;
        }

        .footer-bottom-links {
          display: flex;
          gap: 20px;
        }

        .footer-bottom-link {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.06em;
          color: rgba(248, 240, 225, 0.4);
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
          font-family: 'Montserrat', sans-serif;
          transition: color 0.2s;
          text-decoration: none;
        }

        .footer-bottom-link:hover {
          color: rgba(236, 186, 186, 0.7);
        }

        .footer-made-with {
          font-size: 11px;
          color: rgba(248, 240, 225, 0.3);
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .footer-heart {
          color: #ecbaba;
          font-size: 12px;
        }

        @media (max-width: 900px) {
          .footer-top {
            grid-template-columns: 1fr 1fr;
            gap: 36px;
            padding: 48px 24px 36px;
          }
          .footer-brand-col {
            grid-column: 1 / -1;
          }
          .footer-newsletter-col {
            grid-column: 1 / -1;
          }
          .footer-bottom {
            padding: 18px 24px;
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
        }

        @media (max-width: 560px) {
          .footer-top {
            grid-template-columns: 1fr;
            padding: 40px 20px 28px;
          }
          .footer-brand-col {
            grid-column: auto;
          }
          .footer-newsletter-col {
            grid-column: auto;
          }
          .footer-bottom {
            padding: 16px 20px;
          }
          .footer-bottom-links {
            flex-wrap: wrap;
            gap: 12px;
          }
        }
      `}</style>

      <footer className="footer-root">
        <div className="footer-top">

          {/* Brand Column */}
          <div className="footer-brand-col">
            <span className="footer-logo">L&apos;Artiste Pâtisserie</span>
            <p className="footer-tagline">
              Handcrafted with love in India. Each cake is a canvas — painted with the finest ingredients and artistry for your most cherished moments.
            </p>
            <div className="footer-social-row">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              {/* Twitter/X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Twitter"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              {/* WhatsApp */}
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="WhatsApp"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              {/* Pinterest */}
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Pinterest"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="footer-col-title">Quick Links</p>
            <div className="footer-links">
              {[
                { label: "Home", path: "/" },
                { label: "Shop All Cakes", path: "/shop" },
                { label: "Signature Cakes", path: "/shop?category=signature" },
                { label: "Custom Orders", path: "/shop?category=custom" },
                { label: "Gifting", path: "/shop?category=gifting" },
              ].map((link) => (
                <button
                  key={link.label}
                  className="footer-link"
                  onClick={() => router.push(link.path)}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="footer-col-title">Contact</p>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Phone</span>
              +91 99999 99999
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Email</span>
              hello@lartiste.in
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Hours</span>
              Mon–Sat, 9am – 7pm
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Location</span>
              Mumbai, Maharashtra
            </div>
            <button
              className="footer-link"
              onClick={() => router.push("/contact")}
              style={{ marginTop: "12px", color: "#ecbaba", fontWeight: 500 }}
            >
              Get in Touch →
            </button>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter-col">
            <p className="footer-col-title">Sweet Updates</p>
            <p className="footer-newsletter-desc">
              Subscribe for new flavours, seasonal collections, and exclusive offers — delivered fresh to your inbox.
            </p>
            {subscribed ? (
              <p className="footer-subscribed-msg">
                ✓ You&apos;re on the list! Expect sweet things.
              </p>
            ) : (
              <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  className="footer-email-input"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="footer-subscribe-btn">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} L&apos;Artiste Pâtisserie. All rights reserved. Prices in Indian Rupees (₹).
          </p>
          <div className="footer-bottom-links">
            <button className="footer-bottom-link" onClick={() => router.push("/privacy")}>
              Privacy Policy
            </button>
            <button className="footer-bottom-link" onClick={() => router.push("/terms")}>
              Terms of Service
            </button>
            <button className="footer-bottom-link" onClick={() => router.push("/shipping")}>
              Shipping Policy
            </button>
          </div>
          <span className="footer-made-with">
            Made with <span className="footer-heart">♥</span> in India
          </span>
        </div>
      </footer>
    </>
  );
}