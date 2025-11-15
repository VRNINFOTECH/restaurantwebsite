import React, { useEffect, useRef, useMemo, useState } from "react";
import "./About.css";
import imgTall from "../../assets/heroimage3.jpg";
import imgTall2 from "../../assets/heroimage1.jpg";

/* === Count-up Hook === */
function useCountUp({ end, duration = 1500, startWhen = true }) {
  const [value, setValue] = useState(0);
  const rafRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    if (!startWhen) return;
    startRef.current = performance.now();

    function step(now) {
      const elapsed = now - startRef.current;
      const t = Math.min(1, elapsed / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      const current = Math.floor(end * ease);
      setValue(current);
      if (t < 1) rafRef.current = requestAnimationFrame(step);
      else setValue(end);
    }

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [end, duration, startWhen]);

  return value;
}

/* === Fade-in Hook for Heading === */
function useFadeIn(threshold = 0.3) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

export default function AboutSection() {
  const stats = useMemo(
    () => [
      { id: 1, end: 18, label: "YEARS OF EXPERIENCED" },
      { id: 2, end: 100, label: "MENUS / DISH" },
      { id: 3, end: 50, label: "STAFFS" },
      { id: 4, end: 15000, label: "HAPPY CUSTOMERS" },
    ],
    []
  );

  const containerRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartCount(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const counts = stats.map((s) =>
    useCountUp({ end: s.end, duration: 1600, startWhen: startCount })
  );

  // Fade-in for heading only
  const [headingRef, headingVisible] = useFadeIn(0.25);

  return (
    <section className="py-20 bg-white">
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: stacked images */}
          <div className="flex justify-center md:justify-start">
            <div className="relative w-[320px] md:w-[360px] lg:w-[420px]">
              {/* bottom floating image (optional placeholder div for design balance) */}
              <div className="absolute left-8 top-8 w-[260px] md:w-[300px] lg:w-[340px] rounded-md overflow-hidden shadow-lg transform translate-y-8 md:translate-y-10">
                <div className="float-card group"></div>
              </div>

              {/* flipping image */}
              <div className="relative">
                <div className="book-wrap">
                  <div className="book-side book-front">
                    <img
                      src={imgTall}
                      alt="Chef finishing a dish"
                      className="w-[320px] md:w-[360px] lg:w-[420px] h-[420px] md:h-[560px] object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="book-side book-back">
                    <img
                      src={imgTall2}
                      alt="Alternate view"
                      className="w-[320px] md:w-[360px] lg:w-[420px] h-[420px] md:h-[560px] object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text Content */}
          <div
            ref={headingRef}
            className={`text-left transition-all duration-700 ${
              headingVisible
                ? "opacity-100 translate-y-0 animate-[fadeInUp_0.8s_ease-out_forwards]"
                : "opacity-0 translate-y-4"
            }`}
          >
            <div className="mb-2">
              <div
                className="text-4xl md:text-5xl text-amber-300/90"
                style={{ fontFamily: "'Great Vibes', cursive", lineHeight: 0.9 }}
                aria-hidden
              >
                About
              </div>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Example
              <br />
              <span className="text-4xl md:text-6xl block mt-1">Restaurant</span>
            </h2>

            <p className="mt-6 text-gray-600 max-w-xl">
              A small river named Duden flows by their place and supplies it
              with the necessary regalia. It is a paradisematic country, in
              which roasted parts of sentences fly into your mouth. Fresh
              ingredients, honest cooking and warm hospitality — that’s our
              promise.
            </p>

            <div className="mt-6 text-gray-700">
              <div className="text-sm">
                Mon – Fri <span className="font-semibold">8 AM – 11 PM</span>
              </div>
            </div>

            <div className="mt-6">
              <a
                href="tel:+19781234567"
                className="inline-block text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-400 no-underline"
              >
                +1–978–123–4567
              </a>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div
          ref={containerRef}
          className="mt-16 grid grid-cols-1 md:grid-cols-5 gap-6 items-start md:items-center"
        >
          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, idx) => (
              <div
                key={s.id}
                className="flex flex-col items-start md:items-center"
              >
                <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-amber-400">
                  {counts[idx].toLocaleString()}
                </div>
                <div className="mt-2 text-xs md:text-sm text-gray-500 tracking-wide uppercase">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-1 text-gray-600">
            <p>
              A small river named Duden flows by their place and supplies it
              with the necessary regelialia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
