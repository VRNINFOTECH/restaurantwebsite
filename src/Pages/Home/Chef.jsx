// src/components/Chef/Chef.jsx
import React from "react";

/**
 * Chef.jsx
 * - Tailwind CSS required
 * - Optional: add "Great Vibes" font to index.html for the cursive word:
 *   <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet" />
 *
 * Usage:
 * import Chef from './components/Chef/Chef';
 * <Chef />
 */

const chefs = [
  {
    id: 1,
    name: "John Smooth",
    role: "Restaurant Owner",
    img: "https://img.freepik.com/free-photo/chef-cooking-kitchen-while-wearing-professional-attire_23-2151208316.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    id: 2,
    name: "Rebeca Welson",
    role: "Head Chef",
    img: "https://thumbs.dreamstime.com/b/female-chef-14984977.jpg",
  },
  {
    id: 3,
    name: "Kharl Branyt",
    role: "Chef",
    img: "https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg?cs=srgb&dl=pexels-miquel-ferran-gomez-figueroa-2172703-3814446.jpg&fm=jpg",
  },
  {
    id: 4,
    name: "Luke Simon",
    role: "Chef",
    img: "https://t3.ftcdn.net/jpg/01/06/20/40/360_F_106204059_lleqNc7r5xqH4g0Ksm8xSwUr5bh3NiJy.jpg",
  },
];

const IconTwitter = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 5.92c-.66.3-1.37.5-2.12.59.76-.46 1.35-1.2 1.63-2.07-.71.42-1.5.72-2.34.88A3.64 3.64 0 0 0 12.2 8.4a10.33 10.33 0 0 1-7.5-3.8 3.66 3.66 0 0 0 1.13 4.87c-.56-.02-1.09-.17-1.55-.43v.04a3.64 3.64 0 0 0 2.92 3.57c-.28.08-.57.12-.87.12-.21 0-.42-.02-.62-.06a3.66 3.66 0 0 0 3.41 2.55A7.31 7.31 0 0 1 3 18.1a10.3 10.3 0 0 0 5.57 1.63c6.68 0 10.33-5.53 10.33-10.33v-.47c.7-.5 1.3-1.12 1.77-1.83-.64.28-1.33.47-2.05.55z" />
  </svg>
);

const IconFb = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 12.07C22 6.58 17.52 2 12.03 2S2.06 6.58 2.06 12.07C2.06 17.06 5.99 21.27 10.64 21.98v-6.96H8.25v-2.95h2.39V9.26c0-2.37 1.4-3.68 3.55-3.68 1.03 0 2.1.18 2.1.18v2.31h-1.18c-1.16 0-1.52.72-1.52 1.46v1.75h2.59l-.41 2.95h-2.18v6.96C18.01 21.27 22 17.06 22 12.07z" />
  </svg>
);

const IconGoogle = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M21.8 10H12v4h5.2A4.8 4.8 0 0 1 12 19.8 7.8 7.8 0 1 1 19.8 12c0-.54-.05-1.06-.15-1.56z" />
  </svg>
);

const IconInsta = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.2A3 3 0 1 0 15 11 3 3 0 0 0 12 8.2zm4.8-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1z" />
  </svg>
);

function ChefCard({ chef }) {
  return (
    <article className="bg-white">
      <div className="rounded-2xl overflow-hidden shadow-sm">
        <img
          src={chef.img}
          alt={chef.name}
          className="w-full h-[380px] object-cover rounded-2xl"
          loading="lazy"
        />
      </div>

      <div className="mt-6 text-left md:text-left">
        <h3 className="text-lg md:text-xl font-semibold text-gray-900">{chef.name}</h3>
        <p className="text-sm text-gray-400 mt-1">{chef.role}</p>

        <div className="mt-4 flex items-center gap-4 text-amber-400" aria-hidden>
          <a href="#" className="hover:text-amber-500" aria-label={`Twitter of ${chef.name}`}>
            <IconTwitter className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-amber-500" aria-label={`Facebook of ${chef.name}`}>
            <IconFb className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-amber-500" aria-label={`Google of ${chef.name}`}>
            <IconGoogle className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-amber-500" aria-label={`Instagram of ${chef.name}`}>
            <IconInsta className="w-5 h-5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ChefSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Title with decorative cursive behind */}
        <div className="relative text-center mb-12">
          <span
            className="pointer-events-none select-none absolute inset-x-0 top-0 text-6xl md:text-8xl lg:text-[120px] text-amber-200 opacity-40"
            style={{ fontFamily: "'Great Vibes', cursive", lineHeight: 0.9 }}
            aria-hidden
          >
            Chef
          </span>

          <h2 className="relative text-3xl md:text-4xl font-extrabold text-gray-900">Our Master Chef</h2>
        </div>

        {/* Grid of chefs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 items-start">
          {chefs.map((c) => (
            <ChefCard key={c.id} chef={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
