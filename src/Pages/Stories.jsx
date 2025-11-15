// src/pages/Stories.jsx
import React, { useEffect, useRef } from "react";
import Button from "../components/Button UI/GlowButton"; // adjust path if needed

const blocks = [
  {
    key: "food",
    title: "Our Food",
    subtitle: "Seasonal. Honest. Delicious.",
    text: `We source fresh seasonal ingredients and transform them into dishes that celebrate texture, balance and flavour. 
    From hearth-baked breads to slow-braised mains and vibrant plant-forward plates — every dish is composed with care and served with pride.`,
    img: "https://images.unsplash.com/photo-1543353071-087092ec393a?q=80&w=1400&auto=format&fit=crop",
    cta: { label: "See Menu", href: "/menu" },
  },
  {
    key: "chefs",
    title: "Our Chefs",
    subtitle: "Craft & Curiosity",
    text: `Led by Head Chef Marco Santini, our kitchen is a team of inquisitive cooks trained in classical technique and modern simplicity. 
    They refine recipes, test seasonal combinations, and plate each dish with the same care a painter gives a canvas.`,
    img: "https://www.ecoleducasse.com/application/files/7816/6006/5596/Main_be_professional_chef.jpg",
    cta: { label: "Meet the Team", href: "/about#team" },
  },
  {
    key: "hygiene",
    title: "Hygiene & Safety",
    subtitle: "Clean kitchens. Safe dining.",
    text: `We maintain rigorous cleanliness standards: temperature checks, calibrated sanitisation routines, and separate prep lines to avoid cross-contamination. 
    Our front-of-house team follows contactless practices where possible, and we prioritise safe, comfortable dining for every guest.`,
    img: "https://aaafoodhandler.com/wp-content/uploads/2025/09/16-1.png",
    cta: { label: "Our Standards", href: "/about#hygiene" },
  },
];

export default function Stories() {
  const refs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
          } else {
            // remove if you want fade-out when leaving; currently keeps visible
            // el.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.18 }
    );

    Object.values(refs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* page title */}
        <header className="text-center mb-12">
          <div
            className="text-5xl md:text-7xl text-amber-400 pt-25"
            style={{ fontFamily: "'Great Vibes', cursive", lineHeight: 0.9 }}
          >
            Our Story
          </div>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Food, craft and care — learn what makes our kitchen tick and why guests keep returning.
          </p>
        </header>

        {/* blocks */}
        <section className="space-y-20">
          {blocks.map((b, i) => {
            const isImageLeft = i % 2 === 0; // alternate or keep same side; user asked one side images one side content — this alternates for variety
            return (
              <article
                key={b.key}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center"
              >
                {/* Image column */}
                <div
                  className={`relative overflow-hidden rounded-2xl shadow-lg ${
                    isImageLeft ? "order-1 lg:order-1" : "order-1 lg:order-2"
                  }`}
                >
                  <img
                    src={b.img}
                    alt={b.title}
                    loading="lazy"
                    className="w-full h-80 md:h-[440px] object-cover transform transition-transform duration-700 hover:scale-105"
                  />
                  {/* subtle overlay label */}
                  <div className="absolute left-6 bottom-6 bg-black/40 backdrop-blur-sm rounded-md px-4 py-2 text-white">
                    <div className="text-sm uppercase tracking-wider text-amber-200 font-semibold">
                      {b.subtitle}
                    </div>
                  </div>
                </div>

                {/* Content column */}
                <div
                  ref={(el) => (refs.current[b.key] = el)}
                  className={`transition-all duration-700 translate-y-8 opacity-0 will-change-transform ${
                    isImageLeft ? "order-2 lg:order-2" : "order-2 lg:order-1"
                  }`}
                >
                  <div className="max-w-xl">
                    <h3
                      className="text-3xl md:text-4xl font-extrabold text-gray-900"
                      style={{ fontFamily: "inherit" }}
                    >
                      {b.title}
                    </h3>
                    <p className="mt-4 text-gray-600 text-base leading-relaxed">
                      {b.text}
                    </p>

                    <div className="mt-6 flex gap-3">
                      <a href={b.cta.href}>
                        <Button label={b.cta.label} color="#facc15" />
                      </a>
                      <a href="/contact" className="inline-flex items-center text-sm text-gray-700 underline-offset-2 hover:underline">
                        Contact us
                      </a>
                    </div>
                  </div>
                </div>

                {/* inline style to trigger visibility class */}
                <style>
                  {`
                    /* when the observer adds .is-visible to the content node, animate in */
                    .is-visible {
                      transform: translateY(0) !important;
                      opacity: 1 !important;
                    }

                    /* initial state already set via classes above */
                    `}
                </style>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
