import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  ShieldCheck,
  Truck,
  CreditCard,
  Heart,
  ChevronRight,
  X,
  Moon,
  Globe2,
  LampDesk,
  Flame,
  Gift,
  Instagram,
  PlayCircle,
  Sun
} from "lucide-react";

/**
 * DeskNova Cozy Desk Accessories Store (Front‑end only)
 * Warm cozy aesthetic + conversion sections + dark/light mode.
 *
 * What you have here:
 * - Full storefront UI (products, search, categories)
 * - New drops / Best sellers / Bundles / Reviews
 * - Cart drawer (add/remove/qty, totals, free shipping)
 * - Theme toggle (soft dark + warm light)
 *   • smooth transition
 *   • remembers choice via localStorage
 * - Safe Stripe hosted checkout call to /api/checkout (won’t crash if missing)
 */

const PRODUCTS = [
  {
    id: "neon-cloud-01",
    title: "Neon Cloud Desk Light",
    category: "Neon & Ambient",
    price: 129,
    compareAt: 189,
    rating: 4.8,
    reviews: 1423,
    tags: ["Best seller", "USB‑C"],
    image:
      "https://images.unsplash.com/photo-1526481280695-3c687fd5436e?q=80&w=1600&auto=format&fit=crop",
    desc: "Soft glow neon for cozy setups. 3 brightness levels."
  },
  {
    id: "earth-ball-02",
    title: "Floating Earth Globe Lamp",
    category: "Lamps & Lighting",
    price: 219,
    compareAt: 299,
    rating: 4.7,
    reviews: 688,
    tags: ["Limited", "Magnetic float"],
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1600&auto=format&fit=crop",
    desc: "Levitating globe night lamp. A warm centerpiece."
  },
  {
    id: "rgb-deskbar-03",
    title: "WarmGlow Monitor Light Bar",
    category: "Lamps & Lighting",
    price: 159,
    compareAt: 229,
    rating: 4.9,
    reviews: 2103,
    tags: ["Eye‑care", "No‑glare"],
    image:
      "https://images.unsplash.com/photo-1616627982005-7b7c0c7c8867?q=80&w=1600&auto=format&fit=crop",
    desc: "Even light across your desk with zero screen glare."
  },
  {
    id: "galaxy-projector-04",
    title: "Galaxy Projector Lamp",
    category: "Neon & Ambient",
    price: 179,
    compareAt: 259,
    rating: 4.6,
    reviews: 932,
    tags: ["New", "Remote"],
    image:
      "https://images.unsplash.com/photo-1534294228306-bd54eb9a7ba8?q=80&w=1600&auto=format&fit=crop",
    desc: "Nebula + stars for stream rooms and chill nights."
  },
  {
    id: "desk-mat-05",
    title: "Premium XL Desk Mat",
    category: "Mats & Organization",
    price: 69,
    compareAt: 99,
    rating: 4.5,
    reviews: 511,
    tags: ["Water‑resistant"],
    image:
      "https://images.unsplash.com/photo-1587813369290-0914209f7e08?q=80&w=1600&auto=format&fit=crop",
    desc: "Smooth surface, stitched edges, easy clean."
  },
  {
    id: "cable-dock-06",
    title: "Magnetic Cable Dock",
    category: "Mats & Organization",
    price: 39,
    compareAt: 59,
    rating: 4.8,
    reviews: 1240,
    tags: ["Editor pick"],
    image:
      "https://images.unsplash.com/photo-1619451139092-1b3b8bc86aa7?q=80&w=1600&auto=format&fit=crop",
    desc: "Keep cables parked and tidy. Strong magnets."
  },
  {
    id: "stand-07",
    title: "Aluminum Laptop Stand",
    category: "Stands & Holders",
    price: 109,
    compareAt: 149,
    rating: 4.7,
    reviews: 870,
    tags: ["Ergonomic"],
    image:
      "https://images.unsplash.com/photo-1587731556938-38755b4803a6?q=80&w=1600&auto=format&fit=crop",
    desc: "Raises screen to eye level. Foldable and sturdy."
  },
  {
    id: "headphone-08",
    title: "Cozy Wood Headphone Stand",
    category: "Stands & Holders",
    price: 89,
    compareAt: 129,
    rating: 4.6,
    reviews: 403,
    tags: ["Desk tidy"],
    image:
      "https://images.unsplash.com/photo-1618367588411-4dcae5d2a9df?q=80&w=1600&auto=format&fit=crop",
    desc: "Warm wood finish that fits pastel / cozy setups."
  },
  {
    id: "mini-plant-09",
    title: "Mini Desk Planter Set",
    category: "Decor & Vibes",
    price: 45,
    compareAt: 69,
    rating: 4.4,
    reviews: 265,
    tags: ["Cozy"],
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop",
    desc: "Small greenery to soften your workspace."
  },
  {
    id: "candle-warmer-10",
    title: "USB Candle Warmer Lamp",
    category: "Decor & Vibes",
    price: 119,
    compareAt: 169,
    rating: 4.7,
    reviews: 311,
    tags: ["Cozy", "Warm light"],
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1600&auto=format&fit=crop",
    desc: "Safe desk candle warmer with adjustable amber glow."
  },
  {
    id: "wood-clock-11",
    title: "Minimal Wood Desk Clock",
    category: "Decor & Vibes",
    price: 79,
    compareAt: 109,
    rating: 4.6,
    reviews: 190,
    tags: ["Silent"],
    image:
      "https://images.unsplash.com/photo-1598449426314-8b02525e8733?q=80&w=1600&auto=format&fit=crop",
    desc: "Quiet clock with soft backlight for late nights."
  }
];

