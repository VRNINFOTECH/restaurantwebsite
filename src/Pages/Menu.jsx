import React, { useEffect, useMemo, useState, useCallback } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import Button from "../components/Button UI/GlowButton";
import Card from "../components/Card UI/Bestsellers";
import FoodCard from "../components/Card UI/Foodcard";

/**
 * Updated Menu.jsx
 * - Each FoodCard has ONE static food image
 * - Prices shown in ₹ (INR)
 * - Read more / Read less per item to show full description ("what that item is")
 * - Images left unchanged (as requested)
 */

const FOOD_ITEMS = [
  {
    name: "Pizza",
    image:
      "https://static.wixstatic.com/media/597497_39dfa709d3d845eeaf43eb692e93b31b~mv2.jpg/v1/fill/w_6240,h_4160,al_c,q_90/Pepperoni%20Pizza_1_compressed.jpg",
  },
  {
    name: "Burger",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Pasta",
    image:
      "https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_1:1/k%2FPhoto%2FRecipes%2F2023-01-Caramelized-Tomato-Paste-Pasta%2F06-CARAMELIZED-TOMATO-PASTE-PASTA-039",
  },
  {
    name: "Sushi",
    image:
      "https://www.licious.in/blog/wp-content/uploads/2022/03/shutterstock_1926059924-min.jpg",
  },
  {
    name: "Salad",
    image:
      "https://www.tasteofhome.com/wp-content/uploads/2025/02/Favorite-Mediterranean-Salad_EXPS_TOHcom25_41556_MD_P2_02_05_1b.jpg",
  },
  {
    name: "Chicken Dum Biryani",
    image:
      "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg",
  },
  {
    name: "Dessert",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Chicken Tikka",
    image:
      "https://sinfullyspicy.com/wp-content/uploads/2014/03/1200-by-1200-images-2.jpg",
  },
  {
    name: "Sandwich",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdjqjzk-A2klIwTXw4NrFKugrhBe05V_y3Mg&s",
  },
  {
    name: "Coffee",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
  },
];

// Generate menu dynamically
function generateMenu(prefix, count = 6, startIndex = 0) {
  return Array.from({ length: count }).map((_, i) => {
    const item = FOOD_ITEMS[(startIndex + i) % FOOD_ITEMS.length];
    return {
      id: `${prefix}-${i + 1}`,
      title: item.name,
      image: item.image,
      price: +(Math.round((150 + Math.random() * 350) * 100) / 100).toFixed(2), // ₹150–₹500
      // provide a slightly longer description so Read more is meaningful
      desc:
        item.name +
        " — A chef's special preparation. Fresh ingredients, carefully seasoned and cooked to perfection. Ideal for sharing or as a hearty individual meal. Ask for spice level preferences and dietary substitutions.",
    };
  });
}

const MENU_DATA = {
  Breakfast: generateMenu("Breakfast", 6, 0),
  Lunch: generateMenu("Lunch", 6, 3),
  Dinner: generateMenu("Dinner", 6, 6),
  Drinks: generateMenu("Drinks", 6, 2),
};

const BESTSELLERS = MENU_DATA.Dinner.slice(0, 6);
const CART_KEY = "vrn_restaurant_cart_v1";

/* Helper: truncate text to n chars and add ellipsis */
function truncate(text, n = 80) {
  if (!text) return "";
  return text.length > n ? text.slice(0, n).trim() + "…" : text;
}

