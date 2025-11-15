// src/components/HeroSection/HeroSection.jsx
import React, { useEffect, useRef, useState, useMemo } from "react";

export default function HeroSection() {
  const images = useMemo(
    () => [
      "https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?ixlib=rb-4.1.0&auto=format&fit=crop&w=2000&q=80",
      "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=2000",
      "https://images.unsplash.com/photo-1592861956120-e524fc739696?ixlib=rb-4.1.0&auto=format&fit=crop&w=2000&q=80",
      "https://assets.gqindia.com/photos/633eb9208370bdb93eda1e3c/16:9/w_2560,c_limit/One8-Commune_03.jpg",
    ],
    []
  );

  const dishes = useMemo(
    () => [
      {
        id: 1,
        img: "https://cdn-ijnhp.nitrocdn.com/pywIAllcUPgoWDXtkiXtBgvTOSromKIg/assets/images/optimized/rev-5794eaa/www.jaypeehotels.com/blog/wp-content/uploads/2025/06/b6.jpg",
        title: "Grilled Potatoes",
        subtitle: "Meat, Potatoes, Rice, Tomato",
      },
      {
        id: 2,
        img: "https://img.freepik.com/free-photo/spaghetti-with-meatballs-tomato-sauce_140725-3677.jpg?w=740",
        title: "Spaghetti with Meatballs",
        subtitle: "Pasta, Tomato Sauce, Cheese",
      },
      {
        id: 3,
        img: "https://img.freepik.com/free-photo/mixed-grill-meat-plate-vegetables_140725-10157.jpg?w=740",
        title: "Mixed Grill Platter",
        subtitle: "Meat, Veggies, Spices",
      },
      {
        id: 4,
        img: "https://www.datocms-assets.com/20941/1606313557-worlds-most-famous-salads-greek.jpeg?w=1000&fit=max&fm=jpg",
        title: "Fresh Garden Salad",
        subtitle: "Lettuce, Tomato, Cucumber",
      },
    ],
    []
  );

  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  // Preload + debug image loading
  useEffect(() => {
    images.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        // useful in console if you had problems loading images
        // console.log("preloaded:", src);
      };
      img.onerror = () => {
        // log broken URLs to console so you can replace them
        // eslint-disable-next-line no-console
        console.error("Hero image failed to load:", src);
      };
      img.src = src;
    });
  }, [images]);

  // autoplay slideshow
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % images.length);
    }, 4500);
    return () => clearInterval(intervalRef.current);
  }, [images.length]);

  const gotoPrev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const gotoNext = () => setCurrent((c) => (c + 1) % images.length);

  return (
    <header className="relative w-full min-h-screen overflow-hidden">
      {/* Slideshow images as absolute <img> elements (more reliable than background-image) */}
      <div className="absolute inset-0 z-0">
        {images.map((src, idx) => {
          const active = idx === current;
          return (
            <img
              key={src}
              src={src}
              alt={`Slide ${idx + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out transform-gpu ${
                active ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`}
              style={{ willChange: "opacity, transform" }}
              loading="lazy"
            />
          );
        })}
        {/* dark overlay to improve contrast */}
        <div className="absolute inset-0 bg-black/55 z-10" />
      </div>

      {/* Decorative thin lines */}
      <div className="absolute left-0 right-0 top-28 border-t border-white/10 z-20 pointer-events-none" />
      <div className="absolute left-0 right-0 bottom-36 border-t border-white/10 z-20 pointer-events-none" />

      {/* Center content (on top) */}
      <div className="relative z-30 flex items-center justify-center text-center w-full h-[78vh] px-6">
        <div className="max-w-4xl">
          <div
            className="text-4xl md:text-6xl text-amber-200 tracking-wide"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Example Restaurant
          </div>
          <h1 className="mt-6 text-3xl md:text-6xl lg:text-7xl font-extrabold uppercase text-white tracking-wide drop-shadow-lg">
            Delicious Specialties
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            Experience the finest cuisine with a cozy atmosphere and exceptional service.
          </p>
        </div>
      </div>

      {/* Prev / Next controls */}
      <button
        aria-label="Previous"
        onClick={gotoPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-black/30 text-white flex items-center justify-center hover:bg-black/50"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        aria-label="Next"
        onClick={gotoNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-black/30 text-white flex items-center justify-center hover:bg-black/50"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Bottom dish strip */}
      <div className="absolute left-0 right-0 bottom-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-start">
            {dishes.map((d) => (
              <div key={d.id} className="flex flex-col items-center">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden  bg-white">
                  <img src={d.img} alt={d.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="mt-3 text-sm md:text-base font-semibold text-white text-center">
                  {d.title}
                </div>
                <div className="text-xs md:text-sm text-gray-300 mt-1 text-center">
                  {d.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
