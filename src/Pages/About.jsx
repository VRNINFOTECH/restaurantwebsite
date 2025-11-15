import React, { useEffect, useRef, useState } from "react";
import Button from "../components/Button UI/GlowButton";

/* === Your Original Image URLs (kept exactly) === */
const HERO_BG = "https://media.istockphoto.com/id/1446478827/photo/a-chef-is-cooking-in-his-restaurants-kitchen.jpg?s=612x612&w=0&k=20&c=jwKJmGErrLe2XsTWNYEEyiNicudYVA4j8jvnTiJdp58=";
const CHEF_IMG = "https://www.ecoleducasse.com/application/files/7816/6006/5596/Main_be_professional_chef.jpg";
const GALLERY = [
  "https://aaafoodhandler.com/wp-content/uploads/2025/09/16-1.png",
];

/* === Fallback placeholder for failed images === */
const PLACEHOLDER = "https://picsum.photos/1200/800?blur=2";

/**
 * PROXY HELPER
 * Uses images.weserv.nl to proxy any remote image so browsers don't block it.
 * If input is already a same-origin or data URL, it returns it unchanged.
 *
 * Example output:
 * https://images.weserv.nl/?url=example.com/path/image.jpg&output=webp&w=1600&fit=cover
 */
function proxied(src, opts = {}) {
  if (!src) return src || PLACEHOLDER;

  // If it's a data URL or already same origin relative path, return as-is
  if (src.startsWith("data:") || src.startsWith("/")) return src;

  try {
    const u = new URL(src);
    // If it's already served over Unsplash or another known CDN that supports https reliably,
    // you can skip proxying for performance. We'll proxy everything to be safe.
    // Build host+path+search, without protocol
    const hostPath = u.host + u.pathname + (u.search || "");
    const params = new URLSearchParams({
      url: hostPath,
      output: "webp",
      w: opts.w || "1600",
      h: opts.h || "",
      fit: opts.fit || "cover",
    });
    // images.weserv.nl supports `url=` without protocol
    return `https://images.weserv.nl/?${params.toString()}`;
  } catch (err) {
    // If URL parsing fails, return original src (will likely fail later -> fallback)
    return src;
  }
}

/* Utility: fade-in hook on scroll */
function useFadeIn(threshold = 0.25) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            o.disconnect();
          }
        });
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* Utility: Count-up animation */
function useCountUp(end, duration = 1400, start) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const startTime = performance.now();
    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(Math.floor(end * ease));
      if (t < 1) raf = requestAnimationFrame(step);
      else setVal(end);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [end, duration, start]);
  return val;
}

/* === Image Fallback Handler === */
function handleImgError(e) {
  if (e && e.target) {
    e.target.onerror = null;
    e.target.src = PLACEHOLDER;
  }
}

/* === Stats Block === */
function Stat({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-amber-400">
        {value}
      </div>
      <div className="mt-2 text-xs md:text-sm text-gray-500 uppercase tracking-wider text-center">
        {label}
      </div>
    </div>
  );
}

