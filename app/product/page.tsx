"use client";
export const dynamic = 'force-dynamic';

import { Suspense, useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useCart } from "../../components/CartContext";

const products = [
  { id: 1, img: "/product-1.jpg", name: "Classic Celebration Cake", description: "A luxuriously moist, multi-layered celebration cake with silky buttercream and hand-piped florals — built to make your moment unforgettable.", price: 849 },
  { id: 2, img: "/product-2.jpg", name: "Premium Velvet Cake", description: "A premium velvet cake with a rich, velvety crumb and luscious cream cheese frosting.", price: 299 },
  { id: 3, img: "/product-3.jpg", name: "Artisan Layer Cake", description: "A premium artisan layer cake made with the finest ingredients.", price: 399 },
  { id: 4, img: "/product-4.jpg", name: "Chocolate Frosted Cake", description: "A classic, generously frosted, tall-round chocolate cake, impeccably centered — the pinnacle of indulgence.", price: 499 },
];

const flavours = ["Vanilla Bean", "Dark Chocolate", "Strawberry", "Red Velvet", "Lemon Zest"];
const sizes = ["6 inch (serves 8)", "8 inch (serves 14)", "10 inch (serves 22)"];

const reviews = [
  { name: "Priya Sharma", date: "12 Apr 2025", rating: 5, text: "Absolutely stunning cake — it was the star of our daughter's birthday. The flavour was incredible and the frosting was so delicate. Will order again!", avatar: "PS" },
  { name: "Arjun Mehta", date: "3 Mar 2025", rating: 5, text: "Ordered for our anniversary dinner and it exceeded every expectation. Beautifully packaged, delivered on time, and tasted like a dream.", avatar: "AM" },
  { name: "Nandita Rao", date: "18 Feb 2025", rating: 5, text: "Zeppoli is our go-to for every celebration now. The quality and presentation are unmatched. My guests couldn't stop talking about it.", avatar: "NR" },
  { name: "Siddharth Kaul", date: "27 Jan 2025", rating: 4, text: "Gorgeous cake, arrived perfectly intact. Slight delay in delivery but the taste more than made up for it. Highly recommend the dark chocolate variant.", avatar: "SK" },
];

