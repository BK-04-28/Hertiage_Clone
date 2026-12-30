"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HERO_SLIDES } from "@/lib/data";
import ShimmerImage from "./ShimmerImage";

export default function HeroBanner() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () =>
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#eef3ee] group"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured Heritage Foods banners"
    >
      <div className="relative w-full grid">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = active === idx;
          const inner = (
            <ShimmerImage
              src={slide.image}
              alt={slide.alt}
              priority={idx === 0}
              wrapperClassName="w-full"
              className={`w-full h-auto block object-cover transition-transform duration-[4500ms] ease-out ${
                isActive ? "scale-[1.02]" : "scale-100"
              }`}
            />
          );
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 w-full transition-opacity duration-700 ease-in-out ${
                isActive
                  ? "opacity-100 z-10 pointer-events-auto"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {slide.href ? (
                <Link href={slide.href} className="block w-full">
                  {inner}
                </Link>
              ) : (
                inner
              )}
            </div>
          );
        })}
      </div>

      {/* Left / Right Arrows (fade subtly on hover on desktop) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#259821] shadow-lg items-center justify-center transition-all duration-300 opacity-85 group-hover:opacity-100 hover:scale-110 cursor-pointer"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#259821] shadow-lg items-center justify-center transition-all duration-300 opacity-85 group-hover:opacity-100 hover:scale-110 cursor-pointer"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Expanding Pill Indicator Dots */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-sm">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              active === idx
                ? "w-8 bg-[#259821]"
                : "w-2.5 bg-[#9ca3af]/75 hover:bg-[#259821]/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
