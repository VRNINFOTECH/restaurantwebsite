// src/pages/Cart.jsx
import React, { useEffect, useState, useMemo } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import Button from "../components/Button UI/GlowButton";

// inline Trash icon (no dependency required)
const TrashIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="20"
    height="20"
    aria-hidden="true"
    {...props}
  >
    <path d="M3 6h18" />
    <path d="M8 6v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const CART_KEY = "vrn_restaurant_cart_v1";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [includeCutlery, setIncludeCutlery] = useState(true);
  const [donation, setDonation] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      setCart(raw ? JSON.parse(raw) : []);
    } catch {
      setCart([]);
    }
  }, []);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const gst = subtotal * 0.05;
  const delivery = cart.length > 0 ? 50 : 0;
  const donationAmount = donation ? 20 : 0;

  const total = subtotal + gst + delivery + donationAmount;

  const updateQty = (id, qty) => {
    if (qty < 1) return removeItem(id);
    const updated = cart.map((item) =>
      item.id === id ? { ...item, qty } : item
    );
    setCart(updated);
    localStorage.setItem(CART_KEY, JSON.stringify(updated));
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem(CART_KEY, JSON.stringify(updated));
    toast.info("Item removed from cart");
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem(CART_KEY);
    toast.info("Cart cleared");
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      toast.warn("Your cart is empty!");
      return;
    }
    toast.success("Order placed successfully! ❤️");
    setCart([]);
    localStorage.removeItem(CART_KEY);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-amber-50 to-gray-100 pt-24 pb-16">
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="max-w-5xl mx-auto px-6">
        <div
          className="text-5xl md:text-7xl text-amber-400 opacity-95 mb-10"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          Your Cart
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p>Your cart is empty.</p>
            <Link to="/menu">
              <Button label="Continue Shopping" color="#facc15" />
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-[2fr,1fr] gap-8">
            {/* CART ITEMS */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  Order Summary
                </h2>
                <button
                  onClick={clearCart}
                  className="text-sm text-gray-500 hover:underline"
                >
                  Clear Cart
                </button>
              </div>

              <div className="divide-y divide-gray-200">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="py-4 flex justify-between items-center"
                  >
                    <div className="flex items-center gap-4">
                      {/* Item Image */}
                      <img
                        src={
                          item.img ||
                          "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=200&auto=format&fit=crop"
                        }
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded-lg shadow-sm border"
                      />

                      {/* Item Info */}
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-500">
                          ₹{item.price.toFixed(2)} × {item.qty}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="px-2 py-1 bg-gray-100 border rounded text-gray-700 hover:bg-gray-200"
                      >
                        −
                      </button>
                      <span className="px-3">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="px-2 py-1 bg-gray-100 border rounded text-gray-700 hover:bg-gray-200"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-3 text-sm text-red-500 hover:text-red-700"
                        title="Remove item"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BILL DETAILS */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 h-fit sticky top-28">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Bill Details
              </h3>

              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (5%)</span>
                  <span>₹{gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span>₹{delivery.toFixed(2)}</span>
                </div>
              </div>

              <hr className="my-3" />

              {/* Cutlery Option */}
              <div className="flex items-center justify-between text-sm mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeCutlery}
                    onChange={() => setIncludeCutlery(!includeCutlery)}
                    className="accent-amber-400"
                  />
                  <span>Add Disposable Cutlery</span>
                </label>
                <span>{includeCutlery ? "Included" : "—"}</span>
              </div>

              {/* Donation Option */}
              <div className="flex items-center justify-between text-sm mt-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={donation}
                    onChange={() => setDonation(!donation)}
                    className="accent-amber-400"
                  />
                  <span>Contribute ₹20 to feed the poor & needy ❤️</span>
                </label>
                <span>{donation ? "+₹20" : "—"}</span>
              </div>

              <hr className="my-3" />

              <div className="flex justify-between items-center text-base font-bold text-gray-900">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Button label="Place Order" color="#0b74b3" onClick={placeOrder} />
                <Link to="/menu">
                  <Button label="Continue Shopping" color="#facc15" />
                </Link>
              </div>

              <p className="text-xs text-gray-400 mt-3 text-center">
                *Thank you for dining with us. Your small contribution helps
                feed someone in need 🙏
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
