import React, { useEffect, useRef, useState } from "react";

/* === Fade-in on scroll hook === */
function useFadeIn(threshold = 0.2) {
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

/* === Single Service Card === */
const ServiceCard = ({ Icon, title, children, delay = 0 }) => (
  <div
    className={`flex flex-col items-center text-center px-6 transform transition-all duration-700 ease-out`}
    style={{
      opacity: 0,
      animation: `fadeUp 0.8s ease forwards`,
      animationDelay: `${delay}s`,
    }}
  >
    <div className="mb-6">
      <div className="w-16 h-16 flex items-center justify-center rounded-full">
        <Icon className="w-10 h-10 stroke-2 text-amber-400" aria-hidden />
      </div>
    </div>

    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">
      {title}
    </h3>
    <p className="text-sm md:text-base text-gray-500 max-w-xs">{children}</p>
  </div>
);

/* === Icons === */
const CakeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <path d="M3 21h18" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M5 21v-6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7 10v-2a2 2 0 1 1 4 0v2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13 10v-2a2 2 0 1 1 4 0v2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MeetingIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <path d="M8 7h8M8 12h8M8 17h5" strokeLinecap="round" strokeLinejoin="round" />
    <rect
      x="2"
      y="3"
      width="20"
      height="18"
      rx="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrayIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <path d="M3 7h18" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M5 7v6a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 7c0-1.657 1.567-3 3.5-3S15 5.343 15 7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function ServicesSection() {
  const [ref, visible] = useFadeIn(0.15);

  return (
    <section ref={ref} className="relative bg-white py-20 overflow-hidden">
      <style>
        {`
          @keyframes fadeUp {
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

      <div
        className={`max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* === Title with Decorative Word === */}
        <div className="relative text-center mb-12">
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            aria-hidden
          >
            <span
              style={{ fontFamily: "'Great Vibes', cursive" }}
              className="text-6xl md:text-8xl lg:text-[120px] text-amber-400 opacity-40 leading-none select-none"
            >
              Services
            </span>
          </div>

          <h2 className="relative z-10 text-3xl md:text-4xl font-extrabold text-gray-900">
            Catering Services
          </h2>
        </div>

        {/* === Service Cards (Animated Sequentially) === */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-12 gap-x-8 items-start">
          <div
            className={`transform transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "0.1s" }}
          >
            <ServiceCard Icon={CakeIcon} title="Birthday Party" delay={0.1}>
              Even the all-powerful Pointing has no control about the blind
              texts — it is an almost unorthographic.
            </ServiceCard>
          </div>

          <div
            className={`transform transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "0.3s" }}
          >
            <ServiceCard Icon={MeetingIcon} title="Business Meetings" delay={0.3}>
              Professional catering for corporate events, small meetings to big
              conferences with timely service.
            </ServiceCard>
          </div>

          <div
            className={`transform transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "0.5s" }}
          >
            <ServiceCard Icon={TrayIcon} title="Wedding Party" delay={0.5}>
              Full wedding menus, personalized desserts and table service to
              make your day unforgettable.
            </ServiceCard>
          </div>
        </div>
      </div>
    </section>
  );
}
