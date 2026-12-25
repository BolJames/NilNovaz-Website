import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Carousel({ items, renderItem, label, autoRotate = true }) {
  const trackRef = useRef(null);
  const frameRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const goTo = useCallback((index) => {
    const track = trackRef.current;
    const slide = track?.children[index];
    if (!track || !slide) return;

    track.scrollTo({
      left: slide.offsetLeft,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    setActiveIndex(index);
  }, [prefersReducedMotion]);

  const move = useCallback((direction) => {
    const nextIndex = (activeIndex + direction + items.length) % items.length;
    goTo(nextIndex);
  }, [activeIndex, goTo, items.length]);

  useEffect(() => {
    if (!autoRotate || prefersReducedMotion || isPaused || items.length < 2) return undefined;
    const timer = window.setInterval(() => {
      move(1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [activeIndex, autoRotate, isPaused, items.length, move, prefersReducedMotion]);

  useEffect(() => () => {
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
  }, []);

  const updateActiveIndex = () => {
    const track = trackRef.current;
    const firstSlide = track?.children[0];
    if (!track || !firstSlide) return;

    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const step = firstSlide.getBoundingClientRect().width + gap;
      if (step > 0) setActiveIndex(Math.min(items.length - 1, Math.round(track.scrollLeft / step)));
    });
  };

  if (!items.length) return null;

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
      }}
    >
      <div
        ref={trackRef}
        className="carousel__track"
        tabIndex={0}
        aria-label={`${label} slides`}
        aria-live="off"
        onScroll={updateActiveIndex}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
        }}
      >
        {items.map((item, index) => (
          <div className="carousel__slide" key={item.id ?? index}>
            {renderItem(item, index)}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="carousel__controls">
          <button type="button" className="carousel__arrow" onClick={() => move(-1)} aria-label="Previous slide">
            <FaChevronLeft aria-hidden="true" />
          </button>
          <div className="carousel__pagination" aria-label="Choose a slide">
            {items.map((item, index) => (
              <button
                type="button"
                key={item.id ?? index}
                className={`carousel__dot${index === activeIndex ? " is-active" : ""}`}
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>
          <button type="button" className="carousel__arrow" onClick={() => move(1)} aria-label="Next slide">
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
