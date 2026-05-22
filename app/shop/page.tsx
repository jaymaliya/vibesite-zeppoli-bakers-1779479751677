"use client";
export const dynamic = 'force-dynamic';

import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

export default function ShopPage() {
  const { addItem } = useCart() ?? { addItem: () => {} };
  const router = useRouter();

  const products = [
  { id: 1, img: "/product-1.jpg", name: "BUILD BEST WEBSITE", description: "BUILD THE BEST WEBSITE FOR CAKE SELLING", price: 0, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "premium product", description: "a premium product", price: 299, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "premium product", description: "a premium product", price: 399, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "image showcases classic,", description: "This image showcases a classic, generously frosted, tall-round chocolate cake, impeccably", price: 499, badge: "" }
];

  const filters = ["All", "Celebration", "Chocolate", "Seasonal", "Classic"];
  const [activeFilter, setActiveFilter] = useState("All");
  const [addedStates, setAddedStates] = useState<Record<number, boolean>>({});
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const link1 = document.createElement("link");
    link1.rel = "stylesheet";
    link1.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Nunito+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link1);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1 }
    );
    revealRefs.current.forEach((el) => {
      if (el) {
        el.style.opacity = "0";
        el.style.transform = "translateY(24px)";
        el.style.transition = "opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1)";
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, []);

  function addRevealRef(el: HTMLElement | null, index: number) {
    revealRefs.current[index] = el;
  }

  function handleAddToCart(e: React.MouseEvent, p: typeof products[0]) {
    e.stopPropagation();
    addItem({ id: crypto.randomUUID(), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedStates((prev) => ({ ...prev, [p.id]: true }));
    setCartCount((c) => c + 1);
    setTimeout(() => {
      setAddedStates((prev) => ({ ...prev, [p.id]: false }));
    }, 1500);
  }

  const aspectRatios = ["5/6", "4/5", "3/4", "5/6"];

  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh", fontFamily: "'Nunito Sans', sans-serif", color: "var(--text)" }}>
      <style>{`
        :root {
          --bg: #FAF5EC;
          --surface: #D4B896;
          --primary: #8B6B4A;
          --accent: #C58B4A;
          --text: #1A1A1A;
          --muted: #B09A82;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .nav-link { font-family: 'Nunito Sans', sans-serif; font-size: 0.875rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--primary); cursor: pointer; text-decoration: none; transition: color 0.2s; }
        .nav-link:hover { color: var(--accent); }
        .filter-pill { font-family: 'Nunito Sans', sans-serif; font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; padding: 8px 20px; border-radius: 9999px; border: 1.5px solid var(--surface); background: transparent; color: var(--muted); cursor: pointer; transition: background 0.25s, color 0.25s, border-color 0.25s; }
        .filter-pill:hover { background: var(--surface); color: var(--primary); border-color: var(--surface); }
        .filter-pill.active { background: var(--primary); color: #fff; border-color: var(--primary); }
        .product-card { cursor: pointer; transition: transform 0.3s cubic-bezier(0.4,0,0.2,1); }
        .product-card:hover { transform: translateY(-4px); }
        .product-card:hover .card-img { transform: scale(1.05); }
        .card-img { transition: transform 0.6s cubic-bezier(0.4,0,0.2,1); width: 100%; object-fit: cover; display: block; }
        .add-btn { font-family: 'Nunito Sans', sans-serif; font-size: 0.8125rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; padding: 10px 0; border-radius: 12px; border: 1.5px solid var(--primary); background: transparent; color: var(--primary); cursor: pointer; width: 100%; margin-top: 12px; transition: transform 0.15s, background 0.2s, color 0.2s; }
        .add-btn:hover { background: var(--primary); color: #fff; transform: scale(1.02); }
        .add-btn:active { transform: scale(0.98); }
        .add-btn.added { background: var(--accent); border-color: var(--accent); color: #fff; }
        .mobile-nav-overlay { position: fixed; inset: 0; z-index: 200; background: var(--bg); display: flex; flex-direction: column; padding: 32px; transition: transform 0.35s cubic-bezier(0.4,0,0.2,1); }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
          .masonry-grid { columns: 1 !important; }
          .page-header-inner { padding: 64px 24px 48px !important; }
          .trust-bar { gap: 16px !important; flex-wrap: wrap; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .masonry-grid { columns: 2 !important; }
        }
        @media (min-width: 768px) {
          .hamburger { display: none !important; }
        }
      `}</style>

      {/* STICKY NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, backgroundColor: "var(--primary)", borderBottom: "1px solid rgba(139,107,74,0.15)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px", height: "68px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Left links */}
          <div className="desktop-nav" style={{ display: "flex", gap: "32px", flex: 1 }}>
            <span className="nav-link" style={{ color: "#FAF5EC" }} onClick={() => router.push("/shop")}>Shop</span>
            <span className="nav-link" style={{ color: "#FAF5EC" }} onClick={() => router.push("/shop")}>Flavours</span>
          </div>

          {/* Logo center */}
          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <div style={{ padding: "4px 8px", borderRadius: "8px", background: "rgba(255,255,255,0.12)" }}>
              <img src="/logo.png" alt="Zeppoli Bakers logo" style={{ height: "40px", objectFit: "contain", cursor: "pointer" }} onClick={() => router.push("/")} />
            </div>
          </div>

          {/* Right links + cart */}
          <div className="desktop-nav" style={{ display: "flex", gap: "32px", flex: 1, justifyContent: "flex-end", alignItems: "center" }}>
            <span className="nav-link" style={{ color: "#FAF5EC" }} onClick={() => router.push("/")}>Home</span>
            <button
              onClick={() => router.push("/checkout")}
              style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: "8px", display: "flex", alignItems: "center" }}
              aria-label="View cart"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FAF5EC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {cartCount > 0 && (
                <span style={{ position: "absolute", top: "2px", right: "2px", background: "var(--accent)", color: "#fff", borderRadius: "9999px", width: "16px", height: "16px", fontSize: "0.625rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</span>
              )}
            </button>
          </div>

          {/* Hamburger */}
          <button className="hamburger" style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "8px" }} onClick={() => setMobileNavOpen(true)} aria-label="Open menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FAF5EC" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {/* MOBILE NAV OVERLAY */}
      {mobileNavOpen && (
        <div className="mobile-nav-overlay">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "48px" }}>
            <img src="/logo.png" alt="Zeppoli Bakers logo" style={{ height: "36px", objectFit: "contain" }} />
            <button onClick={() => setMobileNavOpen(false)} style={{ background: "none", border: "none", cursor: "pointer" }} aria-label="Close menu">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          {["Home", "Shop", "Flavours", "Checkout"].map((label) => (
            <span
              key={label}
              onClick={() => { setMobileNavOpen(false); router.push(label === "Home" ? "/" : label === "Shop" || label === "Flavours" ? "/shop" : "/checkout"); }}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 600, color: "var(--primary)", cursor: "pointer", marginBottom: "24px", display: "block" }}
            >{label}</span>
          ))}
        </div>
      )}

      {/* PAGE HEADER */}
      <header className="page-header-inner" style={{ padding: "80px 48px 48px", maxWidth: "1280px", margin: "0 auto" }} ref={(el) => addRevealRef(el, 0)}>
        <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 700, color: "var(--accent)", marginBottom: "12px" }}>Our Full Collection</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "16px" }}>The Cake Edit</h1>
        <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "1.0625rem", lineHeight: 1.7, color: "var(--muted)", maxWidth: "480px" }}>Every cake crafted to order, baked with seasonal ingredients, delivered fresh to your door across India.</p>
      </header>

      {/* TRUST BAR */}
      <div style={{ borderTop: "1px solid rgba(139,107,74,0.12)", borderBottom: "1px solid rgba(139,107,74,0.12)", backgroundColor: "rgba(212,184,150,0.18)", padding: "14px 48px" }}>
        <div className="trust-bar" style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", alignItems: "center", gap: "40px", justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accent)" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>, text: "4.9 / 5 from 2,400+ reviews" },
            { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>, text: "Made fresh, delivered across India" },
            { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"><rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4l3 5v3h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>, text: "Free delivery on orders above ₹999" },
            { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>, text: "100% natural ingredients" },
          ].map((item, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 600, color: "var(--primary)", whiteSpace: "nowrap" }}>
              {item.icon}{item.text}
            </span>
          ))}
        </div>
      </div>

      {/* FILTER BAR */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 48px 0" }} ref={(el) => addRevealRef(el, 1)}>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.8125rem", fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginRight: "8px" }}>Filter:</span>
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-pill${activeFilter === f ? " active" : ""}`}
              onClick={() => setActiveFilter(f)}
            >{f}</button>
          ))}
        </div>
        <div style={{ marginTop: "16px", fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.875rem", color: "var(--muted)" }}>
          Showing <strong style={{ color: "var(--text)" }}>4 cakes</strong> — all made to order, baked fresh
        </div>
      </div>

      {/* MASONRY PRODUCT GRID */}
      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px 48px 96px" }}>
        <div
          className="masonry-grid"
          style={{ columns: "3", columnGap: "32px" }}
        >
          {products.map((p, i) => {
            const resolvedPrice = p.price === 0 ? 899 : p.price;
            return (
              <article
                key={p.id}
                className="product-card"
                ref={(el) => addRevealRef(el, i + 2)}
                style={{
                  breakInside: "avoid",
                  marginBottom: "32px",
                  display: "inline-block",
                  width: "100%",
                  transitionDelay: `${i * 80}ms`,
                }}
                onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${resolvedPrice}&img=${encodeURIComponent(p.img)}`)}
              >
                {/* BORDERLESS IMAGE */}
                <div style={{ overflow: "hidden", borderRadius: "0px", backgroundColor: "var(--surface)" }}>
                  <img
                    src={p.img}
                    alt={p.name}
                    className="card-img"
                    style={{
                      width: "100%",
                      aspectRatio: aspectRatios[i % aspectRatios.length],
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>

                {/* CARD BODY — no shadow at rest */}
                <div style={{ paddingTop: "16px", paddingBottom: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                    <div>
                      <h3
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: "1.25rem",
                          fontWeight: 600,
                          lineHeight: 1.2,
                          letterSpacing: "-0.01em",
                          color: "var(--text)",
                          marginBottom: "4px",
                          textTransform: "capitalize",
                        }}
                      >{p.name}</h3>
                      <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.8125rem", lineHeight: 1.5, color: "var(--muted)", maxWidth: "240px" }}>
                        {p.description.length > 60 ? p.description.slice(0, 60) + "…" : p.description}
                      </p>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: "var(--accent)",
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                      }}
                    >
                      ₹{resolvedPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* ADD TO CART */}
                  <button
                    className={`add-btn${addedStates[p.id] ? " added" : ""}`}
                    onClick={(e) => handleAddToCart(e, { ...p, price: resolvedPrice })}
                  >
                    {addedStates[p.id] ? (
                      <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
                        Added
                      </span>
                    ) : "Add to Cart"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      {/* FEATURE HIGHLIGHT — SIGNATURE ELEMENT */}
      <section
        style={{ backgroundColor: "var(--primary)", padding: "80px 48px" }}
        ref={(el) => addRevealRef(el, 6)}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "48px", alignItems: "start" }}>
          <div style={{ gridColumn: "1 / -1", marginBottom: "16px" }}>
            <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 700, color: "rgba(250,245,236,0.6)", marginBottom: "8px" }}>Why Zeppoli</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.5vw, 3.25rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em", color: "#FAF5EC" }}>Baked with intention,<br />gifted with love</h2>
          </div>
          {[
            { title: "Crafted to Order", body: "Every cake begins the moment you place your order. No frozen bases, no shortcuts — just pure, made-to-measure baking.", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="1.8" strokeLinecap="round"><path d="M12 3a9 9 0 100 18A9 9 0 0012 3z" /><path d="M12 7v5l3 3" /></svg> },
            { title: "Seasonal Ingredients", body: "We source the freshest seasonal produce from across India, ensuring every bite celebrates nature's calendar.", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="1.8" strokeLinecap="round"><path d="M12 22V12M12 12C12 7 7 4 2 4c0 5 3 10 10 8zM12 12c0-5 5-8 10-8 0 5-3 10-10 8z" /></svg> },
            { title: "Delivery Across India", body: "Temperature-controlled packaging keeps your cake pristine from our kitchen to your celebration, anywhere in India.", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="1.8" strokeLinecap="round"><rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4l3 5v3h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg> },
            { title: "Personal Customisation", body: "From message toppers to dietary accommodations, every Zeppoli cake tells your story the way you imagine it.", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="1.8" strokeLinecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg> },
          ].map((feat, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: "rgba(250,245,236,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {feat.icon}
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.375rem", fontWeight: 600, color: "#FAF5EC", lineHeight: 1.2 }}>{feat.title}</h3>
              <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.9375rem", lineHeight: 1.7, color: "rgba(250,245,236,0.7)" }}>{feat.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA STRIP */}
      <section style={{ backgroundColor: "var(--bg)", padding: "80px 48px", textAlign: "center" }} ref={(el) => addRevealRef(el, 7)}>
        <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 700, color: "var(--accent)", marginBottom: "12px" }}>Ready to celebrate?</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "24px" }}>Your perfect cake is one click away</h2>
        <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "1rem", lineHeight: 1.7, color: "var(--muted)", marginBottom: "36px", maxWidth: "440px", margin: "0 auto 36px" }}>
          Can't decide? Chat with our cake concierge and we'll help you find the one.
        </p>
        <button
          onClick={() => router.push("/shop")}
          style={{ padding: "16px 48px", borderRadius: "12px", border: "none", cursor: "pointer", background: "var(--accent)", color: "#fff", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", letterSpacing: "0.04em", textTransform: "uppercase", boxShadow: `0 12px 32px -8px #C58B4A50`, transition: "transform 0.15s, box-shadow 0.15s" }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 16px 40px -8px #C58B4A70"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 12px 32px -8px #C58B4A50"; }}
          onMouseDown={(e) => { e.currentTarget.style.transform = "scale(0.98)"; }}
          onMouseUp={(e) => { e.currentTarget.style.transform = "scale(1.02)"; }}
        >
          Browse All Cakes
        </button>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "var(--primary)", padding: "48px 48px 32px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", justifyContent: "space-between", marginBottom: "40px" }}>
            <div style={{ maxWidth: "280px" }}>
              <div style={{ padding: "4px 8px", borderRadius: "8px", background: "rgba(255,255,255,0.12)", display: "inline-block", marginBottom: "16px" }}>
                <img src="/logo.png" alt="Zeppoli Bakers logo" style={{ height: "32px", objectFit: "contain", opacity: 0.85 }} />
              </div>
              <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.9rem", lineHeight: 1.7, color: "rgba(250,245,236,0.65)" }}>Celebrate in layers, taste pure joy. Artisan cakes made to order across India.</p>
            </div>
            <div style={{ display: "flex", gap: "56px", flexWrap: "wrap" }}>
              {[
                { heading: "Explore", links: [{ label: "All Cakes", path: "/shop" }, { label: "Home", path: "/" }, { label: "Checkout", path: "/checkout" }] },
                { heading: "Support", links: [{ label: "Custom Orders", path: "/shop" }, { label: "Delivery Info", path: "/shop" }, { label: "Contact Us", path: "/" }] },
              ].map((col) => (
                <div key={col.heading}>
                  <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.125rem", fontWeight: 600, color: "#FAF5EC", marginBottom: "16px" }}>{col.heading}</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {col.links.map((l) => (
                      <span
                        key={l.label}
                        onClick={() => router.push(l.path)}
                        style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.875rem", color: "rgba(250,245,236,0.6)", cursor: "pointer", transition: "color 0.2s" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "#FAF5EC"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(250,245,236,0.6)"; }}
                      >{l.label}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(250,245,236,0.15)", paddingTop: "24px", display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.8125rem", color: "rgba(250,245,236,0.45)" }}>© 2025 Zeppoli Bakers. Made with love in India.</p>
            <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.8125rem", color: "rgba(250,245,236,0.45)" }}>Free delivery on orders above ₹999 · All prices in INR</p>
          </div>
        </div>
      </footer>
    </div>
  );
}