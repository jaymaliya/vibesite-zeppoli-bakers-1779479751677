"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect } from "react";
import { useCart } from "../../components/CartContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items = [], clearCart } = useCart() ?? {};
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pin: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placing, setPlacing] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = "https://fonts.googleapis.com";
    document.head.appendChild(link);
    const link2 = document.createElement("link");
    link2.rel = "stylesheet";
    link2.href =
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Nunito+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link2);
  }, []);

  const normalizedItems = items.map((item) => ({
    ...item,
    price: item.price === 0 ? 899 : item.price,
  }));

  const subtotal = normalizedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "A valid email is required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone))
      e.phone = "Enter a valid 10-digit phone number";
    if (!form.address.trim()) e.address = "Delivery address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.state.trim()) e.state = "State is required";
    if (!form.pin.trim() || !/^\d{6}$/.test(form.pin))
      e.pin = "Enter a valid 6-digit PIN code";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const loadRazorpay = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if ((window as any).Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async () => {
    if (!validate()) return;
    setPlacing(true);
    try {
      let order: any = { amount: total * 100 };
      try {
        const res = await fetch("/api/payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount: total }),
        });
        if (res.ok) order = await res.json();
      } catch (_) {}

      const loaded = await loadRazorpay();
      if (!loaded) {
        alert("Payment gateway failed to load. Please try again.");
        setPlacing(false);
        return;
      }

      const options = {
        key: "rzp_test_",
        amount: order.amount || total * 100,
        currency: "INR",
        name: "ZEPPOLI BAKERS",
        description: "Celebrate in layers, taste pure joy",
        image: "/logo.png",
        handler: function () {
          clearCart?.();
          router.push("/");
        },
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        notes: {
          address: `${form.address}, ${form.city}, ${form.state} - ${form.pin}`,
        },
        theme: {
          color: "#8B6B4A",
        },
        modal: {
          ondismiss: () => setPlacing(false),
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      setPlacing(false);
    }
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: `1.5px solid ${errors[field] ? "#c0392b" : "rgba(139,107,74,0.25)"}`,
    background: "rgba(255,255,255,0.7)",
    color: "var(--text)",
    fontFamily: "'Nunito Sans', sans-serif",
    fontSize: "0.9375rem",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    boxSizing: "border-box",
  });

  const labelStyle: React.CSSProperties = {
    display: "block",
    marginBottom: "6px",
    fontFamily: "'Nunito Sans', sans-serif",
    fontSize: "0.8125rem",
    fontWeight: 600,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    color: "var(--muted)",
  };

  const errorStyle: React.CSSProperties = {
    fontFamily: "'Nunito Sans', sans-serif",
    fontSize: "0.75rem",
    color: "#c0392b",
    marginTop: "4px",
  };

  if (normalizedItems.length === 0) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "var(--bg)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "64px 24px",
          fontFamily: "'Nunito Sans', sans-serif",
        }}
      >
        <style>{`
          :root {
            --bg: #FAF5EC;
            --surface: #D4B896;
            --primary: #8B6B4A;
            --accent: #C58B4A;
            --text: #1A1A1A;
            --muted: #B09A82;
          }
        `}</style>
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "rgba(139,107,74,0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "24px",
          }}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8B6B4A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </div>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2rem,4vw,2.75rem)",
            fontWeight: 600,
            color: "var(--text)",
            marginBottom: "12px",
            letterSpacing: "-0.02em",
            textAlign: "center",
          }}
        >
          Your cart is empty
        </h2>
        <p
          style={{
            color: "var(--muted)",
            fontSize: "1rem",
            lineHeight: 1.7,
            marginBottom: "32px",
            textAlign: "center",
            maxWidth: "360px",
          }}
        >
          Looks like you haven't added any cakes yet. Let's fix that!
        </p>
        <button
          onClick={() => router.push("/shop")}
          style={{
            padding: "14px 40px",
            borderRadius: "12px",
            border: "none",
            background: "var(--primary)",
            color: "#fff",
            fontFamily: "'Nunito Sans', sans-serif",
            fontWeight: 700,
            fontSize: "0.9375rem",
            letterSpacing: "0.04em",
            cursor: "pointer",
            boxShadow: "0 8px 24px -8px rgba(139,107,74,0.45)",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.02)";
            e.currentTarget.style.boxShadow =
              "0 12px 32px -8px rgba(139,107,74,0.55)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow =
              "0 8px 24px -8px rgba(139,107,74,0.45)";
          }}
          onMouseDown={(e) =>
            (e.currentTarget.style.transform = "scale(0.98)")
          }
          onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
    >
      <style>{`
        :root {
          --bg: #FAF5EC;
          --surface: #D4B896;
          --primary: #8B6B4A;
          --accent: #C58B4A;
          --text: #1A1A1A;
          --muted: #B09A82;
        }
        * { box-sizing: border-box; }
        input:focus, select:focus, textarea:focus {
          border-color: var(--accent) !important;
          box-shadow: 0 0 0 3px rgba(197,139,74,0.18) !important;
          outline: none !important;
        }
        input:focus-visible, select:focus-visible, button:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
        .checkout-grid {
          display: grid;
          grid-template-columns: 1fr 420px;
          gap: 48px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 48px 96px;
          align-items: start;
        }
        @media (max-width: 1024px) {
          .checkout-grid {
            grid-template-columns: 1fr;
            padding: 48px 24px 80px;
            gap: 40px;
          }
        }
        @media (max-width: 640px) {
          .checkout-grid {
            padding: 32px 16px 64px;
            gap: 32px;
          }
        }
        .two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        @media (max-width: 480px) {
          .two-col {
            grid-template-columns: 1fr;
          }
        }
        .sticky-summary {
          position: sticky;
          top: 24px;
        }
        @media (max-width: 1024px) {
          .sticky-summary {
            position: static;
          }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up {
          animation: fadeUp 0.5s ease both;
        }
        .item-row:hover {
          background: rgba(139,107,74,0.05) !important;
        }
      `}</style>

      {/* Navbar */}
      <nav
        style={{
          background: "var(--primary)",
          padding: "0 48px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 2px 16px rgba(139,107,74,0.2)",
        }}
      >
        <div
          style={{
            padding: "4px 8px",
            borderRadius: "8px",
            background: "rgba(255,255,255,0.12)",
            cursor: "pointer",
          }}
          onClick={() => router.push("/")}
        >
          <img
            src="/logo.png"
            alt="ZEPPOLI BAKERS logo"
            style={{ height: "40px", objectFit: "contain" }}
          />
        </div>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.5rem",
            fontWeight: 600,
            color: "#fff",
            letterSpacing: "0.02em",
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          Checkout
        </span>
        <button
          onClick={() => router.push("/")}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "rgba(255,255,255,0.8)",
            fontFamily: "'Nunito Sans', sans-serif",
            fontSize: "0.875rem",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,1)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,0.8)")
          }
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </button>
      </nav>

      {/* Breadcrumb */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px 48px 0",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "0.8125rem",
          color: "var(--muted)",
          fontFamily: "'Nunito Sans', sans-serif",
        }}
      >
        <span
          onClick={() => router.push("/")}
          style={{ cursor: "pointer", textDecoration: "underline" }}
        >
          Home
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
        <span
          onClick={() => router.push("/shop")}
          style={{ cursor: "pointer", textDecoration: "underline" }}
        >
          Shop
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
        <span style={{ color: "var(--text)", fontWeight: 600 }}>Checkout</span>
      </div>

      {/* Main grid */}
      <div className="checkout-grid">
        {/* LEFT: Form */}
        <div className="fade-up">
          {/* Section heading */}
          <div style={{ marginBottom: "40px" }}>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2rem,3.5vw,2.75rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--text)",
                marginBottom: "8px",
              }}
            >
              Delivery Details
            </h1>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9375rem",
                lineHeight: 1.6,
              }}
            >
              We'll bake it fresh and bring it right to your door.
            </p>
          </div>

          {/* Progress steps */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0",
              marginBottom: "40px",
            }}
          >
            {["Cart", "Details", "Payment"].map((step, i) => (
              <div
                key={step}
                style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : "none" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: i === 0 ? "var(--surface)" : i === 1 ? "var(--primary)" : "transparent",
                      border: i === 2 ? "2px solid var(--muted)" : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: i === 1 ? "#fff" : i === 0 ? "var(--primary)" : "var(--muted)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                    }}
                  >
                    {i === 0 ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: "0.8125rem",
                      fontWeight: i === 1 ? 700 : 500,
                      color: i === 1 ? "var(--primary)" : "var(--muted)",
                    }}
                  >
                    {step}
                  </span>
                </div>
                {i < 2 && (
                  <div
                    style={{
                      flex: 1,
                      height: "2px",
                      background:
                        i === 0
                          ? "var(--surface)"
                          : "rgba(139,107,74,0.15)",
                      margin: "0 12px",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Form card */}
          <div
            style={{
              background: "rgba(255,255,255,0.65)",
              borderRadius: "20px",
              padding: "40px",
              border: "1px solid rgba(139,107,74,0.12)",
              boxShadow: "0 8px 40px -12px rgba(139,107,74,0.15)",
              backdropFilter: "blur(8px)",
            }}
          >
            {/* Personal info */}
            <div style={{ marginBottom: "32px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: "rgba(197,139,74,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C58B4A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Personal Information
                </h2>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Priya Sharma"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    style={inputStyle("name")}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "var(--accent)";
                      e.currentTarget.style.boxShadow =
                        "0 0 0 3px rgba(197,139,74,0.18)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = errors.name
                        ? "#c0392b"
                        : "rgba(139,107,74,0.25)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                  {errors.name && <p style={errorStyle}>{errors.name}</p>}
                </div>

                <div className="two-col">
                  <div>
                    <label style={labelStyle}>Email Address *</label>
                    <input
                      type="email"
                      placeholder="priya@email.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      style={inputStyle("email")}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "var(--accent)";
                        e.currentTarget.style.boxShadow =
                          "0 0 0 3px rgba(197,139,74,0.18)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = errors.email
                          ? "#c0392b"
                          : "rgba(139,107,74,0.25)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />
                    {errors.email && <p style={errorStyle}>{errors.email}</p>}
                  </div>
                  <div>
                    <label style={labelStyle}>Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="10-digit number"
                      value={form.phone}
                      maxLength={10}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          phone: e.target.value.replace(/\D/g, ""),
                        }))
                      }
                      style={inputStyle("phone")}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "var(--accent)";
                        e.currentTarget.style.boxShadow =
                          "0 0 0 3px rgba(197,139,74,0.18)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = errors.phone
                          ? "#c0392b"
                          : "rgba(139,107,74,0.25)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />
                    {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div
              style={{
                height: "1px",
                background: "rgba(139,107,74,0.12)",
                marginBottom: "32px",
              }}
            />

            {/* Delivery address */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: "rgba(197,139,74,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C58B4A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Delivery Address
                </h2>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div>
                  <label style={labelStyle}>Street Address *</label>
                  <textarea
                    placeholder="House/Flat no., Street, Locality"
                    value={form.address}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, address: e.target.value }))
                    }
                    rows={2}
                    style={{
                      ...inputStyle("address"),
                      resize: "vertical",
                      minHeight: "72px",
                      lineHeight: 1.6,
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "var(--accent)";
                      e.currentTarget.style.boxShadow =
                        "0 0 0 3px rgba(197,139,74,0.18)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = errors.address
                        ? "#c0392b"
                        : "rgba(139,107,74,0.25)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                  {errors.address && (
                    <p style={errorStyle}>{errors.address}</p>
                  )}
                </div>

                <div className="two-col">
                  <div>
                    <label style={labelStyle}>City *</label>
                    <input
                      type="text"
                      placeholder="Mumbai"
                      value={form.city}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, city: e.target.value }))
                      }
                      style={inputStyle("city")}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "var(--accent)";
                        e.currentTarget.style.boxShadow =
                          "0 0 0 3px rgba(197,139,74,0.18)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = errors.city
                          ? "#c0392b"
                          : "rgba(139,107,74,0.25)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />
                    {errors.city && <p style={errorStyle}>{errors.city}</p>}
                  </div>
                  <div>
                    <label style={labelStyle}>State *</label>
                    <input
                      type="text"
                      placeholder="Maharashtra"
                      value={form.state}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, state: e.target.value }))
                      }
                      style={inputStyle("state")}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "var(--accent)";
                        e.currentTarget.style.boxShadow =
                          "0 0 0 3px rgba(197,139,74,0.18)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = errors.state
                          ? "#c0392b"
                          : "rgba(139,107,74,0.25)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />
                    {errors.state && <p style={errorStyle}>{errors.state}</p>}
                  </div>
                </div>

                <div style={{ maxWidth: "200px" }}>
                  <label style={labelStyle}>PIN Code *</label>
                  <input
                    type="text"
                    placeholder="400001"
                    value={form.pin}
                    maxLength={6}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        pin: e.target.value.replace(/\D/g, ""),
                      }))
                    }
                    style={inputStyle("pin")}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "var(--accent)";
                      e.currentTarget.style.boxShadow =
                        "0 0 0 3px rgba(197,139,74,0.18)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = errors.pin
                        ? "#c0392b"
                        : "rgba(139,107,74,0.25)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                  {errors.pin && <p style={errorStyle}>{errors.pin}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Delivery promise strip */}
          <div
            style={{
              marginTop: "24px",
              padding: "16px 24px",
              borderRadius: "12px",
              background: "rgba(139,107,74,0.06)",
              border: "1px solid rgba(139,107,74,0.12)",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C58B4A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: 0 }}
            >
              <rect x="1" y="3" width="15" height="13" rx="2" />
              <path d="M16 8h4l3 5v3h-7V8z" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <p
              style={{
                fontSize: "0.875rem",
                color: "var(--muted)",
                lineHeight: 1.5,
              }}
            >
              <strong style={{ color: "var(--text)" }}>
                Same-day delivery
              </strong>{" "}
              available in Mumbai, Delhi, Bangalore &amp; Chennai for orders
              placed before 12 PM.
            </p>
          </div>
        </div>

        {/* RIGHT: Order Summary */}
        <div className="sticky-summary fade-up" style={{ animationDelay: "0.1s" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.75)",
              borderRadius: "20px",
              border: "1px solid rgba(139,107,74,0.14)",
              boxShadow: "0 8px 40px -12px rgba(139,107,74,0.18)",
              overflow: "hidden",
              backdropFilter: "blur(8px)",
            }}
          >
            {/* Summary header */}
            <div
              style={{
                background: "var(--primary)",
                padding: "24px 28px",
              }}
            >
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "#fff",
                  letterSpacing: "-0.01em",
                }}
              >
                Your Order
              </h2>
              <p
                style={{
                  color: "rgba(255,255,255,0.75)",
                  fontSize: "0.8125rem",
                  marginTop: "4px",
                }}
              >
                {normalizedItems.length} item{normalizedItems.length !== 1 ? "s" : ""} —
                Review before paying
              </p>
            </div>

            {/* Items list */}
            <div style={{ padding: "8px 0" }}>
              {normalizedItems.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="item-row"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "14px 24px",
                    transition: "background 0.2s ease",
                    borderRadius: "0",
                  }}
                >
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "12px",
                      overflow: "hidden",
                      flexShrink: 0,
                      border: "2px solid rgba(139,107,74,0.12)",
                    }}
                  >
                    <img
                      src={item.image || "/product-1.jpg"}
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "var(--text)",
                        lineHeight: 1.3,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.name}
                    </p>
                    <p
                      style={{
                        fontSize: "0.8125rem",
                        color: "var(--muted)",
                        marginTop: "2px",
                      }}
                    >
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <div style={{ flexShrink: 0, textAlign: "right" }}>
                    <p
                      style={{
                        fontWeight: 700,
                        fontSize: "0.9375rem",
                        color: "var(--accent)",
                      }}
                    >
                      ₹
                      {(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--muted)",
                        marginTop: "2px",
                      }}
                    >
                      ₹{item.price.toLocaleString("en-IN")} each
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div
              style={{
                height: "1px",
                background: "rgba(139,107,74,0.1)",
                margin: "0 24px",
              }}
            />

            {/* Totals */}
            <div style={{ padding: "20px 24px" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.875rem",
                    color: "var(--muted)",
                  }}
                >
                  <span>Subtotal</span>
                  <span style={{ color: "var(--text)", fontWeight: 500 }}>
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.875rem",
                    color: "var(--muted)",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    Shipping
                    {shipping === 0 && (
                      <span
                        style={{
                          background: "rgba(197,139,74,0.15)",
                          color: "var(--accent)",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          padding: "2px 6px",
                          borderRadius: "999px",
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                        }}
                      >
                        FREE
                      </span>
                    )}
                  </span>
                  <span
                    style={{
                      color: shipping === 0 ? "#2d8a47" : "var(--text)",
                      fontWeight: 500,
                    }}
                  >
                    {shipping === 0
                      ? "₹0"
                      : `₹${shipping.toLocaleString("en-IN")}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--muted)",
                      background: "rgba(139,107,74,0.06)",
                      padding: "8px 12px",
                      borderRadius: "8px",
                      lineHeight: 1.5,
                    }}
                  >
                    Add ₹{(500 - subtotal).toLocaleString("en-IN")} more for
                    free shipping!
                  </p>
                )}
              </div>

              {/* Total row */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: "16px",
                  borderTop: "2px solid rgba(139,107,74,0.12)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "var(--text)",
                  }}
                >
                  Total
                </span>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "var(--primary)",
                  }}
                >
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Divider */}
            <div
              style={{
                height: "1px",
                background: "rgba(139,107,74,0.1)",
                margin: "0 24px",
              }}
            />

            {/* Trust signals */}
            <div style={{ padding: "16px 24px" }}>
              {[
                {
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2d8a47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  ),
                  text: "100% Secure Payment",
                  color: "#2d8a47",
                },
                {
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C58B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  ),
                  text: "Made fresh in India — always",
                  color: "var(--accent)",
                },
                {
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8B6B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                      <polyline points="17 6 23 6 23 12" />
                    </svg>
                  ),
                  text: "Free returns within 24 hours",
                  color: "var(--primary)",
                },
              ].map((t, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "6px 0",
                    fontSize: "0.8125rem",
                    color: "var(--muted)",
                  }}
                >
                  <span style={{ flexShrink: 0 }}>{t.icon}</span>
                  <span>{t.text}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ padding: "8px 24px 28px" }}>
              <button
                onClick={handlePlaceOrder}
                disabled={placing}
                style={{
                  width: "100%",
                  padding: "18px 32px",
                  borderRadius: "12px",
                  border: "none",
                  background: placing
                    ? "rgba(139,107,74,0.5)"
                    : "var(--primary)",
                  color: "#fff",
                  fontFamily: "'Nunito Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  letterSpacing: "0.02em",
                  cursor: placing ? "not-allowed" : "pointer",
                  boxShadow: placing
                    ? "none"
                    : "0 10px 32px -8px rgba(139,107,74,0.5)",
                  transition:
                    "transform 0.2s cubic-bezier(0.4,0,0.2,1), box-shadow 0.2s cubic-bezier(0.4,0,0.2,1), background 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                }}
                onMouseEnter={(e) => {
                  if (!placing) {
                    e.currentTarget.style.transform = "scale(1.02)";
                    e.currentTarget.style.boxShadow =
                      "0 14px 40px -8px rgba(139,107,74,0.6)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 32px -8px rgba(139,107,74,0.5)";
                }}
                onMouseDown={(e) => {
                  if (!placing)
                    e.currentTarget.style.transform = "scale(0.98)";
                }}
                onMouseUp={(e) => {
                  if (!placing)
                    e.currentTarget.style.transform = "scale(1.02)";
                }}
              >
                {placing ? (
                  <>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        animation: "spin 1s linear infinite",
                      }}
                    >
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Preparing your order…
                  </>
                ) : (
                  <>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                      <line x1="1" y1="10" x2="23" y2="10" />
                    </svg>
                    Place Order / Pay Now
                  </>
                )}
              </button>

              <p
                style={{
                  textAlign: "center",
                  fontSize: "0.75rem",
                  color: "var(--muted)",
                  marginTop: "12px",
                  lineHeight: 1.5,
                }}
              >
                By placing your order, you agree to our{" "}
                <span
                  style={{
                    color: "var(--primary)",
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Terms &amp; Conditions
                </span>
              </p>
            </div>
          </div>

          {/* Payment methods */}
          <div
            style={{
              marginTop: "20px",
              padding: "16px 20px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.5)",
              border: "1px solid rgba(139,107,74,0.1)",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <p
              style={{
                fontSize: "0.75rem",
                color: "var(--muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontWeight: 600,
                textAlign: "center",
              }}
            >
              We accept
            </p>
            <div
              style={{
                display: "flex",
                gap: "8px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {["UPI", "Cards", "Net Banking", "Wallets", "EMI"].map((method) => (
                <span
                  key={method}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "8px",
                    background: "rgba(139,107,74,0.08)",
                    border: "1px solid rgba(139,107,74,0.15)",
                    fontSize: "0.75rem",
                    color: "var(--primary)",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                  }}
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Spin animation */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}