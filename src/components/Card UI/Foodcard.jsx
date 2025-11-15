// src/components/Card UI/Foodcard.jsx
import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

/**
 * FoodCard
 * Props:
 *  - images: string[] (optional) — show rotating thumbnails if provided
 *  - image: string (fallback single image)
 *  - name, price, tag
 *  - onAdd: function (optional) -> will render a small Add button on the card
 */

const FoodCardInner = ({ images = [], image, name, price, tag, onAdd }) => {
  const imgs = images && images.length ? images : image ? [image] : [];
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const rafRef = useRef(null);
  const intervalRef = useRef(null);

  // auto-advance every 3s when not paused & when multiple images exist
  useEffect(() => {
    if (imgs.length <= 1) return undefined;
    function tick() {
      setIdx((i) => (i + 1) % imgs.length);
    }
    if (!paused) {
      intervalRef.current = setInterval(tick, 3000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [imgs.length, paused]);

  // pause on hover/focus
  const handleMouseEnter = () => setPaused(true);
  const handleMouseLeave = () => setPaused(false);

  return (
    <StyledWrapper
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      tabIndex={0}
      role="group"
      aria-label={`${name} card`}
    >
      <div className="card_box">
        {tag && <span data-text={tag}>{tag}</span>}

        <div className="image_area" aria-hidden={false}>
          {imgs.length ? (
            imgs.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${name} ${i + 1}`}
                className={`food_img ${i === idx ? "active" : ""}`}
                loading="lazy"
                decoding="async"
              />
            ))
          ) : (
            <div className="no_img" />
          )}
        </div>

        <div className="details">
          <h3>{name}</h3>
          <p>{price}</p>
        </div>

        {/* optional subtle add button inside card */}
        {onAdd && (
          <button
            className="card-add-btn"
            onClick={(e) => {
              e.stopPropagation();
              onAdd({ id: name, title: name, price });
            }}
            aria-label={`Add ${name} to cart`}
            type="button"
          >
            +
          </button>
        )}
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .card_box {
    width: 220px;
    height: 280px;
    border-radius: 18px;
    background: linear-gradient(170deg, rgba(58, 56, 56, 0.62) 0%, rgb(31, 31, 31) 100%);
    position: relative;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
    cursor: pointer;
    transition: transform 220ms ease, box-shadow 220ms ease;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .card_box:hover {
    transform: translateY(-6px);
    box-shadow: 0 28px 60px rgba(0, 0, 0, 0.55);
  }

  .image_area {
    width: 100%;
    height: 65%;
    position: relative;
    overflow: hidden;
    background: #111;
  }

  .food_img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transform: scale(1.02);
    transition: opacity 420ms ease, transform 700ms ease;
  }

  .food_img.active {
    opacity: 1;
    transform: scale(1);
  }

  .no_img {
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, #2a2a2a, #111);
  }

  .details {
    text-align: center;
    padding: 10px;
    margin-top: auto;
  }

  .details h3 {
    color: #fff;
    font-size: 1.05rem;
    margin-bottom: 6px;
    line-height: 1.1;
  }

  .details p {
    color: #ffb144;
    font-weight: 700;
    font-size: 0.98rem;
    margin: 0;
  }

  .card_box span {
    position: absolute;
    width: 140px;
    height: 140px;
    top: -10px;
    left: -10px;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }

  .card_box span::before {
    content: attr(data-text);
    position: absolute;
    width: 150%;
    height: 36px;
    background-image: linear-gradient(45deg, #ff6547 0%, #ffb144 51%, #ff7053 100%);
    transform: rotate(-45deg) translateY(-20px);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.2);
  }

  .card-add-btn {
    position: absolute;
    right: 10px;
    bottom: 10px;
    background: rgba(250, 200, 21, 0.95);
    border: none;
    color: #111;
    width: 36px;
    height: 36px;
    border-radius: 999px;
    font-weight: 800;
    font-size: 1.05rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 6px 18px rgba(0,0,0,0.18);
    transition: transform 160ms ease, box-shadow 160ms ease;
  }

  .card-add-btn:active { transform: scale(0.96); }

  /* smaller variant on narrow screens */
  @media (max-width: 640px) {
    .card_box { width: 170px; height: 230px; border-radius: 14px; }
    .card-add-btn { width: 30px; height: 30px; font-size: 0.95rem; right: 8px; bottom: 8px; }
  }
`;

// memoize: shallow compare image/name/price/tag length
function areEqual(prev, next) {
  return (
    prev.name === next.name &&
    prev.price === next.price &&
    prev.tag === next.tag &&
    ((prev.images && next.images && prev.images.length === next.images.length) ||
      (!prev.images && !next.images)) &&
    (prev.image === next.image)
  );
}

export default React.memo(FoodCardInner, areEqual);
