// src/components/Navbar/Navabr.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import Button from "../Button UI/GlowButton"; // adjust path if needed

const MenuIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export default function Navabr() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef(null);

  // close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // update CSS variable --header-height so page content can use it
  useEffect(() => {
    const setHeaderHeight = () => {
      if (headerRef.current) {
        const h = headerRef.current.offsetHeight;
        document.documentElement.style.setProperty("--header-height", `${h}px`);
      }
    };

    setHeaderHeight();
    window.addEventListener("resize", setHeaderHeight);
    // also recalc on font/load images finish (small delay)
    const t = setTimeout(setHeaderHeight, 100);
    return () => {
      window.removeEventListener("resize", setHeaderHeight);
      clearTimeout(t);
    };
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/menu", label: "Menu" },
    { to: "/stories", label: "Stories" },
    { to: "/contact", label: "Contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header ref={headerRef} className="fixed top-0 left-0 w-full z-50">
      <nav
        className="w-full bg-transparent text-white shadow-sm"
        role="navigation"
        aria-label="Main Navigation"
        style={{ borderBottom: "none" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center flex-shrink-0">
              <Link to="/" className="text-2xl md:text-3xl font-bold drop-shadow text-amber-400"
                    style={{ fontFamily: "'Great Vibes', cursive" }} aria-label="Feliciano home">
               Example Restaurant
              </Link>
            </div>

            {/* Desktop links */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-2 py-1 text-sm font-medium transition-colors ${
                    isActive(link.to) ? "text-amber-300" : "text-amber-200 hover:text-amber-300"
                  }`}
                >
                  {link.label}
                  {isActive(link.to) && (
                    <span className="absolute left-0 -bottom-2 w-full h-0.5 bg-amber-300 rounded" />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/contact" aria-label="Reserve a table">
                <Button label="Book a Table" color="#facc15" onClick={() => {}} />
              </Link>
            </div>

            {/* Mobile toggle */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setOpen((s) => !s)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="p-2 rounded-md bg-black/20 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-amber-300"
              >
                {open ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu with smooth height animation (inline style for precise control) */}
        <div
          id="mobile-menu"
          className="md:hidden overflow-hidden bg-transparent text-amber-300"
          style={{
            transition: "max-height 280ms ease",
            maxHeight: open ? "420px" : "0px",
          }}
        >
          <div className="px-4 py-3 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive(link.to) ? "text-amber-300" : "text-amber-400 hover:text-amber-300"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 px-3">
              <Link to="/contact" onClick={() => setOpen(false)}>
                <Button label="Book a Table" color="#facc15" onClick={() => {}} />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