const CATEGORIES = [
  "All",
  "Lamps & Lighting",
  "Neon & Ambient",
  "Stands & Holders",
  "Mats & Organization",
  "Decor & Vibes"
];

const BESTSELLERS = [
  "neon-cloud-01",
  "rgb-deskbar-03",
  "cable-dock-06",
  "desk-mat-05",
  "galaxy-projector-04"
];

const NEW_DROPS = [
  "candle-warmer-10",
  "wood-clock-11",
  "earth-ball-02"
];

const BUNDLES = [
  {
    id: "bundle-cozy-starter",
    title: "Cozy Starter Bundle",
    items: ["desk-mat-05", "cable-dock-06", "mini-plant-09"],
    savePct: 15
  },
  {
    id: "bundle-night-vibes",
    title: "Night Vibes Bundle",
    items: ["galaxy-projector-04", "neon-cloud-01"],
    savePct: 12
  },
  {
    id: "bundle-focus-lighting",
    title: "Focus Lighting Bundle",
    items: ["rgb-deskbar-03", "earth-ball-02"],
    savePct: 10
  }
];

const REVIEWS = [
  {
    name: "Maha A.",
    rating: 5,
    text: "The monitor bar totally changed my desk. No headache at night and it looks clean."
  },
  {
    name: "Yousef K.",
    rating: 5,
    text: "Galaxy lamp is insane for late study sessions. Super cozy."
  },
  {
    name: "Lina S.",
    rating: 4,
    text: "Bundle was worth it. Mat + cable dock made my setup neat instantly."
  }
];

const formatAED = (n) => `AED ${Number(n).toFixed(2)}`;

