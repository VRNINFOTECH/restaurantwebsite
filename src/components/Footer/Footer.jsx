import React from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/* === Social Icons === */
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

const IconInsta = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.2A3 3 0 1 0 15 11 3 3 0 0 0 12 8.2zm4.8-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1z" />
  </svg>
);

export default function Footer() {
  const ig = [
    "https://img.freepik.com/free-photo/top-view-fast-food-mix-mozzarella-sticks-club-sandwich-hamburger-mushroom-pizza-caesar-shrimp-salad-french-fries-ketchup-mayo-cheese-sauces-table_141793-3998.jpg?semt=ais_hybrid&w=740&q=80",
    "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=600&auto=format&fit=crop",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM61zOtm5UAXpwoXdS1nNrk1BLcj5Fe4MKVw&s",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop",
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.email?.value?.trim();
    if (!email) return;

    toast.success(`🎉 Thanks for subscribing, ${email}!`);
    form.reset();
  };

  return (
    <footer className="bg-[#0f0f0f] text-gray-300 relative">
      {/* Toastify container */}
      <ToastContainer position="bottom-right" autoClose={2200} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Column 1: logo + about + socials */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">
              Example Restaurant
            </h3>
            <p className="text-gray-400 mb-6">
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition"
                aria-label="Twitter"
              >
                <IconTwitter className="w-5 h-5 text-white" />
              </a>

              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition"
                aria-label="Facebook"
              >
                <IconFb className="w-5 h-5 text-white" />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition"
                aria-label="Instagram"
              >
                <IconInsta className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Column 2: open hours */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-6">Open Hours</h4>
            <dl className="text-gray-400 space-y-3">
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((day, i) => (
                <div key={i} className="flex justify-between">
                  <dt>{day}</dt>
                  <dd>{i >= 4 ? "9:00 - 02:00" : "9:00 - 24:00"}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Column 3: Instagram grid */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-6">Instagram</h4>
            <div className="grid grid-cols-3 gap-2">
              {ig.map((src, idx) => (
                <a
                  key={idx}
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-sm"
                >
                  <img
                    src={src}
                    alt={`ig-${idx}`}
                    className="w-full h-20 object-cover transform hover:scale-105 transition"
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-6">
              Stay updated with our latest offers and menu specials.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-4">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="Enter email address"
                className="w-full bg-gray-800 border border-gray-700 placeholder-gray-400 text-gray-200 px-4 py-3 rounded"
              />
              <button
                type="submit"
                className="w-full bg-amber-400 text-black font-semibold px-4 py-3 rounded hover:bg-amber-300 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} All rights reserved | Made with ❤️ by{" "}
          <a
            href="https://www.instagram.com/sathwik._31?igsh=MXI0YzdtNG12Nzgycw=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:underline"
          >
            Sathwik Kamath
          </a>
        </div>
      </div>
    </footer>
  );
}