export default function MenuPage() {
  const tabs = useMemo(() => Object.keys(MENU_DATA), []);
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [cardPaused, setCardPaused] = useState(false);
  useEffect(() => {
    setCardPaused(true);
    const t = setTimeout(() => setCardPaused(false), 600);
    return () => clearTimeout(t);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  // Keep track of expanded items (array of item ids)
  const [expanded, setExpanded] = useState(() => []);

  const toggleExpand = useCallback((id) => {
    setExpanded((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  // Add to cart with ₹ price toast
  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === item.id);
      if (found) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { id: item.id, title: item.title, price: item.price, qty: 1 }];
    });
    toast.success(`${item.title} added to cart — ₹${item.price.toFixed(2)}`);
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
    toast.info("Removed from cart");
  }, []);

  const setQty = useCallback(
    (id, qty) => {
      if (qty < 1) return removeFromCart(id);
      setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setCart([]), []);
  const placeOrder = useCallback(() => {
    if (cart.length === 0) {
      toast.warn("Your cart is empty.");
      return;
    }
    toast.success("Order placed successfully! Thank you for choosing us.");
    clearCart();
  }, [cart, clearCart]);

  const totalItems = cart.reduce((s, it) => s + it.qty, 0);

  const [isAnimating, setIsAnimating] = useState(false);

  const handleTabClick = (tab) => {
    if (tab === activeTab || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveTab(tab);
      setTimeout(() => setIsAnimating(false), 200);
    }, 220);
  };

  const bestsellersBg =
    "https://assets.architecturaldigest.in/photos/6385cf3311f0276636badfb6/16:9/w_1280,c_limit/DSC_8367-Edit-W.png";

  return (
    <div className="min-h-screen bg-white">
      <ToastContainer position="top-right" autoClose={2200} />

      <style>{`
        .card-wrap.paused .inner { animation-play-state: paused !important; }
        .menu-grid {
          transition: opacity 220ms ease, transform 220ms ease;
          will-change: opacity, transform;
        }
        .menu-grid.grid-hidden {
          opacity: 0;
          transform: translateY(-10px) scale(0.995);
          pointer-events: none;
        }
        .menu-grid.grid-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      `}</style>

      {/* ===== BESTSELLERS ===== */}
      <section
        className="relative py-8 mb-10"
        style={{
          backgroundImage: `url(${bestsellersBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/55 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-6">
            <div
              className="text-5xl md:text-7xl text-amber-400 opacity-95 pt-25"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Best Sellers
            </div>
            <p className="text-gray-200 max-w-2xl mx-auto">
              Customer favourites — quick add.
            </p>
          </div>

          <div className={`card-wrap ${cardPaused ? "paused" : ""}`}>
            <Card
              cards={BESTSELLERS.map((b) => ({
                id: b.id,
                img: b.image,
                title: b.title,
                price: b.price,
                color: "250,204,21",
                onAdd: addToCart,
              }))}
            />
          </div>
        </div>
      </section>

      {/* ===== MENU ===== */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div
          className="text-5xl md:text-7xl text-amber-200 opacity-95"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          Our Menu
        </div>

        <div className="flex gap-3 mb-6 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => handleTabClick(t)}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                activeTab === t
                  ? "bg-amber-400 text-black shadow"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-8">
          <div>
            <div className={`menu-grid ${isAnimating ? "grid-hidden" : "grid-visible"}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MENU_DATA[activeTab].map((m) => {
                  const isExpanded = expanded.includes(m.id);
                  return (
                    <div key={m.id} className="flex flex-col items-center">
                      <FoodCard
                        image={m.image}
                        name={m.title}
                        price={`₹${m.price.toFixed(2)}`}
                        desc={m.desc}
                        onAdd={() =>
                          addToCart({ id: m.id, title: m.title, price: m.price })
                        }
                      />

                      {/* small Read more area */}
                      <div className="w-full max-w-xs mt-3 text-left">
                        <p className="text-sm text-gray-700">
                          {/* when collapsed show truncated text, when expanded show full description + "what it is" */}
                          {isExpanded ? (
                            <>
                              <strong className="text-gray-900">{m.title}:</strong>{" "}
                              <span>{m.desc}</span>
                            </>
                          ) : (
                            <>{truncate(m.desc, 90)}</>
                          )}
                        </p>

                        <div className="mt-2 flex items-center gap-2">
                          <button
                            onClick={() => toggleExpand(m.id)}
                            aria-expanded={isExpanded}
                            className="text-sm text-amber-500 hover:underline focus:outline-none"
                          >
                            {isExpanded ? "Read less" : "Read more"}
                          </button>

                          {/* small "What is this" helper - opens same expanded view for clarity */}
                          <button
                            onClick={() => toggleExpand(m.id)}
                            className="text-sm text-gray-500 hover:underline focus:outline-none"
                            aria-label={`What is ${m.title}`}
                          >
                            What is this?
                          </button>
                        </div>
                      </div>

                      <div className="mt-3">
                        <Button
                          label="Add to cart"
                          color="#facc15"
                          onClick={() =>
                            addToCart({ id: m.id, title: m.title, price: m.price })
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

         
        </div>
      </div>

      <div className="fixed right-6 bottom-6 z-50">
        <Link to="/cart">
          <Button
            label={`Cart (${totalItems})`}
            color="#facc15"
            onClick={() => {}}
          />
        </Link>
      </div>
    </div>
  );
}
