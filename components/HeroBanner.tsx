"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HERO_SLIDES } from "@/lib/data";

export default function HeroBanner() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () =>
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#f5f5f5]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured Heritage Foods banners"
    >
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div key={slide.id} className="w-full shrink-0">
            {slide.href ? (
              <Link href={slide.href} className="block w-full">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="w-full h-auto block object-cover"
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              </Link>
            ) : (
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-auto block object-cover"
                loading={idx === 0 ? "eager" : "lazy"}
              />
            )}
          </div>
        ))}
      </div>

      {/* Left / Right Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#259821] shadow-md items-center justify-center transition-all cursor-pointer"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#259821] shadow-md items-center justify-center transition-all cursor-pointer"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2.5 bg-white/75 backdrop-blur-xs px-3 py-1.5 rounded-full">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
              active === idx
                ? "bg-[#259821] scale-110"
                : "bg-[#9ca3af]/70 hover:bg-[#259821]/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
