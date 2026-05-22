"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { useCart } from "../components/CartContext";

const products = [
  {
    id: 1,
    img: "/product-1.jpg",
    name: "Signature Celebration Cake",
    description: "Our most-loved celebration cake — layered, luscious, and made to order for your special moment.",
    price: 799,
  },
  {
    id: 2,
    img: "/product-2.jpg",
    name: "premium product",
    description: "a premium product",
    price: 299,
  },
  {
    id: 3,
    img: "/product-3.jpg",
    name: "premium product",
    description: "a premium product",
    price: 399,
  },
  {
    id: 4,
    img: "/product-4.jpg",
    name: "Classic Chocolate Dream",
    description: "A classic, generously frosted, tall-round chocolate cake — impeccably crafted and centered on a pure white ceramic stand.",
    price: 499,
  },
];

const faqs = [
  {
    q: "How far in advance should I place my order?",
    a: "We recommend placing your order at least 48–72 hours in advance for standard cakes. Custom and tiered cakes may require 5–7 days. During peak season (Dec–Feb), please order 7–10 days ahead.",
  },
  {
    q: "Do you offer custom flavours and designs?",
    a: "Absolutely! Every cake is a blank canvas. Share your vision — a photo, a colour, a feeling — and our bakers will bring it to life. Reach out via the 'Custom Order' form and we'll get back within 24 hours.",
  },
  {
    q: "What are your delivery areas?",
    a: "We currently deliver across Mumbai, Pune, and Bengaluru. Orders above ₹799 qualify for free delivery. For other cities, we offer a click-and-collect option from our studio.",
  },
  {
    q: "Are your cakes eggless?",
    a: "Yes — all our cakes are available in eggless variants at no extra charge. We also offer vegan options (dairy-free frosting) on select flavours. Please mention your preference at checkout.",
  },
  {
    q: "How should I store and serve my cake?",
    a: "Refrigerate upon arrival and remove 30 minutes before serving for the best texture and flavour. Cakes are best consumed within 3 days of delivery.",
  },
];

const reviews = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    text: "Ordered the Signature Celebration Cake for my daughter's birthday — it was absolutely stunning. Every single guest asked where it was from. Will order again and again!",
    img: "/product-1.jpg",
  },
  {
    name: "Rohan Mehta",
    location: "Pune",
    rating: 5,
    text: "The Classic Chocolate Dream lived up to every word of its name. Moist, rich, and beautifully presented. Zeppoli has ruined all other cakes for me.",
    img: "/product-4.jpg",
  },
  {
    name: "Ananya Iyer",
    location: "Bengaluru",
    rating: 5,
    text: "I was skeptical about ordering a cake online but Zeppoli converted me completely. On-time delivery, gorgeous packaging, and the taste was exceptional. 10/10.",
    img: "/product-2.jpg",
  },
];

