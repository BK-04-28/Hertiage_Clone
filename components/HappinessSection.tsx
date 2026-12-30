"use client";

import { useEffect, useRef, useState } from "react";
import { HAPPINESS_STATS, type HappinessStat } from "@/lib/data";
import RevealOnScroll from "./RevealOnScroll";

function formatNumber(n: number, formatIndian?: boolean) {
  if (formatIndian) {
    return n.toLocaleString("en-IN");
  }
  return n.toString();
}

function CountUpStat({
  stat,
  started,
  large = false,
}: {
  stat: HappinessStat;
  started: boolean;
  large?: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    const duration = 1600;
    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(stat.target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, stat.target]);

  return (
    <div className="group text-center text-white flex flex-col items-center transition-transform duration-300 hover:-translate-y-1">
      <div className="mb-3 transition-transform duration-300 group-hover:scale-110">
        <img
          src={stat.icon}
          alt=""
          loading="lazy"
          className={`${
            large ? "w-16 h-16 md:w-20 md:h-20" : "w-12 h-12 md:w-14 md:h-14"
          } object-contain drop-shadow-sm`}
        />
      </div>
      <h4
        className={`font-roboto font-black tracking-tight leading-none mb-2 tabular-nums ${
          large ? "text-[40px] md:text-[48px]" : "text-[28px] md:text-[32px]"
        }`}
      >
        {formatNumber(started ? count : stat.target, stat.formatIndian)}
        {stat.suffix}
      </h4>
      <p
        className={`text-white/95 font-normal ${
          large
            ? "text-[17px] md:text-[19px] leading-[24px]"
            : "text-[14.5px] md:text-[15.5px] leading-[21px]"
        }`}
      >
        {stat.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}

export default function HappinessSection() {
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full py-16 md:py-20 bg-[#20aab4] bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: "url('/images/bg/happyness-bg.jpg')" }}
    >
      <div className="max-w-[1170px] mx-auto px-4 relative z-10">
        {/* Heading */}
        <RevealOnScroll variant="fade-up">
          <div className="text-center text-white mb-12 md:mb-14">
            <h3 className="text-[22px] md:text-[24px] font-normal text-white mb-1">
              A Heritage of
            </h3>
            <div className="happiness-title-wrap my-1">
              <h2 className="font-boomerang text-[48px] sm:text-[62px] md:text-[72px] leading-none text-white">
                Happiness
              </h2>
            </div>
            <p className="text-[19px] md:text-[21px] text-white/95 font-light mt-2">
              many milky ways.
            </p>
          </div>
        </RevealOnScroll>

        {/* 3-Column Metrics Grid with #4dbbc3 dividers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 items-center">
          {/* Left Column */}
          <RevealOnScroll variant="fade-right" delay={120}>
            <div className="flex flex-col gap-10 md:pr-8 md:border-r md:border-[#4dbbc3]">
              {HAPPINESS_STATS.left.map((stat) => (
                <CountUpStat key={stat.id} stat={stat} started={started} />
              ))}
            </div>
          </RevealOnScroll>

          {/* Center Hero Metric */}
          <RevealOnScroll variant="zoom-in" delay={240}>
            <div className="py-6 md:py-10 md:px-8 flex items-center justify-center">
              <CountUpStat
                stat={HAPPINESS_STATS.center}
                started={started}
                large
              />
            </div>
          </RevealOnScroll>

          {/* Right Column */}
          <RevealOnScroll variant="fade-left" delay={120}>
            <div className="flex flex-col gap-10 md:pl-8 md:border-l md:border-[#4dbbc3]">
              {HAPPINESS_STATS.right.map((stat) => (
                <CountUpStat key={stat.id} stat={stat} started={started} />
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
