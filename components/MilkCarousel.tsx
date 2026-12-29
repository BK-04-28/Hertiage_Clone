"use client";

import { useEffect, useState } from "react";
import { MILK_SLIDES } from "@/lib/data";
import HeritageButton from "./HeritageButton";

export default function MilkCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % MILK_SLIDES.length);
    }, 5200);
    return () => clearInterval(id);
  }, [paused]);

  const slide = MILK_SLIDES[active];
  const goPrev = () =>
    setActive((prev) => (prev - 1 + MILK_SLIDES.length) % MILK_SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % MILK_SLIDES.length);

  return (
    <section
      className="relative w-full overflow-hidden transition-all duration-500"
      style={{
        backgroundImage: `url('${slide.bgImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Heritage Milk Varieties"
    >
      <div className="max-w-[1200px] mx-auto px-4 py-14 md:py-16 relative">
        {/* Heading + Copy */}
        <div
          key={slide.id}
          className="text-center max-w-[780px] mx-auto animate-fade-up"
        >
          <h3 className="text-[22px] md:text-[24px] text-[#4e9f45] font-normal mb-1">
            Milk
          </h3>
          <h2
            className={`text-[36px] sm:text-[42px] md:text-[48px] font-black leading-[1.1] mb-3 ${
              slide.uppercase ? "uppercase" : ""
            }`}
            style={{ color: slide.titleColor }}
          >
            {slide.name}
          </h2>
          <p className="text-[16px] md:text-[18px] text-[#636362] leading-[26px] mb-6 max-w-[660px] mx-auto">
            {slide.description}
          </p>
          <div className="mb-10">
            <HeritageButton href={slide.href} label="Explore More" />
          </div>
        </div>

        {/* 3-Column Specs + Center Milk Pack */}
        <div
          key={`${slide.id}-grid`}
          className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-4 max-w-[960px] mx-auto animate-fade-up"
        >
          {/* Left Specs */}
          <div className="md:col-span-3 flex md:flex-col items-center justify-center md:items-end gap-6 order-2 md:order-1">
            {slide.leftSpecs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center gap-3 md:flex-row-reverse md:text-right"
              >
                <img
                  src={spec.icon}
                  alt=""
                  className="w-11 h-11 object-contain shrink-0"
                />
                <h5 className="text-[17px] md:text-[18px] font-semibold text-[#636362] m-0">
                  {spec.label}
                </h5>
              </div>
            ))}
          </div>

          {/* Center Product Image */}
          <div className="md:col-span-6 flex items-center justify-center order-1 md:order-2">
            <img
              src={slide.productImage}
              alt={slide.name}
              className="max-h-[300px] sm:max-h-[340px] w-auto object-contain drop-shadow-xl transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          {/* Right Specs */}
          <div className="md:col-span-3 flex md:flex-col items-center justify-center md:items-start gap-6 order-3">
            {slide.rightSpecs.map((spec) => (
              <div key={spec.label} className="flex items-center gap-3 text-left">
                <img
                  src={spec.icon}
                  alt=""
                  className="w-11 h-11 object-contain shrink-0"
                />
                <h5 className="text-[17px] md:text-[18px] font-semibold text-[#636362] m-0">
                  {spec.label}
                </h5>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Milk Left/Right Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous milk variety"
          className="absolute left-2 md:left-6 top-[56%] -translate-y-1/2 p-2 rounded-full hover:bg-white/60 transition-colors cursor-pointer"
        >
          <img
            src="/images/mlkleft.png"
            alt="Previous"
            className="w-8 h-8 md:w-10 md:h-10 object-contain"
          />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next milk variety"
          className="absolute right-2 md:right-6 top-[56%] -translate-y-1/2 p-2 rounded-full hover:bg-white/60 transition-colors cursor-pointer"
        >
          <img
            src="/images/mlkright.png"
            alt="Next"
            className="w-8 h-8 md:w-10 md:h-10 object-contain"
          />
        </button>

        {/* Indicator Dots */}
        <div className="flex items-center justify-center gap-2.5 mt-8">
          {MILK_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`View ${s.name}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                active === idx
                  ? "w-7 bg-[#259821]"
                  : "w-2.5 bg-gray-400/60 hover:bg-[#259821]/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