const lookbookImgs = [
  { src: "/product-1.jpg", alt: "Celebration cake with florals", tall: true },
  { src: "/product-2.jpg", alt: "Premium layered cake close-up", tall: false },
  { src: "/product-3.jpg", alt: "Artisan frosted cake detail", tall: false },
  { src: "/product-4.jpg", alt: "Classic chocolate cake on ceramic stand", tall: true },
];

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "var(--accent)" : "none"} stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ transition: "transform 300ms cubic-bezier(0.4,0,0.2,1)", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function HomePage() {
  const router = useRouter();
  const { addItem, items } = useCart();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [addedId, setAddedId] = useState<number | null>(null);
  const revealRefs = useRef<HTMLElement[]>([]);

  const cartCount = items.reduce((s: number, i: { quantity: number }) => s + i.quantity, 0);

  useEffect(() => {
    // Load Google Fonts
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Nunito+Sans:wght@400;500;600&display=swap";
    document.head.appendChild(link);

    // Scroll reveal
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

    document.querySelectorAll(".reveal").forEach((el) => {
      (el as HTMLElement).style.opacity = "0";
      (el as HTMLElement).style.transform = "translateY(24px)";
      (el as HTMLElement).style.transition = "opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1)";
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function handleAddToCart(p: typeof products[0]) {
    addItem({ id: crypto.randomUUID(), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1500);
  }

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubscribed(true);
  }

  return (
    <div style={{ fontFamily: "'Nunito Sans', sans-serif", backgroundColor: "var(--bg)", color: "var(--text)", minHeight: "100vh", overflowX: "hidden" }}>

      {/* ───────── NAVBAR ───────── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        backgroundColor: "var(--bg)", borderBottom: "1px solid rgba(139,107,74,0.12)",
        backdropFilter: "blur(12px)"
      }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px", height: "68px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>

          {/* Left links — desktop */}
          <div style={{ display: "flex", gap: "32px", flex: 1 }} className="desktop-nav">
            {["Flavours", "Gifts", "Our Story"].map((l) => (
              <button key={l} onClick={() => {
                if (l === "Flavours" || l === "Gifts") router.push("/shop");
                else document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" });
              }}
                style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "var(--muted)", letterSpacing: "0.04em", textTransform: "uppercase" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--primary)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
                {l}
              </button>
            ))}
          </div>

          {/* Center logo */}
          <div style={{ display: "flex", justifyContent: "center", flex: 1 }}>
            <div style={{ padding: "4px 8px", borderRadius: "8px" }}>
              <img src="/logo.png" alt="Zeppoli Bakers logo" style={{ height: "40px", objectFit: "contain", cursor: "pointer" }} onClick={() => router.push("/")} />
            </div>
          </div>

          {/* Right links + cart — desktop */}
          <div style={{ display: "flex", alignItems: "center", gap: "32px", flex: 1, justifyContent: "flex-end" }} className="desktop-nav">
            {["Catalogue", "Contact"].map((l) => (
              <button key={l} onClick={() => {
                if (l === "Catalogue") router.push("/shop");
                else document.getElementById("newsletter-section")?.scrollIntoView({ behavior: "smooth" });
              }}
                style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "var(--muted)", letterSpacing: "0.04em", textTransform: "uppercase" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--primary)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
                {l}
              </button>
            ))}
            <button onClick={() => router.push("/checkout")} style={{ position: "relative", background: "none", border: "none", cursor: "pointer", color: "var(--primary)", padding: "4px" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.1)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
              <CartIcon />
              {cartCount > 0 && (
                <span style={{ position: "absolute", top: "-4px", right: "-4px", background: "var(--accent)", color: "#fff", borderRadius: "9999px", width: "18px", height: "18px", fontSize: "0.65rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile: hamburger + cart */}
          <div style={{ display: "none", alignItems: "center", gap: "16px" }} className="mobile-nav">
            <button onClick={() => router.push("/checkout")} style={{ position: "relative", background: "none", border: "none", cursor: "pointer", color: "var(--primary)" }}>
              <CartIcon />
              {cartCount > 0 && (
                <span style={{ position: "absolute", top: "-4px", right: "-4px", background: "var(--accent)", color: "#fff", borderRadius: "9999px", width: "18px", height: "18px", fontSize: "0.65rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setMobileNavOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--primary)" }}>
              <MenuIcon />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile nav overlay */}
      {mobileNavOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, backgroundColor: "var(--bg)", display: "flex", flexDirection: "column", padding: "32px", gap: "32px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <img src="/logo.png" alt="Zeppoli Bakers" style={{ height: "36px", objectFit: "contain" }} />
            <button onClick={() => setMobileNavOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--primary)" }}>
              <CloseIcon />
            </button>
          </div>
          {["Flavours", "Gifts", "Catalogue", "Our Story", "Contact"].map((l) => (
            <button key={l} onClick={() => {
              setMobileNavOpen(false);
              if (["Flavours", "Gifts", "Catalogue"].includes(l)) router.push("/shop");
              else if (l === "Our Story") document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" });
              else document.getElementById("newsletter-section")?.scrollIntoView({ behavior: "smooth" });
            }}
              style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 600, color: "var(--text)", textAlign: "left" }}>
              {l}
            </button>
          ))}
        </div>
      )}

      {/* ───────── HERO ───────── */}
      <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "80px 48px 96px", display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "64px", alignItems: "center", minHeight: "85vh" }} className="hero-grid">
        {/* Text side */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, color: "var(--accent)", fontFamily: "'Nunito Sans', sans-serif" }}>
            Made in India · Baked Fresh Daily
          </span>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3rem, 5vw, 5.5rem)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.02em", color: "var(--text)", margin: 0 }}>
            Celebrate<br />
            <span style={{ color: "var(--primary)" }}>in layers,</span><br />
            taste pure joy.
          </h1>
          <p style={{ fontSize: "1.1rem", lineHeight: 1.7, color: "var(--muted)", maxWidth: "400px", margin: 0 }}>
            Artisan cakes crafted to mark your most cherished moments. Every slice tells a story worth savouring.
          </p>

          {/* Trust bar */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", fontSize: "0.82rem", color: "var(--muted)", fontWeight: 500 }}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <StarIcon filled /> <StarIcon filled /> <StarIcon filled /> <StarIcon filled /> <StarIcon filled />
              <span style={{ marginLeft: "4px", color: "var(--text)" }}>4.9 / 5</span>
            </span>
            <span>·</span>
            <span>8,400+ happy customers</span>
            <span>·</span>
            <span>Free delivery above ₹799</span>
          </div>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button onClick={() => router.push("/shop")}
              style={{ padding: "16px 40px", borderRadius: "12px", border: "none", cursor: "pointer", background: "var(--primary)", color: "#FAF5EC", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 600, fontSize: "0.95rem", letterSpacing: "0.03em", boxShadow: "0 12px 32px -10px #8B6B4A50", transition: "transform 200ms cubic-bezier(0.4,0,0.2,1), box-shadow 200ms" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 18px 40px -10px #8B6B4A70"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 12px 32px -10px #8B6B4A50"; }}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}>
              Shop the Collection
            </button>
            <button onClick={() => document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" })}
              style={{ padding: "16px 32px", borderRadius: "12px", border: "2px solid var(--surface)", cursor: "pointer", background: "transparent", color: "var(--primary)", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 600, fontSize: "0.95rem", transition: "transform 200ms cubic-bezier(0.4,0,0.2,1), border-color 200ms" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.borderColor = "var(--primary)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = "var(--surface)"; }}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}>
              Our Story
            </button>
          </div>
        </div>

        {/* Hero product image — dominant side */}
        <div style={{ position: "relative" }}>
          <div style={{ overflow: "hidden", borderRadius: "24px", boxShadow: "0 60px 100px -20px #8B6B4A40" }}>
            <img src="/product-1.jpg" alt="Zeppoli Bakers signature celebration cake" style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", transition: "transform 700ms cubic-bezier(0.4,0,0.2,1)", display: "block" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
          </div>
          {/* Floating price badge */}
          <div style={{ position: "absolute", bottom: "32px", left: "-24px", background: "var(--bg)", borderRadius: "16px", padding: "16px 24px", boxShadow: "0 12px 40px -8px #8B6B4A30", display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--muted)", fontWeight: 600 }}>Starting from</span>
            <span style={{ fontSize: "1.6rem", fontWeight: 700, fontFamily: "'Cormorant Garamond', serif", color: "var(--accent)" }}>₹299</span>
          </div>
          {/* Decorative dot */}
          <div style={{ position: "absolute", top: "-16px", right: "-16px", width: "80px", height: "80px", borderRadius: "9999px", background: "var(--surface)", opacity: 0.5 }} />
        </div>
      </section>

      {/* ───────── FEATURE HIGHLIGHT (Signature Element) ───────── */}
      <section id="about-section" className="reveal" style={{ backgroundColor: "var(--primary)", padding: "80px 48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "48px", textAlign: "center" }} className="feature-grid">
          {[
            { icon: "🎂", label: "100% Fresh", sub: "Baked and dispatched same day" },
            { icon: "🇮🇳", label: "Made in India", sub: "Proudly crafted in our Mumbai studio" },
            { icon: "🥚", label: "Eggless Options", sub: "Available on every flavour, no extra cost" },
            { icon: "📦", label: "Free Delivery", sub: "On orders above ₹799 in select cities" },
          ].map((f) => (
            <div key={f.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
              <div style={{ width: "56px", height: "56px", borderRadius: "9999px", background: "rgba(250,245,236,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FAF5EC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {f.label === "100% Fresh" && <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />}
                  {f.label === "Made in India" && <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>}
                  {f.label === "Eggless Options" && <><circle cx="12" cy="12" r="10" /><path d="M8 12l3 3 5-5" /></>}
                  {f.label === "Free Delivery" && <><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>}
                </svg>
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 600, color: "#FAF5EC", margin: 0 }}>{f.label}</h3>
              <p style={{ fontSize: "0.85rem", color: "rgba(250,245,236,0.72)", lineHeight: 1.6, margin: 0, maxWidth: "180px" }}>{f.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── LOOKBOOK GALLERY ───────── */}
      <section className="reveal" style={{ padding: "96px 48px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, color: "var(--accent)" }}>Lookbook</span>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text)", marginTop: "12px", marginBottom: 0 }}>
            Every cake, a canvas.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "auto auto", gap: "16px", alignItems: "start" }} className="lookbook-grid">
          {lookbookImgs.map((img, i) => (
            <div key={i} style={{ overflow: "hidden", borderRadius: "20px", gridRow: img.tall ? "span 2" : "span 1" }}
              onMouseEnter={e => { (e.currentTarget.querySelector("img") as HTMLElement).style.transform = "scale(1.06)"; }}
              onMouseLeave={e => { (e.currentTarget.querySelector("img") as HTMLElement).style.transform = "scale(1)"; }}>
              <img src={img.src} alt={img.alt} style={{ width: "100%", objectFit: "cover", aspectRatio: img.tall ? "2/3" : "1/1", transition: "transform 700ms cubic-bezier(0.4,0,0.2,1)", display: "block" }} />
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <button onClick={() => router.push("/shop")}
            style={{ padding: "14px 36px", borderRadius: "12px", border: "2px solid var(--primary)", background: "transparent", color: "var(--primary)", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 600, fontSize: "0.95rem", cursor: "pointer", transition: "transform 200ms cubic-bezier(0.4,0,0.2,1), background 200ms" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "#FAF5EC"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--primary)"; }}
            onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}>
            View All Cakes
          </button>
        </div>
      </section>

      {/* ───────── FEATURED PRODUCTS ───────── */}
      <section className="reveal" style={{ backgroundColor: "var(--surface)", padding: "96px 48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "56px" }}>
            <div>
              <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, color: "var(--primary)" }}>Bestsellers</span>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text)", marginTop: "8px", marginBottom: 0 }}>
                Our most-loved cakes
              </h2>
            </div>
            <button onClick={() => router.push("/shop")}
              style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.9rem", fontWeight: 600, color: "var(--primary)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
              See all →
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "32px" }} className="products-grid">
            {products.map((p) => (
              <article key={p.id}
                style={{ cursor: "pointer", transition: "transform 300ms cubic-bezier(0.4,0,0.2,1)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
                <div style={{ overflow: "hidden", borderRadius: "16px", marginBottom: "16px", background: "var(--bg)" }}
                  onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}>
                  <img src={p.img} alt={p.name} style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", transition: "transform 600ms cubic-bezier(0.4,0,0.2,1)", display: "block" }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
                </div>
                <div onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: "1.1rem", color: "var(--text)", margin: "0 0 4px 0", textTransform: "capitalize" }}>{p.name}</h3>
                  <p style={{ color: "var(--accent)", fontWeight: 600, fontSize: "1rem", margin: "0 0 12px 0" }}>₹{p.price.toLocaleString("en-IN")}</p>
                </div>
                <button
                  onClick={() => handleAddToCart(p)}
                  style={{ width: "100%", padding: "10px", borderRadius: "10px", border: "2px solid var(--primary)", background: addedId === p.id ? "var(--primary)" : "transparent", color: addedId === p.id ? "#FAF5EC" : "var(--primary)", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", transition: "transform 200ms cubic-bezier(0.4,0,0.2,1), background 200ms, color 200ms" }}
                  onMouseEnter={e => { if (addedId !== p.id) { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "#FAF5EC"; } }}
                  onMouseLeave={e => { if (addedId !== p.id) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--primary)"; } }}
                  onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                  onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}>
                  {addedId === p.id ? "✓ Added to Cart" : "Add to Cart"}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FAQ ACCORDION ───────── */}
      <section className="reveal" style={{ padding: "96px 48px", maxWidth: "860px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, color: "var(--accent)" }}>Got questions?</span>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text)", marginTop: "12px", marginBottom: 0 }}>
            Everything you need to know
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderTop: i === 0 ? "1px solid rgba(139,107,74,0.2)" : "none", borderBottom: "1px solid rgba(139,107,74,0.2)" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontWeight: 600, color: "var(--text)", textAlign: "left", lineHeight: 1.4 }}>{faq.q}</span>
                <span style={{ color: "var(--primary)", flexShrink: 0 }}><ChevronDown open={openFaq === i} /></span>
              </button>
              <div style={{ overflow: "hidden", maxHeight: openFaq === i ? "300px" : "0", transition: "max-height 400ms cubic-bezier(0.4,0,0.2,1)" }}>
                <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--muted)", paddingBottom: "24px", margin: 0 }}>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── CUSTOMER REVIEWS ───────── */}
      <section className="reveal" style={{ backgroundColor: "var(--bg)", padding: "96px 48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, color: "var(--accent)" }}>Reviews</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text)", marginTop: "12px", marginBottom: 0 }}>
              Loved by 8,400+ customers
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px" }} className="reviews-grid">
            {reviews.map((r, i) => (
              <div key={i} className="reveal" style={{ background: "var(--surface)", borderRadius: "20px", padding: "32px", display: "flex", flexDirection: "column", gap: "20px", transition: "transform 300ms cubic-bezier(0.4,0,0.2,1), box-shadow 300ms" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 24px 48px -12px #8B6B4A40"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>
                <div style={{ display: "flex", gap: "4px" }}>
                  {[...Array(r.rating)].map((_, s) => <StarIcon key={s} filled />)}
                </div>
                <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--text)", margin: 0, fontStyle: "italic" }}>"{r.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "auto" }}>
                  <div style={{ overflow: "hidden", borderRadius: "9999px", width: "44px", height: "44px", flexShrink: 0 }}>
                    <img src={r.img} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--text)", margin: 0 }}>{r.name}</p>
                    <p style={{ fontSize: "0.8rem", color: "var(--muted)", margin: 0 }}>{r.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── NEWSLETTER ───────── */}
      <section id="newsletter-section" className="reveal" style={{ background: "var(--primary)", padding: "96px 48px" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", gap: "24px", alignItems: "center" }}>
          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, color: "rgba(250,245,236,0.65)" }}>Stay Sweet</span>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "#FAF5EC", margin: 0, lineHeight: 1.1 }}>
            Fresh cakes, first in your inbox.
          </h2>
          <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "rgba(250,245,236,0.72)", margin: 0 }}>
            New flavours, seasonal specials, and members-only offers — delivered before anyone else hears about them.
          </p>
          {subscribed ? (
            <div style={{ background: "rgba(250,245,236,0.15)", borderRadius: "12px", padding: "20px 32px", color: "#FAF5EC", fontWeight: 600, fontSize: "1rem" }}>
              🎂 You're on the list! Expect something sweet soon.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "0", width: "100%", maxWidth: "480px", borderRadius: "12px", overflow: "hidden", boxShadow: "0 8px 32px -8px rgba(0,0,0,0.2)" }}>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" required
                style={{ flex: 1, padding: "16px 20px", border: "none", outline: "none", fontFamily: "'Nunito Sans', sans-serif", fontSize: "0.95rem", background: "#FAF5EC", color: "var(--text)" }} />
              <button type="submit"
                style={{ padding: "16px 28px", background: "var(--accent)", color: "#FAF5EC", border: "none", cursor: "pointer", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 600, fontSize: "0.9rem", whiteSpace: "nowrap", transition: "transform 200ms cubic-bezier(0.4,0,0.2,1)" }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}>
                Subscribe
              </button>
            </form>
          )}
          <p style={{ fontSize: "0.78rem", color: "rgba(250,245,236,0.5)", margin: 0 }}>No spam, ever. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer style={{ backgroundColor: "#1A1A1A", padding: "64px 48px 40px", color: "rgba(250,245,236,0.7)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "48px", marginBottom: "56px" }} className="footer-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <img src="/logo.png" alt="Zeppoli Bakers" style={{ height: "32px", objectFit: "contain", opacity: 0.85, alignSelf: "flex-start" }} />
              <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "rgba(250,245,236,0.55)", maxWidth: "280px", margin: 0 }}>
                Celebrate in layers, taste pure joy. Artisan cakes baked fresh in our Mumbai studio, shipped with love across India.
              </p>
            </div>

            {[
              { title: "Shop", links: ["All Cakes", "Birthday Cakes", "Wedding Cakes", "Custom Orders"] },
              { title: "Company", links: ["Our Story", "Our Bakers", "Sustainability", "Press"] },
              { title: "Help", links: ["FAQs", "Delivery Info", "Returns", "Contact Us"] },
            ].map((col) => (
              <div key={col.title} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 600, color: "#FAF5EC", margin: 0 }}>{col.title}</h4>
                {col.links.map((l) => (
                  <button key={l} onClick={() => {
                    if (col.title === "Shop") router.push("/shop");
                    else if (l === "FAQs") document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" });
                    else if (l === "Contact Us") document.getElementById("newsletter-section")?.scrollIntoView({ behavior: "smooth" });
                  }}
                    style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", color: "rgba(250,245,236,0.55)", fontSize: "0.875rem", padding: 0, fontFamily: "'Nunito Sans', sans-serif", transition: "color 200ms" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#FAF5EC")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(250,245,236,0.55)")}>
                    {l}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid rgba(250,245,236,0.1)", paddingTop: "32px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <p style={{ fontSize: "0.8rem", margin: 0, color: "rgba(250,245,236,0.35)" }}>© 2024 Zeppoli Bakers. All rights reserved. Made with love in India.</p>
            <div style={{ display: "flex", gap: "24px", fontSize: "0.8rem", color: "rgba(250,245,236,0.35)" }}>
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ───────── RESPONSIVE STYLES ───────── */}
      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; padding: 48px 24px 64px !important; gap: 40px !important; min-height: auto !important; }
          .feature-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 32px !important; }
          .lookbook-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .products-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 24px !important; }
          .reviews-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
          .desktop-nav { display: none !important; }
          .mobile-nav { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-nav { display: none !important; }
        }
        @media (max-width: 480px) {
          .feature-grid { grid-template-columns: 1fr !important; }
          .products-grid { grid-template-columns: 1fr !important; }
          .lookbook-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}