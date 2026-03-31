import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/product.css";
import Sidebar from "../components/Sidebar";

import { products, families } from "../data/products";

export default function Product() {
  const [search, setSearch] = useState("");
  const [activeFamily, setActiveFamily] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const addToCart = (id: number) => {
    setCart((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const filtered = products.filter((p) => {
    const matchesFamily = activeFamily === "All" || p.family === activeFamily;

    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());

    return matchesFamily && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-black">
      {/* Sidebar */}
      <Sidebar
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="md:ml-64">
        {/* Mobile Header */}
        <div className="sticky top-0 z-40 bg-black/95 backdrop-blur-sm border-b border-[#2a2a2a] p-4 flex items-center justify-between">
          {" "}
          <button
            onClick={() => setIsSidebarOpen(prev => !prev)}
            className="p-2 transition rounded-lg bg-white/5 hover:bg-white/10 active:scale-95"
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
            >
              <path strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-10 text-white md:px-12">
          {/* HEADER */}
          <header className="flex items-center justify-between mb-12">
            <Link to="/" className="text-xl tracking-wide font-display">
              AURORE
            </Link>

            <div className="text-sm text-white/60">Cart ({cart.length})</div>
          </header>

          {/* HERO (NEW DESIGN) */}
          <div className="max-w-6xl mx-auto mb-12">
            {/* Heading */}
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-display text-[#e8dcc8] mb-2">
                Discover Your Signature Scent
              </h1>

              <p className="max-w-md text-sm text-white/50">
                Explore a curated collection of refined fragrances crafted for
                every mood.
              </p>
            </div>

            {/* Search + CTA */}
            <div className="flex flex-col gap-4 mb-6 md:flex-row md:items-center">
              {/* Search */}
              <div className="flex-1">
                <input
                  placeholder="Search fragrances..."
                  className="w-full px-4 py-2 text-sm rounded-md bg-[#0c0c0c] border border-[#2a2a2a] focus:border-[#c9a96e] focus:outline-none transition"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* CTA */}
              <Link
                to="/product"
                className="text-xs tracking-widest text-[#c9a96e] hover:text-white transition"
              >
                VIEW COLLECTION →
              </Link>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveFamily("All")}
                className={`px-4 py-1.5 text-xs rounded-full border transition-all ${
                  activeFamily === "All"
                    ? "bg-[#c9a96e] text-black border-[#c9a96e]"
                    : "border-[#2a2a2a] text-white/60 hover:border-[#c9a96e] hover:text-white"
                }`}
              >
                All
              </button>
              {families.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFamily(f)}
                  className={`px-4 py-1.5 text-xs rounded-full border transition-all ${
                    activeFamily === f
                      ? "bg-[#c9a96e] text-black border-[#c9a96e]"
                      : "border-[#2a2a2a] text-white/60 hover:border-[#c9a96e] hover:text-white"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* PRODUCT GRID (POSTER STYLE) */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
            {filtered.map((item) => (
              <div key={item.id} className="relative overflow-hidden group">
                {/* IMAGE */}
                <div className="relative h-[480px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="object-cover w-full h-full transition duration-700 group-hover:scale-105"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  {/* BADGE */}
                  {item.badge && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 text-[10px] tracking-widest text-[#c9a96e] border border-[#c9a96e44]">
                        {item.badge}
                      </span>
                    </div>
                  )}

                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist(item.id)}
                    className={`absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all backdrop-blur-sm ${
                      wishlist.includes(item.id)
                        ? "bg-red-500 text-white"
                        : "bg-black/60 text-white/80 hover:bg-black/80"
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill={
                        wishlist.includes(item.id) ? "currentColor" : "none"
                      }
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>

                  {/* CONTENT */}
                  <div className="absolute left-0 w-full px-6 text-center bottom-6">
                    <p className="text-[10px] tracking-[0.3em] text-[#c9a96e66] mb-2">
                      {item.type}
                    </p>

                    <h2 className="text-2xl font-display text-[#e8dcc8] mb-2">
                      {item.name}
                    </h2>

                    <p className="text-xs text-[#c9b99a99] mb-4">
                      {item.notes}
                    </p>

                    <div className="flex items-center justify-center gap-4 text-sm">
                      <span className="text-[#c9a96e]">AED {item.price}</span>

                      <button
                        onClick={() => addToCart(item.id)}
                        className="tracking-widest text-[#c9b99a66] group-hover:text-[#c9a96e] transition"
                      >
                        {cart.includes(item.id) ? "ADDED ✓" : "ADD →"}
                      </button>
                    </div>
                  </div>

                  {/* GLOW */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-[radial-gradient(circle_at_center,#c9a96e22,transparent_70%)]" />
                </div>
              </div>
            ))}
          </div>

          {/* EMPTY STATE */}
          {filtered.length === 0 && (
            <div className="py-20 text-center text-white/50">
              No fragrances found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
