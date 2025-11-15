// src/components/Card UI/Bestsellers.jsx
import React, { useRef, useEffect, useState } from "react";
import styled from "styled-components";
import Button from "../Button UI/GlowButton"; // adjust path if needed

/**
 * BestSellers
 * - Desktop: 3D rotating carousel (original effect)
 * - Mobile: horizontal snap scroller with left/right arrows and touch support
 * - Pauses rotation on hover/interaction
 */
const BestSellers = ({ cards = [] }) => {
  const scrollerRef = useRef(null);
  const innerRef = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);

  // Pause rotating animation class control (for desktop)
  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    if (isInteracting) {
      el.classList.add("paused");
    } else {
      el.classList.remove("paused");
    }
  }, [isInteracting]);

  // Scroll helpers for mobile arrows
  const scrollByAmount = (dir = 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.max(el.clientWidth * 0.7, 260);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  // Touch/drag detection to temporarily set interacting
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let startX = 0;
    let isDown = false;

    const onPointerDown = (e) => {
      isDown = true;
      startX = e.pageX ?? (e.touches && e.touches[0]?.pageX) ?? 0;
      setIsInteracting(true);
    };
    const onPointerMove = (e) => {
      if (!isDown) return;
      setIsInteracting(true);
    };
    const onPointerUp = () => {
      isDown = false;
      // delay clearing interacting to avoid flicker
      setTimeout(() => setIsInteracting(false), 250);
    };

    el.addEventListener("pointerdown", onPointerDown, { passive: true });
    el.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    // also support touch events (fallback)
    el.addEventListener("touchstart", onPointerDown, { passive: true });
    el.addEventListener("touchmove", onPointerMove, { passive: true });
    window.addEventListener("touchend", onPointerUp);

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("touchstart", onPointerDown);
      el.removeEventListener("touchmove", onPointerMove);
      window.removeEventListener("touchend", onPointerUp);
    };
  }, []);

  return (
    <StyledWrapper>
      <div className="wrapper" aria-hidden={cards.length === 0}>
        {/* Desktop rotating inner */}
        <div
          ref={innerRef}
          className="inner desktop-3d"
          style={{ "--quantity": cards.length }}
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
          aria-hidden="false"
        >
          {cards.map((card, index) => (
            <article
              key={card.id || index}
              className="card desktop-card"
              style={{
                "--index": index,
                "--color-card": card.color || "250,204,21",
              }}
            >
              <div className="img-wrap">
                <img src={card.img} alt={card.title || "Dish"} loading="lazy" />
              </div>

              <div className="overlay">
                <div className="info">
                  <h3 className="title">{card.title}</h3>
                  {card.price != null && <p className="price">₹{Number(card.price).toFixed(2)}</p>}
                </div>
                
              </div>
            </article>
          ))}
        </div>

        {/* Mobile scroller */}
        <div className="mobile-scroller-wrap">
          <button
            className="mobile-arrow left"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll bestsellers left"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path d="M15 18L9 12l6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div
            ref={scrollerRef}
            className="mobile-scroller"
            role="list"
            aria-label="Bestselling items"
            onMouseEnter={() => setIsInteracting(true)}
            onMouseLeave={() => setIsInteracting(false)}
          >
            {cards.map((card, index) => (
              <article
                key={card.id || index}
                role="listitem"
                className="card mobile-card"
                style={{ "--color-card": card.color || "250,204,21" }}
              >
                <div className="img-wrap">
                  <img src={card.img} alt={card.title || "Dish"} loading="lazy" />
                </div>
                <div className="overlay">
                  <div className="info">
                    <h3 className="title">{card.title}</h3>
                    {card.price != null && <p className="price">₹{Number(card.price).toFixed(2)}</p>}
                  </div>
                  <div className="tiny-btn">
                    <Button
                      label="Add"
                      color="#facc15"
                      onClick={() => card.onAdd && card.onAdd({ id: card.id, title: card.title, price: card.price })}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            className="mobile-arrow right"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll bestsellers right"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .wrapper {
    width: 100%;
    display: block;
    position: relative;
    overflow: visible;
  }

  /* ================= DESKTOP 3D rotating ================= */
  .inner.desktop-3d {
    --w: 110px;
    --h: 145px;
    --translateZ: calc((var(--w) + var(--h)) - 32px);
    --rotateX: -8deg;
    --perspective: 700px;
    position: relative;
    width: var(--w);
    height: var(--h);
    transform-style: preserve-3d;
    transform: perspective(var(--perspective));
    margin: 0 auto;
    animation: rotating 25s linear infinite;
  }

  @keyframes rotating {
    from {
      transform: perspective(var(--perspective)) rotateX(var(--rotateX)) rotateY(0);
    }
    to {
      transform: perspective(var(--perspective)) rotateX(var(--rotateX)) rotateY(1turn);
    }
  }

  .inner.desktop-3d.paused {
    animation-play-state: paused;
  }

  .desktop-card {
    position: absolute;
    inset: 0;
    width: var(--w);
    height: var(--h);
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.12);
    transform: rotateY(calc((360deg / var(--quantity)) * var(--index)))
      translateZ(var(--translateZ));
    background: #fff;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    transition: transform 0.35s ease;
  }

  .desktop-card .img-wrap {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .desktop-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  .desktop-card:hover img {
    transform: scale(1.06);
  }

  .desktop-card .overlay {
    position: absolute;
    bottom: 0;
    width: 100%;
    padding: 0.35rem 0.25rem;
    background: rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(2px);
    color: #fff;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  /* ================= MOBILE SCROLLER ================= */
  .mobile-scroller-wrap {
    display: none; /* hidden on desktop */
  }

  /* Common card styles reused for mobile */
  .card {
    border-radius: 10px;
    overflow: hidden;
    background: #fff;
    color: #111;
  }

  .img-wrap {
    width: 100%;
    height: 160px;
    overflow: hidden;
    background: #eee;
  }

  .img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .overlay {
    padding: 0.5rem;
    background: rgba(0,0,0,0.45);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .title {
    font-size: 0.92rem;
    font-weight: 700;
    margin: 0;
  }

  .price {
    font-size: 0.86rem;
    color: #facc15;
    margin: 0;
  }

  .tiny-btn button {
    font-size: 12px !important;
    padding: 6px 8px !important;
    height: 30px !important;
    min-width: 44px !important;
    border-radius: 8px !important;
  }

  /* Responsive rules */
  @media (max-width: 768px) {
    /* hide desktop 3d and show mobile scroller */
    .inner.desktop-3d { display: none; }

    .mobile-scroller-wrap {
      display: flex;
      align-items: center;
      position: relative;
      gap: 8px;
    }

    .mobile-arrow {
      background: rgba(0,0,0,0.6);
      color: #fff;
      border: none;
      padding: 8px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 10;
      min-width: 40px;
      min-height: 40px;
      box-shadow: 0 6px 18px rgba(0,0,0,0.3);
    }
    .mobile-arrow:focus { outline: none; box-shadow: 0 0 0 3px rgba(250,204,21,0.18); }

    .mobile-scroller {
      -webkit-overflow-scrolling: touch;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      display: flex;
      gap: 12px;
      padding: 12px 6px;
      scroll-behavior: smooth;
      width: 100%;
    }

    .mobile-card {
      scroll-snap-align: start;
      flex: 0 0 78%;
      max-width: 78%;
      border-radius: 12px;
      overflow: hidden;
      background: transparent;
      box-shadow: 0 6px 22px rgba(0,0,0,0.35);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-width: 220px;
    }

    .mobile-card .img-wrap { height: 170px; }
    .mobile-card .overlay {
      padding: 0.6rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    /* slightly larger text on mobile for readability */
    .title { font-size: 1rem; }
    .price { font-size: 0.95rem; }
    .tiny-btn button { font-size: 13px !important; padding: 7px 9px !important; height: 34px !important; min-width: 46px !important; }

    /* ensure wrapper height adjusts (no fixed height) */
    .wrapper { padding: 6px 0; }
  }

  /* small screens: ensure desktop fallback looks ok if CSS missing */
  @media (min-width: 769px) {
    .mobile-scroller-wrap { display: none; }
  }
`;

export default BestSellers;
