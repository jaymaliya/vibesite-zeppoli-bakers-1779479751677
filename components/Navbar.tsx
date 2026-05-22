"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [badgePulse, setBadgePulse] = useState(false);
  const prevTotal = useRef(totalItems);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (totalItems !== prevTotal.current) {
      setBadgePulse(true);
      const t = setTimeout(() => setBadgePulse(false), 600);
      prevTotal.current = totalItems;
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { label: "Shop", action: () => { setMenuOpen(false); router.push("/shop"); } },
    { label: "Custom Orders", action: () => scrollToSection("about") },
    { label: "About", action: () => scrollToSection("about") },
    { label: "Contact", action: () => scrollToSection("about") },
  ];

  const leftLinks = navLinks.slice(0, 2);
  const rightLinks = navLinks.slice(2, 4);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "#FAF5EC",
        boxShadow: scrolled
          ? "0 2px 16px 0 rgba(139,107,74,0.13)"
          : "none",
        transition: "box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
        borderBottom: scrolled ? "1px solid rgba(139,107,74,0.12)" : "1px solid transparent",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
    >
      <nav
        aria-label="Main navigation"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        {/* Left links — desktop only */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            alignItems: "center",
            flex: 1,
          }}
          className="hidden md:flex"
        >
          {leftLinks.map((link) => (
            <button
              key={link.label}
              onClick={link.action}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "15px",
                fontWeight: 500,
                color: "#1A1A1A",
                letterSpacing: "0.01em",
                padding: "4px 0",
                fontFamily: "'Nunito Sans', sans-serif",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#C58B4A";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#1A1A1A";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline = "2px solid #C58B4A";
                (e.currentTarget as HTMLButtonElement).style.outlineOffset = "4px";
                (e.currentTarget as HTMLButtonElement).style.borderRadius = "4px";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline = "none";
              }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Centered Logo */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            alignItems: "center",
          }}
        >
          <img
            src="/logo.png"
            alt="ZEPPOLI BAKERS logo"
            style={{ height: "40px", objectFit: "contain" }}
            onClick={() => router.push("/")}
            className="cursor-pointer"
          />
        </div>

        {/* Right links + Cart — desktop */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            alignItems: "center",
            flex: 1,
            justifyContent: "flex-end",
          }}
          className="hidden md:flex"
        >
          {rightLinks.map((link) => (
            <button
              key={link.label}
              onClick={link.action}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "15px",
                fontWeight: 500,
                color: "#1A1A1A",
                letterSpacing: "0.01em",
                padding: "4px 0",
                fontFamily: "'Nunito Sans', sans-serif",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#C58B4A";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#1A1A1A";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline = "2px solid #C58B4A";
                (e.currentTarget as HTMLButtonElement).style.outlineOffset = "4px";
                (e.currentTarget as HTMLButtonElement).style.borderRadius = "4px";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline = "none";
              }}
            >
              {link.label}
            </button>
          ))}

          {/* Cart button */}
          <button
            onClick={() => router.push("/checkout")}
            aria-label={`Cart — ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "relative",
              padding: "8px",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), background-color 0.25s cubic-bezier(0.4,0,0.2,1)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(139,107,74,0.08)";
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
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
            {/* Cart SVG */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8B6B4A"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {totalItems > 0 && (
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "2px",
                  right: "2px",
                  minWidth: "18px",
                  height: "18px",
                  backgroundColor: "#C58B4A",
                  color: "#FAF5EC",
                  borderRadius: "9999px",
                  fontSize: "10px",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 4px",
                  fontFamily: "'Nunito Sans', sans-serif",
                  transform: badgePulse ? "scale(1.25)" : "scale(1)",
                  transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                  boxShadow: "0 0 0 2px #FAF5EC",
                }}
              >
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Mobile right side: cart + hamburger */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginLeft: "auto",
          }}
          className="flex md:hidden"
        >
          {/* Mobile Cart */}
          <button
            onClick={() => router.push("/checkout")}
            aria-label={`Cart — ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "relative",
              padding: "8px",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onFocus={(e) => {
              (e.currentTarget as HTMLButtonElement).style.outline = "2px solid #C58B4A";
            }}
            onBlur={(e) => {
              (e.currentTarget as HTMLButtonElement).style.outline = "none";
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8B6B4A"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {totalItems > 0 && (
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "2px",
                  right: "2px",
                  minWidth: "18px",
                  height: "18px",
                  backgroundColor: "#C58B4A",
                  color: "#FAF5EC",
                  borderRadius: "9999px",
                  fontSize: "10px",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 4px",
                  fontFamily: "'Nunito Sans', sans-serif",
                  transform: badgePulse ? "scale(1.25)" : "scale(1)",
                  transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                  boxShadow: "0 0 0 2px #FAF5EC",
                }}
              >
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              borderRadius: "8px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "5px",
            }}
            onFocus={(e) => {
              (e.currentTarget as HTMLButtonElement).style.outline = "2px solid #C58B4A";
            }}
            onBlur={(e) => {
              (e.currentTarget as HTMLButtonElement).style.outline = "none";
            }}
          >
            <span
              style={{
                display: "block",
                width: "22px",
                height: "2px",
                backgroundColor: "#1A1A1A",
                borderRadius: "2px",
                transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none",
                transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
            />
            <span
              style={{
                display: "block",
                width: "22px",
                height: "2px",
                backgroundColor: "#1A1A1A",
                borderRadius: "2px",
                opacity: menuOpen ? 0 : 1,
                transition: "opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
            />
            <span
              style={{
                display: "block",
                width: "22px",
                height: "2px",
                backgroundColor: "#1A1A1A",
                borderRadius: "2px",
                transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none",
                transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile full-overlay menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        style={{
          position: "fixed",
          top: "72px",
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "#FAF5EC",
          zIndex: 49,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
          fontFamily: "'Nunito Sans', sans-serif",
        }}
        className="md:hidden"
      >
        {navLinks.map((link, i) => (
          <button
            key={link.label}
            onClick={link.action}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "28px",
              fontWeight: 500,
              color: "#1A1A1A",
              fontFamily: "'Cormorant Garamond', serif",
              letterSpacing: "-0.02em",
              padding: "12px 24px",
              borderRadius: "12px",
              transform: menuOpen ? "translateY(0)" : "translateY(16px)",
              opacity: menuOpen ? 1 : 0,
              transition: `transform 0.3s cubic-bezier(0.4,0,0.2,1) ${i * 60}ms, opacity 0.3s cubic-bezier(0.4,0,0.2,1) ${i * 60}ms`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#C58B4A";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(139,107,74,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#1A1A1A";
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
            }}
            onFocus={(e) => {
              (e.currentTarget as HTMLButtonElement).style.outline = "2px solid #C58B4A";
              (e.currentTarget as HTMLButtonElement).style.outlineOffset = "4px";
            }}
            onBlur={(e) => {
              (e.currentTarget as HTMLButtonElement).style.outline = "none";
            }}
          >
            {link.label}
          </button>
        ))}

        <div
          style={{
            marginTop: "32px",
            height: "1px",
            width: "48px",
            backgroundColor: "#D4B896",
          }}
        />
        <p
          style={{
            marginTop: "16px",
            fontSize: "13px",
            color: "#B09A82",
            fontFamily: "'Nunito Sans', sans-serif",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Celebrate in layers, taste pure joy
        </p>
      </div>
    </header>
  );
}