/* === About Page === */
export default function About() {
  const statsRef = useRef(null);
  const [startStats, setStartStats] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setStartStats(true);
            o.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const s1 = useCountUp(18, 1400, startStats);
  const s2 = useCountUp(120, 1400, startStats);
  const s3 = useCountUp(45, 1400, startStats);
  const s4 = useCountUp(15000, 1400, startStats);

  const [heroRef, heroVisible] = useFadeIn(0.15);
  const [pillarsRef, pillarsVisible] = useFadeIn(0.25);
  const [timelineRef, timelineVisible] = useFadeIn(0.2);
  const [chefRef, chefVisible] = useFadeIn(0.25);
  const [galleryRef, galleryVisible] = useFadeIn(0.25);
  const [ctaRef, ctaVisible] = useFadeIn(0.2);

  const timeline = [
    {
      year: 2007,
      title: "Humble Beginnings",
      text: "We started as a family popup — a small menu and big dreams.",
    },
    {
      year: 2014,
      title: "First Restaurant",
      text: "Opened our first bricks-and-mortar with regional recipes at heart.",
    },
    {
      year: 2021,
      title: "New Horizons",
      text: "Expanded to a second location and introduced a tasting menu.",
    },
  ];

  /* proxied background for hero (use proxied so mixed-content/hotlinking won't block) */
  const heroBgSafe = proxied(HERO_BG, { w: 1800 });

  return (
    <main className="text-gray-800">
      {/* === HERO === */}
      <section
        ref={heroRef}
        className={`relative w-full h-[64vh] md:h-[72vh] lg:h-[78vh] flex items-center transition-opacity duration-700 ${
          heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
        style={{
          backgroundImage: `url(${heroBgSafe})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 lg:px-20">
          <div className="text-center md:text-left text-white">
            <div
              className="text-5xl md:text-7xl text-amber-200 opacity-95"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Example
            </div>

            <h1 className="mt-4 text-3xl md:text-5xl font-extrabold uppercase tracking-tight drop-shadow-lg">
              A Taste of Tradition, A Touch of Modernity
            </h1>

            <p className="mt-4 max-w-2xl text-sm md:text-base text-gray-200">
              We craft memorable dining moments using seasonal ingredients,
              open-hearted service and recipes inspired by travel.
            </p>

            <div className="mt-6 flex justify-center md:justify-start gap-4">
              <Button
                label="Book a Table"
                color="#facc15"
                onClick={() => (window.location.href = "/reserve")}
              />
              <Button
                label="See Menu"
                color="#0b74b3"
                onClick={() => (window.location.href = "/menu")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* === MISSION / VISION / VALUES === */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div
            ref={pillarsRef}
            className={`transition-all duration-700 ${
              pillarsVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <div className="mb-8">
              <h2
                className="text-4xl md:text-5xl text-amber-300"
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  lineHeight: 0.9,
                }}
              >
                Mission
              </h2>
              <p className="mt-3 text-gray-600 max-w-3xl">
                Deliver honest, seasonal food that brings friends and families
                together — every plate with a story. We prioritize locally
                sourced ingredients, sustainable practices and warm, thoughtful
                service.
              </p>
            </div>

            <div className="mb-8">
              <h2
                className="text-4xl md:text-5xl text-amber-300"
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  lineHeight: 0.9,
                }}
              >
                Vision
              </h2>
              <p className="mt-3 text-gray-600 max-w-3xl">
                To be a joyful place where modern techniques meet culinary
                heritage — accessible, memorable and community-driven. We want
                to inspire local food culture and make great dining approachable.
              </p>
            </div>

            <div className="mb-8">
              <h2
                className="text-4xl md:text-5xl text-amber-300"
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  lineHeight: 0.9,
                }}
              >
                Values
              </h2>
              <p className="mt-3 text-gray-600 max-w-3xl">
                Craft, care and curiosity — we experiment with respect and serve
                with humility. Transparency, seasonal menus and continual
                education are at our core.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* === TIMELINE === */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8">
            Our Journey
          </h2>

          <div
            ref={timelineRef}
            className={`relative pl-8 md:pl-16 transition-all duration-700 ${
              timelineVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <div className="absolute left-6 md:left-10 top-0 bottom-0 w-1 bg-amber-200/50 rounded" />

            <div className="space-y-10">
              {timeline.map((t, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[6.5px] md:-left-[10px] top-1 w-5 h-5 md:w-6 md:h-6 rounded-full bg-amber-400 ring-4 ring-white shadow" />
                  <div className="pl-8 md:pl-12">
                    <div className="text-amber-400 font-extrabold text-xl md:text-2xl">
                      {t.year}
                    </div>
                    <h3 className="mt-2 text-lg md:text-xl font-semibold">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-gray-600 max-w-3xl">{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* === CHEF HIGHLIGHT === */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div
            ref={chefRef}
            className={`transition-all duration-700 ${
              chefVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <img
              src={proxied(CHEF_IMG, { w: 1200 })}
              alt="Head Chef"
              onError={handleImgError}
              className="w-full rounded-2xl shadow-lg object-cover h-[420px]"
              loading="lazy"
            />
            {/* small dev link to open original in new tab for debugging */}
            <div className="mt-2 text-xs text-gray-400">
              <a href={CHEF_IMG} target="_blank" rel="noreferrer" className="hover:underline">Open original image</a>
            </div>
          </div>

          <div
            className={`transition-all duration-700 ${
              chefVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <div
              className="text-amber-300"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Chef
            </div>
            <h3 className="text-3xl md:text-4xl font-extrabold mt-3">
              Marco Santini — Head Chef & Co-founder
            </h3>
            <p className="mt-4 text-gray-600">
              Marco brings 20 years of kitchen experience, combining classical
              technique with bold seasonal flavors. He leads the team with
              curiosity and kindness.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex gap-3 items-center">
                <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 font-bold">
                  ★
                </div>
                <div>
                  <div className="text-sm text-gray-500">Signature dish</div>
                  <div className="font-semibold">
                    Slow-braised short rib with gremolata
                  </div>
                </div>
              </div>

              <Button
                label="Meet the Team"
                color="#0b74b3"
                onClick={() => (window.location.href = "/stories")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* === STATS === */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 md:px-10" ref={statsRef}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <Stat value={s1} label="Years Experience" />
            <Stat value={s2} label="Menu Items" />
            <Stat value={s3} label="Staff" />
            <Stat value={s4.toLocaleString()} label="Happy Customers" />
          </div>
        </div>
      </section>


      {/* === CTA / BOOK === */}
      <section
        ref={ctaRef}
        className={`py-16 bg-gradient-to-tr from-amber-50 to-white transition-all duration-700 ${
          ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold">
              Ready for a table?
            </h3>
            <p className="mt-2 text-gray-600">
              Reserve now to experience the seasonal tasting or our a la carte
              menu.
            </p>
          </div>

          <div>
            <Button
              label="Reserve Now"
              color="#facc15"
              onClick={() => (window.location.href = "/contact")}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