export default function Store() {
  // theme with localStorage persistence
  const [theme, setTheme] = useState("dark");
  const isDark = theme === "dark";

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") setTheme(saved);
  }, []);

  function toggleTheme() {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        window.localStorage.setItem("theme", next);
      }
      return next;
    });
  }

  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [liked, setLiked] = useState(() => new Set());
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]); // {id, qty}
  const [toast, setToast] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const okCat = cat === "All" || p.category === cat;
      const okQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [query, cat]);

  const cartItems = useMemo(() => {
    return cart
      .map((c) => ({ ...c, product: PRODUCTS.find((p) => p.id === c.id) }))
      .filter(Boolean);
  }, [cart]);

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce(
      (s, i) => s + i.product.price * i.qty,
      0
    );
    const shipping = subtotal > 200 ? 0 : cartItems.length ? 20 : 0;
    const total = subtotal + shipping;
    return { subtotal, shipping, total };
  }, [cartItems]);

  function addToCart(id) {
    setCart((prev) => {
      const found = prev.find((x) => x.id === id);
      if (found)
        return prev.map((x) =>
          x.id === id ? { ...x, qty: x.qty + 1 } : x
        );
      return [...prev, { id, qty: 1 }];
    });
    setToast("Added to cart");
    setCartOpen(true);
  }

  function updateQty(id, qty) {
    setCart((prev) =>
      prev.map((x) =>
        x.id === id ? { ...x, qty: Math.max(1, qty) } : x
      )
    );
  }

  function removeItem(id) {
    setCart((prev) => prev.filter((x) => x.id !== id));
  }

  function addBundle(bundle) {
    bundle.items.forEach((pid) => addToCart(pid));
    setToast(`${bundle.title} added`);
  }

  async function checkout() {
    if (!cartItems.length) return;
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems.map((i) => ({
            id: i.id,
            qty: i.qty,
            title: i.product.title,
            price: i.product.price
          }))
        })
      });

      const contentType = res.headers.get("content-type") || "";
      if (!res.ok) {
        if (contentType.includes("application/json")) {
          const err = await res.json().catch(() => null);
          throw new Error(err?.message || `Checkout failed (${res.status})`);
        }
        throw new Error(`Checkout failed (${res.status})`);
      }
      if (!contentType.includes("application/json")) {
        throw new Error(
          "Checkout endpoint returned non‑JSON. Did you add /api/checkout?"
        );
      }

      const data = await res.json();
      if (data?.url) window.location.href = data.url;
      else throw new Error("No checkout url returned.");
    } catch (e) {
      console.error(e);
      setToast(e.message || "Checkout not configured yet");
    }
  }

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  const bestSellerProducts = BESTSELLERS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean);

  const newDropProducts = NEW_DROPS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean);

  // theme tokens
  const t = isDark
    ? {
        pageBg: "bg-[#1a1714] text-[#f7f2ec]",
        panelBg: "bg-white/5 border-white/10",
        panelSolid: "bg-[#201c18] border-white/10",
        softText: "text-[#d9cbbb]",
        mutedText: "text-[#a89380]",
        brand: "text-amber-200",
        brandBg: "bg-amber-200 text-[#0f0d0b] hover:bg-amber-100",
        btnGhost: "bg-white/5 border-white/10 hover:bg-white/10",
        badgeBg: "bg-[#0f0d0b]/70 border-white/10"
      }
    : {
        pageBg: "bg-[#f7f1ea] text-[#1a1a1a]",
        panelBg: "bg-white border-black/10",
        panelSolid: "bg-white border-black/10",
        softText: "text-[#5b4f45]",
        mutedText: "text-[#827468]",
        brand: "text-amber-700",
        brandBg: "bg-amber-700 text-white hover:bg-amber-600",
        btnGhost: "bg-white border-black/10 hover:bg-black/[0.03]",
        badgeBg: "bg-white/80 border-black/10"
      };

  return (
    <div className={`min-h-screen transition-colors duration-500 ease-in-out ${t.pageBg}`}>
      {/* Warm cozy background glows (theme aware) */}
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-60">
        <div
          className="absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full"
          style={{
            background: isDark
              ? "radial-gradient(circle, rgba(245,158,11,0.25), transparent 60%)"
              : "radial-gradient(circle, rgba(245,158,11,0.18), transparent 60%)",
            filter: "blur(120px)"
          }}
        />
        <div
          className="absolute right-[-120px] top-20 h-[360px] w-[360px] rounded-full"
          style={{
            background: isDark
              ? "radial-gradient(circle, rgba(251,113,133,0.22), transparent 60%)"
              : "radial-gradient(circle, rgba(251,113,133,0.16), transparent 60%)",
            filter: "blur(120px)"
          }}
        />
        <div
          className="absolute bottom-[-150px] left-1/3 h-[420px] w-[420px] rounded-full"
          style={{
            background: isDark
              ? "radial-gradient(circle, rgba(52,211,153,0.12), transparent 60%)"
              : "radial-gradient(circle, rgba(52,211,153,0.08), transparent 60%)",
            filter: "blur(140px)"
          }}
        />
      </div>

      {/* Top bar */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur ${isDark ? "border-white/5 bg-[#1a1714]/80" : "border-black/5 bg-[#f7f1ea]/80"}`}>
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-2">
            <Sparkles className={`h-5 w-5 ${t.brand}`} />
            <span className="text-base font-semibold tracking-wide">
              DeskNova Cozy
            </span>
          </div>

          <nav className={`ml-4 hidden items-center gap-5 text-sm md:flex ${t.softText}`}>
            <a href="#new" className="hover:opacity-80">New drops</a>
            <a href="#bestsellers" className="hover:opacity-80">Best sellers</a>
            <a href="#bundles" className="hover:opacity-80">Bundles</a>
            <a href="#reviews" className="hover:opacity-80">Reviews</a>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="relative hidden md:block">
              <Search className={`absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${t.mutedText}`} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search lights, mats, decor…"
                className={`w-[340px] rounded-full border py-2 pl-9 pr-3 text-sm outline-none placeholder:opacity-70 ${t.panelBg} ${t.mutedText}`}
              />
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${t.btnGhost}`}
              aria-label="Toggle theme"
              title="Toggle dark/light"
            >
              <span className="inline-flex items-center gap-1">
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {isDark ? "Light" : "Dark"}
              </span>
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className={`relative rounded-full border p-2 transition ${t.btnGhost}`}
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className={`absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full text-xs font-bold ${t.brandBg}`}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* TikTok/IG ad landing strip */}
      <section className={`border-b ${isDark ? "border-white/5 bg-white/5" : "border-black/5 bg-white"}`}>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-3 text-xs md:flex-row">
          <div className={`flex items-center gap-2 ${t.softText}`}>
            <PlayCircle className="h-4 w-4" />
            Seen us on TikTok? Your setup glow starts here.
          </div>
          <div className="flex items-center gap-2">
            <Instagram className="h-4 w-4" />
            <span className={t.softText}>@desknova.cozy</span>
            <a
              href="#shop"
              className={`rounded-full px-3 py-1 font-semibold transition ${t.brandBg}`}
            >
              Shop now
            </a>
          </div>
        </div>
      </section>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-center"
        >
          <div className={`mb-4 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs ${t.panelBg} ${t.softText}`}>
            <Flame className="h-3.5 w-3.5" /> Cozy desks for late nights
          </div>
          <h1 className="text-3xl font-semibold leading-tight md:text-5xl">
            Make your desk feel warm, calm, and yours.
          </h1>
          <p className={`mt-3 max-w-xl md:text-lg ${t.softText}`}>
            Soft lighting, clean organization, and tiny décor that turns work into comfort.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#shop" className={`rounded-full px-6 py-3 text-center text-sm font-semibold transition ${t.brandBg}`}>
              Shop cozy essentials
            </a>
            <a href="#bundles" className={`rounded-full border px-6 py-3 text-center text-sm font-semibold transition ${t.btnGhost}`}>
              Save with bundles
            </a>
          </div>

          <div className={`mt-8 grid grid-cols-3 gap-3 text-xs ${t.softText}`}>
            <div className={`flex items-center gap-2 rounded-2xl border p-3 ${t.panelBg}`}>
              <Truck className="h-4 w-4" /> Free orders 200+
            </div>
            <div className={`flex items-center gap-2 rounded-2xl border p-3 ${t.panelBg}`}>
              <ShieldCheck className="h-4 w-4" /> Quality‑checked
            </div>
            <div className={`flex items-center gap-2 rounded-2xl border p-3 ${t.panelBg}`}>
              <CreditCard className="h-4 w-4" /> Apple Pay + cards
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className={`relative overflow-hidden rounded-3xl border shadow-sm ${t.panelBg}`}
        >
          <img
            src="https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1600&auto=format&fit=crop"
            alt="Desk hero"
            className="h-full w-full object-cover opacity-90"
          />
          <div className={`absolute bottom-4 left-4 right-4 rounded-2xl border p-4 backdrop-blur ${t.badgeBg}`}>
            <div className="text-sm font-semibold">Setup Season Sale</div>
            <div className={`mt-1 text-xs ${t.softText}`}>Limited stock • price drops today</div>
          </div>
        </motion.div>
      </section>

      {/* New Drops */}
      <section id="new" className="mx-auto max-w-6xl px-4 pt-2">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-semibold">New drops</h2>
          <span className={`text-xs ${t.softText}`}>Fresh cozy finds this week</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {newDropProducts.map((p) => (
            <NewDropCard key={p.id} p={p} addToCart={addToCart} liked={liked} setLiked={setLiked} t={t} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section id="bestsellers" className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Best sellers</h2>
          <div className={`flex items-center gap-2 text-xs ${t.softText}`}>
            <Star className="h-4 w-4" /> Most loved by customers
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {bestSellerProducts.map((p) => (
            <BestSellerCard key={p.id} p={p} addToCart={addToCart} liked={liked} setLiked={setLiked} t={t} />
          ))}
        </div>
      </section>

      {/* Bundles */}
      <section id="bundles" className="mx-auto max-w-6xl px-4 pb-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Bundles & savings</h2>
          <div className={`flex items-center gap-2 text-xs ${t.softText}`}>
            <Gift className="h-4 w-4" /> Save more together
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {BUNDLES.map((b) => (
            <BundleCard key={b.id} b={b} products={PRODUCTS} addBundle={addBundle} t={t} />
          ))}
        </div>
      </section>

      {/* Categories + search */}
      <section id="shop" className="mx-auto max-w-6xl px-4 pb-2">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition border ${
                  cat === c ? t.brandBg : t.btnGhost
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative md:hidden">
            <Search className={`absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${t.mutedText}`} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className={`w-full rounded-full border py-2 pl-9 pr-3 text-sm outline-none ${t.panelBg} ${t.mutedText}`}
            />
          </div>
        </div>
      </section>

      {/* Full Product Grid */}
      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, idx) => (
            <ProductCard key={p.id} p={p} idx={idx} liked={liked} setLiked={setLiked} addToCart={addToCart} t={t} />
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-semibold">What people say</h2>
          <div className={`text-xs ${t.softText}`}>Real setup owners</div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <div key={i} className={`rounded-3xl border p-5 ${t.panelBg}`}>
              <div className={`flex items-center gap-1 ${t.brand}`}>
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4" />
                ))}
              </div>
              <p className={`mt-2 text-sm ${t.softText}`}>“{r.text}”</p>
              <div className={`mt-3 text-xs ${t.mutedText}`}>— {r.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[{
            icon: <LampDesk className="h-5 w-5" />,
            title: "Warm lighting",
            body: "Eye‑care bars, globes, and soft ambient glow."
          },{
            icon: <Moon className="h-5 w-5" />,
            title: "Mood & comfort",
            body: "Neon art + projectors to match your room."
          },{
            icon: <Globe2 className="h-5 w-5" />,
            title: "Trusted sourcing",
            body: "Dropship pricing with quality checks and tracking."
          }].map((b) => (
            <div key={b.title} className={`rounded-3xl border p-5 ${t.panelBg}`}>
              <div className={`mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl ${isDark ? "bg-amber-200 text-[#0f0d0b]" : "bg-amber-700 text-white"}`}>
                {b.icon}
              </div>
              <div className="text-sm font-semibold">{b.title}</div>
              <div className={`mt-1 text-sm ${t.softText}`}>{b.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t ${isDark ? "border-white/5 bg-[#1a1714]" : "border-black/5 bg-[#f7f1ea]"}`}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-base font-semibold">
              <Sparkles className={`h-5 w-5 ${t.brand}`} /> DeskNova Cozy
            </div>
            <p className={`mt-2 max-w-md text-sm ${t.softText}`}>
              Desktop accessories that level up your workspace with warm vibes.
            </p>
          </div>
          <div className="text-sm">
            <div className="font-semibold">Shop</div>
            <ul className={`mt-2 space-y-1 ${t.softText}`}>
              <li>Lamps & Lighting</li>
              <li>Neon & Ambient</li>
              <li>Stands & Holders</li>
              <li>Desk Mats</li>
              <li>Decor</li>
            </ul>
          </div>
          <div className="text-sm">
            <div className="font-semibold">Help</div>
            <ul className={`mt-2 space-y-1 ${t.softText}`}>
              <li>Shipping & returns</li>
              <li>Track order</li>
              <li>Contact</li>
              <li>FAQ</li>
            </ul>
          </div>
        </div>
        <div className={`mx-auto flex max-w-6xl items-center justify-between px-4 pb-8 text-xs ${t.mutedText}`}>
          <div>© {new Date().getFullYear()} DeskNova Cozy. All rights reserved.</div>
          <div className="flex gap-4"><span>Privacy</span><span>Terms</span></div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.aside
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
            className={`fixed right-0 top-0 z-50 h-full w-full max-w-md border-l shadow-2xl ${t.panelSolid}`}
          >
            <div className={`flex items-center justify-between border-b px-5 py-4 ${t.panelBg}`}>
              <div className="text-sm font-semibold">Your bag ({cartCount})</div>
              <button
                onClick={() => setCartOpen(false)}
                className={`rounded-full p-2 transition ${t.btnGhost}`}
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex h-[calc(100%-220px)] flex-col gap-3 overflow-auto p-4">
              {!cartItems.length && (
                <div className={`grid h-full place-items-center text-sm ${t.softText}`}>
                  Cart is empty
                </div>
              )}
              {cartItems.map((i) => (
                <div key={i.id} className={`flex gap-3 rounded-2xl border p-3 ${t.panelBg}`}>
                  <img
                    src={i.product.image}
                    alt={i.product.title}
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold">
                          {i.product.title}
                        </div>
                        <div className={`mt-0.5 text-xs ${t.softText}`}>
                          {formatAED(i.product.price)}
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(i.id)}
                        className={`text-xs ${t.softText} hover:opacity-80`}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => updateQty(i.id, i.qty - 1)}
                        className={`rounded-full border px-2 py-1 text-xs transition ${t.btnGhost}`}
                      >
                        −
                      </button>
                      <div className="min-w-[24px] text-center text-xs">
                        {i.qty}
                      </div>
                      <button
                        onClick={() => updateQty(i.id, i.qty + 1)}
                        className={`rounded-full border px-2 py-1 text-xs transition ${t.btnGhost}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={`absolute bottom-0 left-0 right-0 border-t p-4 ${t.panelSolid}`}>
              <div className="space-y-1 text-sm">
                <div className={`flex justify-between ${t.softText}`}>
                  <span>Subtotal</span>
                  <span>{formatAED(totals.subtotal)}</span>
                </div>
                <div className={`flex justify-between ${t.softText}`}>
                  <span>Shipping</span>
                  <span>
                    {totals.shipping === 0
                      ? "Free"
                      : formatAED(totals.shipping)}
                  </span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>{formatAED(totals.total)}</span>
                </div>
              </div>

              <button
                onClick={checkout}
                className={`mt-3 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${t.brandBg}`}
              >
                Secure checkout <ChevronRight className="h-4 w-4" />
              </button>

              <div className={`mt-2 text-center text-[11px] ${t.mutedText}`}>
                Powered by Stripe Checkout (Apple Pay / Visa / Mastercard) + PayPal
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-4 py-2 text-xs font-semibold shadow ${t.brandBg}`}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProductCard({ p, idx, liked, setLiked, addToCart, t }) {
  const isLiked = liked.has(p.id);
  const discount = Math.round((1 - p.price / p.compareAt) * 100);
  return (
    <motion.article
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: idx * 0.02 }}
      className={`group overflow-hidden rounded-3xl border ${t.panelBg}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={p.image}
          alt={p.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex gap-1">
          {p.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-full border px-2 py-1 text-[10px] font-semibold backdrop-blur ${t.badgeBg}`}
            >
              {tag}
            </span>
          ))}
        </div>
        <button
          onClick={() =>
            setLiked((prev) => {
              const n = new Set(prev);
              n.has(p.id) ? n.delete(p.id) : n.add(p.id);
              return n;
            })
          }
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border backdrop-blur transition ${t.badgeBg}`}
          aria-label="Like"
        >
          <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
        </button>
        {discount > 0 && (
          <span className={`absolute bottom-3 left-3 rounded-full px-2 py-1 text-[10px] font-bold ${t.brandBg}`}>
            -{discount}%
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold md:text-base">{p.title}</h3>
          <div className="text-right">
            <div className="text-sm font-bold">{formatAED(p.price)}</div>
            <div className={`text-xs line-through ${t.mutedText}`}>{formatAED(p.compareAt)}</div>
          </div>
        </div>

        <p className={`mt-1 text-xs md:text-sm ${t.softText}`}>{p.desc}</p>

        <div className="mt-3 flex items-center justify-between">
          <div className={`flex items-center gap-1 text-xs ${t.softText}`}>
            <Star className="h-3.5 w-3.5" />
            <span className="font-semibold">{p.rating}</span>
            <span className={t.mutedText}>({p.reviews})</span>
          </div>

          <button
            onClick={() => addToCart(p.id)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${t.btnGhost}`}
          >
            Add to cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function NewDropCard({ p, liked, setLiked, addToCart, t }) {
  return (
    <div className={`rounded-3xl border p-4 ${t.panelBg}`}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
        <span className={`absolute left-3 top-3 rounded-full px-2 py-1 text-[10px] font-bold ${t.brandBg}`}>NEW</span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-sm font-semibold">{p.title}</div>
        <div className={`text-sm font-bold ${t.brand}`}>{formatAED(p.price)}</div>
      </div>
      <div className={`mt-1 text-xs ${t.softText}`}>{p.desc}</div>
      <div className="mt-3 flex items-center justify-between">
        <LikeButton id={p.id} liked={liked} setLiked={setLiked} t={t} />
        <button onClick={() => addToCart(p.id)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${t.brandBg}`}>
          Add
        </button>
      </div>
    </div>
  );
}

function BestSellerCard({ p, liked, setLiked, addToCart, t }) {
  return (
    <div className={`rounded-3xl border p-4 ${t.panelBg}`}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
        <span className={`absolute left-3 top-3 rounded-full px-2 py-1 text-[10px] font-bold ${t.brandBg}`}>HOT</span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-sm font-semibold">{p.title}</div>
        <div className={`text-sm font-bold ${t.brand}`}>{formatAED(p.price)}</div>
      </div>
      <div className={`mt-1 text-xs ${t.softText}`}>{p.desc}</div>
      <div className="mt-3 flex items-center justify-between">
        <LikeButton id={p.id} liked={liked} setLiked={setLiked} t={t} />
        <button onClick={() => addToCart(p.id)} className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${t.btnGhost}`}>
          Add
        </button>
      </div>
    </div>
  );
}

function BundleCard({ b, products, addBundle, t }) {
  const bundleProducts = b.items
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
  const regularTotal = bundleProducts.reduce((s, p) => s + p.price, 0);
  const bundleTotal = Math.round(regularTotal * (1 - b.savePct / 100));
  return (
    <div className={`rounded-3xl border p-5 ${t.panelBg}`}>
      <div className="flex items-center gap-2">
        <Gift className={`h-5 w-5 ${t.brand}`} />
        <div className="text-sm font-semibold">{b.title}</div>
      </div>
      <div className="mt-3 space-y-2">
        {bundleProducts.map((p) => (
          <div key={p.id} className={`flex items-center justify-between rounded-2xl px-3 py-2 text-xs ${t.btnGhost}`}>
            <span>{p.title}</span>
            <span className={t.softText}>{formatAED(p.price)}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-sm">
        <div className={`line-through ${t.mutedText}`}>{formatAED(regularTotal)}</div>
        <div className={`font-semibold ${t.brand}`}>{formatAED(bundleTotal)}</div>
      </div>
      <div className={`mt-1 text-xs ${t.softText}`}>Save {b.savePct}% when bought together</div>
      <button onClick={() => addBundle(b)} className={`mt-4 w-full rounded-full px-4 py-2 text-sm font-semibold transition ${t.brandBg}`}>
        Add bundle
      </button>
    </div>
  );
}

function LikeButton({ id, liked, setLiked, t }) {
  const isLiked = liked.has(id);
  return (
    <button
      onClick={() =>
        setLiked((prev) => {
          const n = new Set(prev);
          n.has(id) ? n.delete(id) : n.add(id);
          return n;
        })
      }
      className={`grid h-9 w-9 place-items-center rounded-full border transition ${t.btnGhost}`}
      aria-label="Like"
    >
      <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
    </button>
  );
}
