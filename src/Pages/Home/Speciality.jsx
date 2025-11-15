// src/components/Specialities/Specialities.jsx
import React from "react";
import Button from "../../components/Button UI/GlowButton";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const items = [
  {
    id: 1,
    img: "https://www.allrecipes.com/thmb/uSrYqlxWK7RRmmWG6mty52mNQ-E=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/143230-Quick-and-Easy-Grilled-Potatoes-ddmfs-beauty-4x3-gw-1239-00c49f8f93944c77a64d6c1e1bee6652.jpg",
    title: "Grilled Potatoes",
    subtitle: "Potatoes, Rice, Tomato",
    price: 299,
    large: true,
  },
  {
    id: 2,
    img: "https://www.licious.in/blog/wp-content/uploads/2022/06/chicken-hyderabadi-biryani-01.jpg",
    title: "Chicken Dum Biryani",
    subtitle: "Chicken, Potatoes, Rice, Raita",
    price: 349,
  },
  {
    id: 3,
    img: "https://www.whiskaffair.com/wp-content/uploads/2020/06/Chicken-Tikka-2-3.jpg",
    title: "Chicken Tikka",
    subtitle: "Chicken, Masala, Salt",
    price: 329,
  },
];

function handleImgError(e) {
  e.target.onerror = null;
  e.target.src = "https://picsum.photos/800/600?blur=3";
}

const fmtINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function Card({ item }) {
  return (
    <article
      className={`bg-white shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row ${
        item.large ? "row-span-2 md:row-span-2" : ""
      }`}
      aria-labelledby={`menu-title-${item.id}`}
    >
      <div className="md:w-1/2 h-44 md:h-auto flex-shrink-0">
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
          decoding="async"
          onError={handleImgError}
        />
      </div>

      <div className="p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <h3
              id={`menu-title-${item.id}`}
              className="text-xl md:text-2xl font-semibold text-gray-900"
            >
              {item.title}
            </h3>
            <div className="text-amber-400 font-bold text-lg md:text-xl ml-4">
              {fmtINR(item.price)}
            </div>
          </div>

          <p className="mt-3 text-sm text-gray-600 max-w-md">
            {item.subtitle}
          </p>
        </div>

        <div className="mt-5">
          <Button
            label="Order Now"
            color="#facc15"
            onClick={() =>
              toast.success(`Order placed: ${item.title} — ${fmtINR(item.price)}`)
            }
            aria-label={`Order ${item.title}`}
          />
        </div>
      </div>
    </article>
  );
}

export default function Specialities() {
  return (
    <section className="py-14 bg-white"> {/* reduced vertical padding */}
      <ToastContainer position="bottom-right" autoClose={2200} />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-10 relative"> {/* tighter spacing */}
          <span
            className="pointer-events-none select-none absolute inset-x-0 top-0 text-6xl md:text-8xl lg:text-[110px] text-amber-200 opacity-40"
            style={{ fontFamily: "'Great Vibes', cursive", lineHeight: 0.9 }}
            aria-hidden
          >
            Specialties
          </span>

          <h2 className="relative text-3xl md:text-4xl font-extrabold text-gray-900">
            Our Menu
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 auto-rows-fr">
          {items.map((it) => (
            <div key={it.id} className={`${it.large ? "md:row-span-2" : ""}`}>
              <Card item={it} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
