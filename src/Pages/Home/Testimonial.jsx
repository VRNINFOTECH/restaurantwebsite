// src/components/Testimony/Testimony.jsx
import React from "react";

/**
 * Testimony.jsx
 * - Tailwind CSS required
 * - Add "Great Vibes" font to public/index.html for the cursive word (optional):
 *   <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet" />
 */

const testimonials = [
  {
    id: 1,
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTHMtUvISan43TzfKIeDnv88HLsAjldqg9zg&s",
    quote:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    name: "Ian Boner",
    role: "Customer",
  },
  {
    id: 2,
    avatar: "https://www.zoho.com/inventory/case-study/images/maxime-loiselle.jpg",
    quote:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    name: "Jason McClean",
    role: "Customer",
  },
  {
    id: 3,
    avatar: "https://anthillonline.com/wp-content/uploads/2019/10/testimonial-videography.jpg",
    quote:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    name: "Mark Stevenson",
    role: "Customer",
  },
];

const QuoteBadge = () => (
  <div className="w-10 h-10 rounded-full bg-amber-300 flex items-center justify-center text-white shadow-md -translate-y-1/3">
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M7 7h3v6H7zM14 7h3v6h-3z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

function TestimonyCard({ t }) {
  return (
    <article className="max-w-md mx-auto text-center px-6">
      <div className="relative inline-block">
        <img
          src={t.avatar}
          alt={t.name}
          className="w-36 h-36 md:w-40 md:h-40 rounded-full object-cover ring-4 ring-white shadow-lg"
          loading="lazy"
        />
        <div className="absolute -right-3 bottom-0">
          <QuoteBadge />
        </div>
      </div>

      <p className="mt-8 text-center text-gray-600 leading-relaxed">{t.quote}</p>

      <h3 className="mt-8 text-lg md:text-xl font-semibold text-gray-900">{t.name}</h3>
      <div className="mt-2 text-xs tracking-wider text-gray-400 uppercase">{t.role}</div>
    </article>
  );
}

export default function Testimony() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* title with decorative cursive behind */}
        <div className="relative text-center mb-12">
          <span
            className="pointer-events-none select-none absolute inset-x-0 top-0 text-6xl md:text-8xl lg:text-[120px] text-amber-200 opacity-40"
            style={{ fontFamily: "'Great Vibes', cursive", lineHeight: 0.9 }}
            aria-hidden
          >
            Testimony
          </span>

          <h2 className="relative text-3xl md:text-4xl font-extrabold text-gray-900">Happy Customer</h2>
        </div>

        {/* testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {testimonials.map((t) => (
            <TestimonyCard key={t.id} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
