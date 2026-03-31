import { useState } from "react";
import { Link } from "react-router-dom";

import CartItemCard from "../components/Cart-components/CartItemCard";
import OrderSummary from "../components/Cart-components/OrderSummary";
import RecommendedProducts from "../components/Cart-components/RecommendedProducts";

import { ShoppingBag, ArrowLeft } from "lucide-react";
import Sidebar from "../components/Sidebar";

interface CartItem {
  id: number;
  name: string;
  type: string;
  price: number;
  quantity: number;
  image: string;
  notes: string;
  inStock: boolean;
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Midnight Oud",
      type: "Eau de Parfum",
      price: 450,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400",
      notes: "Woody, Amber, Oud",
      inStock: true,
    },
    {
      id: 2,
      name: "Desert Rose",
      type: "Eau de Parfum",
      price: 380,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400",
      notes: "Rose, Saffron, Sandalwood",
      inStock: true,
    },
    {
      id: 3,
      name: "Royal Amber",
      type: "Extrait de Parfum",
      price: 650,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400",
      notes: "Amber, Vanilla, Musk",
      inStock: false,
    },
  ]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const updateQuantity = (id: number, qty: number) => {
    if (qty < 1) return;
    setCartItems((items) =>
      items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)),
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((i) => i.id !== id));
  };

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 25;

  const recommendedProducts = [
    { id: 4, name: "Golden Saffron", price: 520, type: "Extrait de Parfum" },
    { id: 5, name: "White Musk", price: 420, type: "Eau de Parfum" },
    { id: 6, name: "Velvet Oud", price: 590, type: "Extrait de Parfum" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0705] text-[#e8dcc8] font-serif">
      <Sidebar
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="sticky top-0 z-40 bg-[#0a0705]/95 backdrop-blur-sm border-b border-[#c9a96e]/10 p-4 flex items-center justify-between">
        <button
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          className="p-2 transition rounded-lg bg-white/5 hover:bg-white/10 active:scale-95"
        >
          <svg
            className="w-6 h-6 text-[#e8dcc8]"
            fill="none"
            stroke="currentColor"
          >
            <path strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <span className="text-sm text-[#c9a96e]">Profile</span>
      </div>
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <div className="absolute inset-0 bg-noise" />
      </div>

      <div className="relative px-4 py-8 mx-auto max-w-7xl md:px-8 md:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/product"
            className="flex items-center gap-2 text-[#c9a96e]/70 hover:text-[#c9a96e]"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>

          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#c9a96e]" />
            <span className="text-sm text-[#c9b99a]/80">
              {cartItems.reduce((s, i) => s + i.quantity, 0)} Items
            </span>
          </div>
        </div>

        <h1 className="mb-8 text-4xl">
          Shopping <span className="text-[#c9a96e]">Cart</span>
        </h1>

        {cartItems.length === 0 ? (
          <div className="py-20 text-center">
            <ShoppingBag className="w-20 h-20 mx-auto text-[#c9a96e]/30 mb-6" />
            <h2 className="mb-2 text-2xl">Your cart is empty</h2>
            <Link
              to="/product"
              className="px-6 py-3 bg-[#c9a96e] text-[#0a0705] rounded-lg"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {/* LEFT SIDE */}
            <div className="lg:col-span-2">
              {/* Cart Items */}
              <div className="border border-[#c9a96e]/10 rounded-lg">
                {cartItems.map((item) => (
                  <CartItemCard
                    key={item.id}
                    item={item}
                    updateQuantity={updateQuantity}
                    removeItem={removeItem}
                  />
                ))}
              </div>

              {/* Recommended */}
              <RecommendedProducts products={recommendedProducts} />
            </div>

            {/* RIGHT SIDE */}
            <OrderSummary subtotal={subtotal} shipping={shipping} />
          </div>
        )}
      </div>
    </div>
  );
}
