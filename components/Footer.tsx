"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer
      style={{
        backgroundColor: "#FAF5EC",
        borderTop: "1px solid rgba(139,107,74,0.18)",
        fontFamily: "'Nunito Sans', sans-serif",
        paddingTop: "96px",
        paddingBottom: "48px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Main grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "48px",
            marginBottom: "64px",
          }}
        >
          {/* Brand column */}
          <div>
            <img
              src="/logo.png"
              alt="ZEPPOLI BAKERS logo"
              style={{ height: "32px", objectFit: "contain", opacity: 0.85, marginBottom: "16px", display: "block" }}
            />
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.7,
                color: "#B09A82",
                maxWidth: "260px",
                marginBottom: "24px",
              }}
            >
              Handcrafted cakes for every occasion. Made with love, baked fresh in India — right to your doorstep.
            </p>
            {/* Social icons */}
            <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow ZEPPOLI BAKERS on Instagram"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "40px",
                  height: "40px",
                  borderRadius: "12px",
                  backgroundColor: "rgba(139,107,74,0.10)",
                  transition: "background-color 0.25s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#C58B4A";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(139,107,74,0.10)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline = "2px solid #C58B4A";
                  (e.currentTarget as HTMLAnchorElement).style.outlineOffset = "2px";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline = "none";
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8B6B4A"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="#8B6B4A" stroke="none" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow ZEPPOLI BAKERS on Twitter"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "40px",
                  height: "40px",
                  borderRadius: "12px",
                  backgroundColor: "rgba(139,107,74,0.10)",
                  transition: "background-color 0.25s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#C58B4A";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(139,107,74,0.10)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline = "2px solid #C58B4A";
                  (e.currentTarget as HTMLAnchorElement).style.outlineOffset = "2px";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline = "none";
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8B6B4A"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 4l16 16M4 20L20 4" />
                  <path d="M20 4h-5l-4 5-4-5H2l7 9-7 7h5l4-5 4 5h5l-7-9 7-7z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with ZEPPOLI BAKERS on WhatsApp"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "40px",
                  height: "40px",
                  borderRadius: "12px",
                  backgroundColor: "rgba(139,107,74,0.10)",
                  transition: "background-color 0.25s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#C58B4A";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(139,107,74,0.10)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline = "2px solid #C58B4A";
                  (e.currentTarget as HTMLAnchorElement).style.outlineOffset = "2px";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.outline = "none";
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8B6B4A"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "20px",
                fontWeight: 600,
                color: "#1A1A1A",
                marginBottom: "20px",
                letterSpacing: "-0.01em",
              }}
            >
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { label: "Home", action: () => router.push("/") },
                  { label: "Shop", action: () => router.push("/shop") },
                  { label: "Custom Orders", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
                  { label: "About Us", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
                  { label: "Contact", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={link.action}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "14px",
                        color: "#B09A82",
                        fontFamily: "'Nunito Sans', sans-serif",
                        fontWeight: 400,
                        padding: "0",
                        textAlign: "left",
                        transition: "color 0.25s cubic-bezier(0.4,0,0.2,1)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color = "#C58B4A";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color = "#B09A82";
                      }}
                      onFocus={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.outline = "2px solid #C58B4A";
                        (e.currentTarget as HTMLButtonElement).style.outlineOffset = "3px";
                        (e.currentTarget as HTMLButtonElement).style.borderRadius = "4px";
                      }}
                      onBlur={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.outline = "none";
                      }}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Trust Signals */}
          <div>
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "20px",
                fontWeight: 600,
                color: "#1A1A1A",
                marginBottom: "20px",
                letterSpacing: "-0.01em",
              }}
            >
              Why Choose Us
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                ), text: "100% Fresh Ingredients" },
                { icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                ), text: "On-time Delivery" },
                { icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                ), text: "Free Delivery above ₹999" },
                { icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                ), text: "4.9 ★ Rated by 1200+ Customers" },
                { icon: (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                ), text: "Proudly Made in India" },
              ].map((item, idx) => (
                <li
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontSize: "14px",
                    color: "#B09A82",
                    lineHeight: 1.5,
                  }}
                >
                  {item.icon}
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "20px",
                fontWeight: 600,
                color: "#1A1A1A",
                marginBottom: "8px",
                letterSpacing: "-0.01em",
              }}
            >
              Stay Sweet
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "#B09A82",
                lineHeight: 1.6,
                marginBottom: "20px",
              }}
            >
              Get seasonal offers, new flavours, and cake inspo straight to your inbox.
            </p>
            {subscribed ? (
              <div
                style={{
                  backgroundColor: "rgba(139,107,74,0.10)",
                  borderRadius: "12px",
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
                role="status"
                aria-live="polite"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8B6B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                <span style={{ fontSize: "14px", color: "#8B6B4A", fontWeight: 500 }}>
                  You&apos;re on the list! Check your inbox.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                style={{ display: "flex", flexDirection: "column", gap: "12px" }}
              >
                <label htmlFor="footer-newsletter-email" style={{ display: "none" }}>
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  placeholder="your@email.com"
                  required
                  autoComplete="email"
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: "12px",
                    border: emailFocused
                      ? "1.5px solid #C58B4A"
                      : "1.5px solid rgba(139,107,74,0.25)",
                    backgroundColor: "#FAF5EC",
                    fontSize: "14px",
                    color: "#1A1A1A",
                    fontFamily: "'Nunito Sans', sans-serif",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.25s cubic-bezier(0.4,0,0.2,1)",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: "12px",
                    border: "none",
                    backgroundColor: "#8B6B4A",
                    color: "#FAF5EC",
                    fontSize: "14px",
                    fontWeight: 600,
                    fontFamily: "'Nunito Sans', sans-serif",
                    cursor: "pointer",
                    letterSpacing: "0.04em",
                    transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), background-color 0.25s cubic-bezier(0.4,0,0.2,1)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#C58B4A";
                    (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#8B6B4A";
                    (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                  }}
                  onMouseDown={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
                  }}
                  onMouseUp={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline = "2px solid #C58B4A";
                    (e.currentTarget as HTMLButtonElement).style.outlineOffset = "2px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline = "none";
                  }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            backgroundColor: "rgba(139,107,74,0.18)",
            marginBottom: "32px",
          }}
        />

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              color: "#B09A82",
              fontFamily: "'Nunito Sans', sans-serif",
              margin: 0,
            }}
          >
            &copy; {new Date().getFullYear()} ZEPPOLI BAKERS. All rights reserved.
          </p>
          <p
            style={{
              fontSize: "13px",
              color: "#B09A82",
              fontFamily: "'Nunito Sans', sans-serif",
              margin: 0,
            }}
          >
            Made with love in India &nbsp;·&nbsp; Payments via Razorpay
          </p>
          <div style={{ display: "flex", gap: "24px" }}>
            {[
              { label: "Privacy Policy", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
              { label: "Terms of Service", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
              { label: "Refund Policy", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
            ].map((link) => (
              <button
                key={link.label}
                onClick={link.action}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "13px",
                  color: "#B09A82",
                  fontFamily: "'Nunito Sans', sans-serif",
                  padding: 0,
                  transition: "color 0.25s cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#C58B4A";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#B09A82";
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.outline = "2px solid #C58B4A";
                  (e.currentTarget as HTMLButtonElement).style.outlineOffset = "3px";
                  (e.currentTarget as HTMLButtonElement).style.borderRadius = "3px";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.outline = "none";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}