function StarRating({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i <= count ? "#C58B4A" : "#D4B896"}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

function ProductContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart() ?? { addItem: () => {} };

  const paramImg   = searchParams.get('img')   ? decodeURIComponent(searchParams.get('img')!)   : null;
  const paramName  = searchParams.get('name')  ? decodeURIComponent(searchParams.get('name')!)  : null;
  const paramPrice = searchParams.get('price') ? Number(searchParams.get('price'))                : null;

  const displayImg   = paramImg  ?? "/product-1.jpg";
  const displayName  = paramName ?? products[0].name;
  const rawPrice     = paramPrice && paramPrice > 0 ? paramPrice : null;
  const displayPrice = rawPrice ?? 849;

  const matchedProduct = products.find(p => p.name === displayName) ?? products[0];
  const displayDesc  = matchedProduct.description;

  const [selectedFlavour, setSelectedFlavour] = useState(flavours[0]);
  const [selectedSize, setSelectedSize]       = useState(sizes[0]);
  const [quantity, setQuantity]               = useState(1);
  const [addedState, setAddedState]           = useState<"idle"|"added">("idle");
  const [thumbActive, setThumbActive]         = useState(0);
  const [isMobile, setIsMobile]               = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Razorpay script
  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.async = true;
    document.body.appendChild(s);
    return () => { document.body.removeChild(s); };
  }, []);

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    els.forEach(el => { (el as HTMLElement).style.cssText += "opacity:0;transform:translateY(24px);transition:opacity 0.6s ease,transform 0.6s ease;"; });
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.cssText += "opacity:1;transform:translateY(0);";
        }
      });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleAddToCart = () => {
    addItem({ id: `product-${displayName}`, name: displayName, price: displayPrice, quantity, image: displayImg });
    setAddedState("added");
    setTimeout(() => setAddedState("idle"), 1500);
  };

  const handleBuyNow = () => {
    addItem({ id: `product-${displayName}`, name: displayName, price: displayPrice, quantity, image: displayImg });
    router.push('/checkout');
  };

  const handleRazorpay = () => {
    const w = window as any;
    if (!w.Razorpay) return;
    const opts = {
      key: "rzp_test_",
      amount: displayPrice * quantity * 100,
      currency: "INR",
      name: "Zeppoli Bakers",
      description: displayName,
      image: "/logo.png",
      handler: () => { router.push('/checkout'); },
      prefill: { name: "", email: "", contact: "" },
      theme: { color: "#8B6B4A" },
    };
    const rp = new w.Razorpay(opts);
    rp.open();
  };

  const thumbImages = [displayImg, ...products.filter(p => p.img !== displayImg).slice(0,3).map(p => p.img)];
  const relatedProducts = products.filter(p => p.img !== displayImg).slice(0,3);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "'Nunito Sans', sans-serif", color: "var(--text)" }}>
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Nunito+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* CSS Variables */}
      <style>{`
        :root{--bg:#FAF5EC;--surface:#D4B896;--primary:#8B6B4A;--accent:#C58B4A;--text:#1A1A1A;--muted:#B09A82}
        *{box-sizing:border-box;margin:0;padding:0}
        body{background:var(--bg)}
        .focus-ring:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "var(--primary)",
        boxShadow: "0 2px 20px #8B6B4A30",
        padding: isMobile ? "0 16px" : "0 48px",
        height: "72px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", gap: isMobile ? "16px" : "32px", alignItems: "center" }}>
          {!isMobile && (
            <>
              <button onClick={() => router.push('/shop')} className="focus-ring" style={{ background: "none", border: "none", cursor: "pointer", color: "#FAF5EC", fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.875rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>Shop</button>
              <button onClick={() => router.push('/shop')} className="focus-ring" style={{ background: "none", border: "none", cursor: "pointer", color: "#FAF5EC", fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.875rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>Flavours</button>
            </>
          )}
        </div>

        <div style={{ display: "flex", padding: "4px 8px", borderRadius: "8px", background: "rgba(255,255,255,0.12)", cursor: "pointer" }} onClick={() => router.push('/')}>
          <img src="/logo.png" alt="Zeppoli Bakers logo" style={{ height: "40px", objectFit: "contain" }} />
        </div>

        <div style={{ display: "flex", gap: isMobile ? "8px" : "24px", alignItems: "center" }}>
          {!isMobile && (
            <>
              <button onClick={() => router.push('/')} className="focus-ring" style={{ background: "none", border: "none", cursor: "pointer", color: "#FAF5EC", fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.875rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>Our Story</button>
              <button onClick={() => router.push('/shop')} className="focus-ring" style={{ background: "none", border: "none", cursor: "pointer", color: "#FAF5EC", fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.875rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>Gifts</button>
            </>
          )}
          <button onClick={() => router.push('/checkout')} className="focus-ring" style={{ background: "none", border: "none", cursor: "pointer", color: "#FAF5EC", position: "relative", padding: "8px" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* BREADCRUMB */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: isMobile ? "16px 16px 0" : "24px 48px 0" }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center", color: "var(--muted)", fontSize: "0.8rem", fontFamily: "'Nunito Sans',sans-serif" }}>
          <button onClick={() => router.push('/')} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: "0.8rem", fontFamily: "'Nunito Sans',sans-serif" }}>Home</button>
          <span>/</span>
          <button onClick={() => router.push('/shop')} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: "0.8rem", fontFamily: "'Nunito Sans',sans-serif" }}>Shop</button>
          <span>/</span>
          <span style={{ color: "var(--text)", fontWeight: 500 }}>{displayName}</span>
        </div>
      </div>

      {/* PRODUCT HERO */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: isMobile ? "32px 16px" : "48px 48px 96px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1.1fr 0.9fr",
          gap: isMobile ? "32px" : "64px",
          alignItems: "start",
        }}>
          {/* IMAGE COLUMN */}
          <div>
            {/* Main image */}
            <div style={{ overflow: "hidden", borderRadius: "20px", background: "var(--surface)", boxShadow: "0 32px 80px -20px #8B6B4A40", marginBottom: "16px" }}>
              <img
                src={thumbImages[thumbActive]}
                alt={displayName}
                style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", transition: "transform 0.7s cubic-bezier(0.4,0,0.2,1)", display: "block" }}
                onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
              />
            </div>
            {/* Thumbnails */}
            <div style={{ display: "flex", gap: "12px" }}>
              {thumbImages.map((img, i) => (
                <button key={i} onClick={() => setThumbActive(i)} className="focus-ring" style={{
                  padding: 0, border: "none", cursor: "pointer", borderRadius: "10px",
                  overflow: "hidden", flex: "1",
                  outline: thumbActive === i ? "2px solid var(--accent)" : "2px solid transparent",
                  outlineOffset: "2px",
                  transition: "outline-color 0.2s ease",
                }}>
                  <div style={{ overflow: "hidden", borderRadius: "10px" }}>
                    <img src={img} alt={`View ${i+1}`} style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", display: "block", transition: "transform 0.4s ease" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.08)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* DETAILS COLUMN */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px", position: isMobile ? "static" : "sticky", top: "96px" }}>
            {/* Trust badges */}
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, color: "var(--accent)", background: "#C58B4A15", padding: "4px 10px", borderRadius: "9999px" }}>Made in India</span>
              <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, color: "var(--primary)", background: "#8B6B4A12", padding: "4px 10px", borderRadius: "9999px" }}>Free Delivery over ₹999</span>
              <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, color: "var(--primary)", background: "#8B6B4A12", padding: "4px 10px", borderRadius: "9999px" }}>Baked Fresh Daily</span>
            </div>

            {/* Name */}
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.02em", color: "var(--text)" }}>
              {displayName}
            </h1>

            {/* Star rating */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <StarRating count={5} />
              <span style={{ fontSize: "0.875rem", color: "var(--muted)", fontFamily: "'Nunito Sans',sans-serif" }}>4.9 / 5 · 248 reviews</span>
            </div>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.2rem", fontWeight: 700, color: "var(--accent)" }}>
                ₹{displayPrice.toLocaleString("en-IN")}
              </span>
              <span style={{ fontSize: "0.875rem", color: "var(--muted)", textDecoration: "line-through" }}>₹{(displayPrice * 1.2).toLocaleString("en-IN")}</span>
              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#2d6a4f", background: "#2d6a4f18", padding: "2px 8px", borderRadius: "9999px" }}>20% OFF</span>
            </div>

            {/* Description */}
            <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "var(--muted)", fontFamily: "'Nunito Sans',sans-serif", maxWidth: "480px" }}>{displayDesc}</p>

            {/* Flavour selector */}
            <div>
              <p style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, color: "var(--primary)", marginBottom: "10px", fontFamily: "'Nunito Sans',sans-serif" }}>Choose Flavour</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {flavours.map(f => (
                  <button key={f} onClick={() => setSelectedFlavour(f)} className="focus-ring" style={{
                    padding: "8px 16px", borderRadius: "9999px", border: selectedFlavour === f ? "2px solid var(--accent)" : "2px solid #D4B896",
                    background: selectedFlavour === f ? "#C58B4A15" : "transparent",
                    color: selectedFlavour === f ? "var(--accent)" : "var(--muted)",
                    fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.875rem", fontWeight: 600, cursor: "pointer",
                    transition: "border-color 0.2s ease, background 0.2s ease, color 0.2s ease",
                  }}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div>
              <p style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, color: "var(--primary)", marginBottom: "10px", fontFamily: "'Nunito Sans',sans-serif" }}>Choose Size</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {sizes.map(s => (
                  <button key={s} onClick={() => setSelectedSize(s)} className="focus-ring" style={{
                    padding: "10px 18px", borderRadius: "12px", border: selectedSize === s ? "2px solid var(--primary)" : "2px solid #D4B896",
                    background: selectedSize === s ? "#8B6B4A15" : "transparent",
                    color: selectedSize === s ? "var(--primary)" : "var(--muted)",
                    fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer",
                    transition: "border-color 0.2s ease, background 0.2s ease, color 0.2s ease",
                  }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, color: "var(--primary)", marginBottom: "10px", fontFamily: "'Nunito Sans',sans-serif" }}>Quantity</p>
              <div style={{ display: "flex", alignItems: "center", gap: "0", border: "2px solid var(--surface)", borderRadius: "12px", width: "fit-content", overflow: "hidden" }}>
                <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="focus-ring" style={{ width: "44px", height: "44px", background: "none", border: "none", cursor: "pointer", fontFamily: "'Nunito Sans',sans-serif", fontSize: "1.2rem", color: "var(--primary)", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.15s ease" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#8B6B4A12"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "none"; }}>
                  −
                </button>
                <span style={{ width: "48px", textAlign: "center", fontFamily: "'Nunito Sans',sans-serif", fontSize: "1rem", fontWeight: 700, color: "var(--text)" }}>{quantity}</span>
                <button onClick={() => setQuantity(q => q+1)} className="focus-ring" style={{ width: "44px", height: "44px", background: "none", border: "none", cursor: "pointer", fontFamily: "'Nunito Sans',sans-serif", fontSize: "1.2rem", color: "var(--primary)", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.15s ease" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#8B6B4A12"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "none"; }}>
                  +
                </button>
              </div>
            </div>

            {/* CTAs — hidden on mobile (shown in sticky bar) */}
            {!isMobile && (
              <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
                <button
                  onClick={handleAddToCart}
                  className="focus-ring"
                  style={{
                    flex: 1, padding: "16px 24px", borderRadius: "12px",
                    border: "2px solid var(--primary)", background: "transparent",
                    color: "var(--primary)", fontFamily: "'Nunito Sans',sans-serif",
                    fontSize: "0.95rem", fontWeight: 700, cursor: "pointer",
                    transition: "transform 0.2s ease, background 0.2s ease",
                    letterSpacing: "0.04em",
                  }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLButtonElement; el.style.transform = "scale(1.02)"; el.style.background = "#8B6B4A10"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLButtonElement; el.style.transform = "scale(1)"; el.style.background = "transparent"; }}
                  onMouseDown={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)"; }}
                  onMouseUp={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)"; }}
                >
                  {addedState === "added" ? "Added ✓" : "Add to Cart"}
                </button>
                <button
                  onClick={handleBuyNow}
                  className="focus-ring"
                  style={{
                    flex: 1, padding: "16px 24px", borderRadius: "12px",
                    border: "none", background: "var(--primary)",
                    color: "#FAF5EC", fontFamily: "'Nunito Sans',sans-serif",
                    fontSize: "0.95rem", fontWeight: 700, cursor: "pointer",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    boxShadow: "0 12px 30px -8px #8B6B4A60",
                    letterSpacing: "0.04em",
                  }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLButtonElement; el.style.transform = "scale(1.02)"; el.style.boxShadow = "0 16px 40px -8px #8B6B4A80"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLButtonElement; el.style.transform = "scale(1)"; el.style.boxShadow = "0 12px 30px -8px #8B6B4A60"; }}
                  onMouseDown={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)"; }}
                  onMouseUp={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)"; }}
                >
                  Buy Now
                </button>
              </div>
            )}

            {/* Razorpay pay button */}
            {!isMobile && (
              <button
                onClick={handleRazorpay}
                className="focus-ring"
                style={{
                  width: "100%", padding: "14px 24px", borderRadius: "12px",
                  border: "none", background: "var(--accent)",
                  color: "#FAF5EC", fontFamily: "'Nunito Sans',sans-serif",
                  fontSize: "0.9rem", fontWeight: 700, cursor: "pointer",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  boxShadow: "0 10px 28px -8px #C58B4A60",
                  letterSpacing: "0.04em",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLButtonElement; el.style.transform = "scale(1.02)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLButtonElement; el.style.transform = "scale(1)"; }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
                Pay with Razorpay
              </button>
            )}

            {/* Trust strip */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "8px", borderTop: "1px solid #D4B89650" }}>
              {[
                { icon: "🛡", text: "100% freshness guarantee" },
                { icon: "🚚", text: "Free delivery on orders above ₹999" },
                { icon: "📅", text: "Order 48 hours in advance for custom cakes" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {i === 0 && <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>}
                    {i === 1 && <><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></>}
                    {i === 2 && <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>}
                  </svg>
                  <span style={{ fontSize: "0.875rem", color: "var(--muted)", fontFamily: "'Nunito Sans',sans-serif" }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE HIGHLIGHTS */}
      <section className="reveal" style={{ background: "var(--primary)", padding: isMobile ? "64px 16px" : "96px 48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 700, color: "var(--surface)", marginBottom: "16px", textAlign: "center" }}>Why Zeppoli</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em", color: "#FAF5EC", textAlign: "center", marginBottom: "56px" }}>
            Crafted with intention.<br/>Delivered with care.
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
            gap: "32px",
          }}>
            {[
              { title: "Artisan Baked", body: "Every cake is handcrafted in small batches by our pastry team using traditional techniques.", icon: "🎂" },
              { title: "Premium Ingredients", body: "Belgian chocolate, Valrhona cocoa, farm-fresh eggs — only the finest make it into your cake.", icon: "✨" },
              { title: "Custom Designs", body: "From minimalist to maximalist — our design team brings your vision to life, layer by layer.", icon: "🎨" },
              { title: "Same-Day Delivery", body: "Order by noon for same-day delivery within city limits. Your celebrations can't wait.", icon: "⚡" },
            ].map((f, i) => (
              <div key={i} style={{ textAlign: "center", padding: "32px 24px", borderRadius: "16px", background: "rgba(250,245,236,0.06)", border: "1px solid rgba(250,245,236,0.1)", transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), background 0.3s ease" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(-4px)"; el.style.background = "rgba(250,245,236,0.12)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(0)"; el.style.background = "rgba(250,245,236,0.06)"; }}
              >
                <div style={{ marginBottom: "16px" }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {i === 0 && <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>}
                    {i === 1 && <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></>}
                    {i === 2 && <><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></>}
                    {i === 3 && <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>}
                  </svg>
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 700, color: "#FAF5EC", marginBottom: "10px", letterSpacing: "-0.01em" }}>{f.title}</h3>
                <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.875rem", lineHeight: 1.7, color: "rgba(250,245,236,0.7)" }}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT DETAILS ACCORDION */}
      <section className="reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: isMobile ? "64px 16px" : "96px 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "64px" }}>
          <div>
            <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 700, color: "var(--accent)", marginBottom: "16px" }}>What's Inside</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "32px" }}>
              Ingredients you<br/>can pronounce
            </h2>
            {[
              { label: "Ingredients", content: "Unbleached flour, Belgian dark chocolate (70%), farm-fresh eggs, pure cane sugar, Normandy butter, Valrhona cocoa powder, Madagascar vanilla, sea salt, baking soda." },
              { label: "Allergens", content: "Contains: Wheat, Eggs, Milk, Soy. May contain traces of tree nuts. Manufactured in a facility that processes nuts." },
              { label: "Storage", content: "Best consumed within 2 days of delivery. Store in an airtight container at room temperature, away from direct sunlight. Refrigerate in summer." },
              { label: "Customisation", content: "We offer custom messages, colour schemes, fondant toppers, and tier additions. Contact us at least 48 hours in advance for bespoke orders." },
            ].map((item, i) => <AccordionItem key={i} label={item.label} content={item.content} />)}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ overflow: "hidden", borderRadius: "20px", flex: 1 }}>
              <img src={displayImg} alt={`${displayName} detail`} style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", transition: "transform 0.7s ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
              />
            </div>
            <div style={{ background: "var(--surface)", borderRadius: "16px", padding: "24px", display: "flex", gap: "24px", justifyContent: "space-around" }}>
              {[["248+", "Happy customers"], ["4.9", "Average rating"], ["48h", "Custom lead time"]].map(([v, l], i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 700, color: "var(--primary)", lineHeight: 1 }}>{v}</div>
                  <div style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.75rem", color: "var(--primary)", marginTop: "4px", opacity: 0.75 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reveal" style={{ background: "#F5EEE0", padding: isMobile ? "64px 16px" : "96px 48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 700, color: "var(--accent)", marginBottom: "16px", textAlign: "center" }}>Customer Reviews</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em", color: "var(--text)", textAlign: "center", marginBottom: "56px" }}>
            What our customers say
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: "24px" }}>
            {reviews.map((r, i) => (
              <div key={i} style={{
                background: "#FAF5EC", borderRadius: "16px", padding: "28px 28px",
                boxShadow: "0 8px 32px -8px #8B6B4A20",
                transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease",
              }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "0 16px 48px -8px #8B6B4A35"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 8px 32px -8px #8B6B4A20"; }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" }}>
                  <div style={{
                    width: "48px", height: "48px", borderRadius: "9999px",
                    background: "var(--primary)", color: "#FAF5EC",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", fontWeight: 700,
                    flexShrink: 0,
                  }}>
                    {r.avatar}
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "var(--text)" }}>{r.name}</p>
                    <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.75rem", color: "var(--muted)", marginTop: "2px" }}>{r.date}</p>
                  </div>
                  <div style={{ marginLeft: "auto" }}>
                    <StarRating count={r.rating} />
                  </div>
                </div>
                <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.9rem", lineHeight: 1.75, color: "var(--muted)" }}>"{r.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: isMobile ? "64px 16px" : "96px 48px" }}>
        <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 700, color: "var(--accent)", marginBottom: "16px" }}>You Might Also Love</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em", color: "var(--text)" }}>
            More from our<br/>collection
          </h2>
          <button onClick={() => router.push('/shop')} className="focus-ring" style={{
            background: "none", border: "2px solid var(--primary)", borderRadius: "12px",
            padding: "12px 24px", cursor: "pointer", fontFamily: "'Nunito Sans',sans-serif",
            fontSize: "0.875rem", fontWeight: 700, color: "var(--primary)", letterSpacing: "0.04em",
            transition: "transform 0.2s ease, background 0.2s ease",
          }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLButtonElement; el.style.transform = "scale(1.02)"; el.style.background = "#8B6B4A10"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLButtonElement; el.style.transform = "scale(1)"; el.style.background = "none"; }}
          >
            View All Cakes →
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(3, 1fr)", gap: "32px" }}>
          {relatedProducts.map((p, i) => (
            <article key={i} style={{ cursor: "pointer" }}
              onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}>
              <div style={{ overflow: "hidden", borderRadius: "16px", background: "var(--surface)", marginBottom: "16px" }}>
                <img src={p.img} alt={p.name} style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)", display: "block" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
                />
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: "1.2rem", color: "var(--text)", lineHeight: 1.2 }}>{p.name}</h3>
              <p style={{ marginTop: "6px", color: "var(--accent)", fontFamily: "'Nunito Sans',sans-serif", fontWeight: 600, fontSize: "1rem" }}>₹{(p.price > 0 ? p.price : 849).toLocaleString("en-IN")}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "var(--primary)", padding: isMobile ? "64px 16px 32px" : "80px 48px 40px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr 1fr 1fr", gap: "48px", marginBottom: "48px" }}>
            <div>
              <div style={{ padding: "4px 8px", borderRadius: "8px", background: "rgba(255,255,255,0.12)", display: "inline-block", marginBottom: "20px" }}>
                <img src="/logo.png" alt="Zeppoli Bakers logo" style={{ height: "32px", objectFit: "contain", opacity: 0.9 }} />
              </div>
              <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.9rem", lineHeight: 1.75, color: "rgba(250,245,236,0.7)", maxWidth: "280px" }}>
                Celebrate in layers, taste pure joy. Artisan cakes baked fresh in India, delivered to your door.
              </p>
            </div>
            {[
              { heading: "Shop", links: ["All Cakes", "Birthday Cakes", "Wedding Cakes", "Custom Orders"] },
              { heading: "Info", links: ["Our Story", "How We Bake", "Sustainability", "FAQ"] },
              { heading: "Support", links: ["Track Order", "Returns", "Contact Us", "Wholesale"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 700, color: "#FAF5EC", marginBottom: "20px" }}>{col.heading}</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {col.links.map((l, j) => (
                    <button key={j} onClick={() => router.push('/shop')} className="focus-ring" style={{
                      background: "none", border: "none", cursor: "pointer", textAlign: "left",
                      fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.875rem",
                      color: "rgba(250,245,236,0.65)", padding: 0,
                      transition: "color 0.2s ease",
                    }}
                      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#FAF5EC"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(250,245,236,0.65)"; }}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(250,245,236,0.15)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.8rem", color: "rgba(250,245,236,0.5)" }}>© 2025 Zeppoli Bakers. All rights reserved. Made with ♥ in India.</p>
            <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.8rem", color: "rgba(250,245,236,0.5)" }}>Free shipping on orders above ₹999</p>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE BAR */}
      {isMobile && (
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          background: "#FAF5EC", borderTop: "1px solid #D4B896",
          padding: "12px 16px 20px",
          display: "flex", gap: "12px", alignItems: "center",
          zIndex: 200, boxShadow: "0 -8px 32px -8px #8B6B4A20",
        }}>
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--accent)", lineHeight: 1 }}>₹{displayPrice.toLocaleString("en-IN")}</p>
            <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.7rem", color: "var(--muted)" }}>incl. taxes</p>
          </div>
          <button
            onClick={handleAddToCart}
            className="focus-ring"
            style={{
              flex: 1, padding: "14px 16px", borderRadius: "12px",
              border: "2px solid var(--primary)", background: "transparent",
              color: "var(--primary)", fontFamily: "'Nunito Sans',sans-serif",
              fontSize: "0.875rem", fontWeight: 700, cursor: "pointer",
            }}
          >
            {addedState === "added" ? "Added ✓" : "Add to Cart"}
          </button>
          <button
            onClick={handleBuyNow}
            className="focus-ring"
            style={{
              flex: 1, padding: "14px 16px", borderRadius: "12px",
              border: "none", background: "var(--primary)",
              color: "#FAF5EC", fontFamily: "'Nunito Sans',sans-serif",
              fontSize: "0.875rem", fontWeight: 700, cursor: "pointer",
              boxShadow: "0 8px 20px -6px #8B6B4A50",
            }}
          >
            Buy Now
          </button>
        </div>
      )}
    </div>
  );
}

function AccordionItem({ label, content }: { label: string; content: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #D4B89660" }}>
      <button
        onClick={() => setOpen(o => !o)}
        className="focus-ring"
        style={{
          width: "100%", padding: "18px 0", background: "none", border: "none",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          cursor: "pointer",
        }}
      >
        <span style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.95rem", fontWeight: 700, color: "var(--text)" }}>{label}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease", flexShrink: 0 }}>
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      {open && (
        <p style={{ fontFamily: "'Nunito Sans',sans-serif", fontSize: "0.875rem", lineHeight: 1.75, color: "var(--muted)", paddingBottom: "18px" }}>{content}</p>
      )}
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--bg)" }} />}>
      <ProductContent />
    </Suspense>
  );
}