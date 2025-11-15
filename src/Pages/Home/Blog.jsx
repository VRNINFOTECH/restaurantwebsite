// src/components/BlogPosts/BlogPosts.jsx
import React from "react";

/**
 * BlogPosts.jsx
 * - No hooks at module level (safe)
 * - Replace image URLs with your images if needed
 */

const samplePosts = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop",
    date: "Sept. 06, 2019",
    author: "Admin",
    title: "Taste the delicious foods in Asia",
    excerpt:
      "A short intro about flavors, local markets, and unique cooking methods from across the continent.",
    comments: 3,
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1400&auto=format&fit=crop",
    date: "Sept. 06, 2019",
    author: "Admin",
    title: "Taste the delicious foods in Asia",
    excerpt:
      "A short intro about flavors, local markets, and unique cooking methods from across the continent.",
    comments: 3,
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1400&auto=format&fit=crop",
    date: "Sept. 06, 2019",
    author: "Admin",
    title: "Taste the delicious foods in Asia",
    excerpt:
      "A short intro about flavors, local markets, and unique cooking methods from across the continent.",
    comments: 3,
  },
];

function MetaRow({ date, author }) {
  return (
    <div className="flex items-center text-sm text-gray-400 gap-4">
      <span>{date}</span>
      <span className="hidden sm:inline">|</span>
      <span>{author}</span>
    </div>
  );
}

export default function BlogPosts({ posts }) {
  // Optional: accept `posts` as prop; fallback to samplePosts
  const items = posts && posts.length ? posts : samplePosts;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Title area */}
        <div className="relative text-center mb-12">
          <span
            className="pointer-events-none select-none absolute inset-x-0 top-0 text-6xl md:text-8xl lg:text-[120px] text-amber-200 opacity-40"
            style={{ fontFamily: "'Great Vibes', cursive", lineHeight: 0.9 }}
            aria-hidden
          >
            Blog
          </span>
          <h2 className="relative text-3xl md:text-4xl font-extrabold text-gray-900">Recent Posts</h2>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((p) => (
            <article
              key={p.id}
              className="bg-white border border-gray-100 shadow-sm overflow-hidden transform hover:shadow-md hover:-translate-y-1 transition"
            >
              {/* Image */}
              <div className="h-56 md:h-48 lg:h-56 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
              </div>

              {/* Content */}
              <div className="p-6">
                <MetaRow date={p.date} author={p.author} />
                <h3 className="mt-4 text-xl md:text-2xl font-bold text-gray-900">{p.title}</h3>
                <p className="mt-4 text-gray-600 leading-relaxed">{p.excerpt}</p>

                <div className="mt-6 flex items-center justify-between">
                  <a href="#" className="text-amber-400 font-medium hover:underline">
                    Read more
                  </a>

                  <div className="flex items-center text-gray-400 gap-2 text-sm">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path
                        d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{p.comments}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
