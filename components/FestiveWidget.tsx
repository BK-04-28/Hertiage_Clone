"use client";

import { useState } from "react";

export default function FestiveWidget() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed right-0 bottom-0 z-40 w-[320px] sm:w-[360px] pointer-events-none">
      <div className="pointer-events-auto">
        {/* Expanding message card */}
        <div
          className={`bg-white shadow-[0_0_35px_rgba(0,0,0,0.14)] overflow-hidden transition-all duration-500 ease-in-out ${
            expanded ? "max-h-[290px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="p-5 pl-10 text-[14px] leading-relaxed text-[#343434] overflow-y-auto max-h-[280px]">
            <p className="font-bold text-[#259821] mb-3">Happy Christmas</p>
            <p className="mb-3">
              Season&apos;s Greetings and best wishes for a wonderful Merry
              Christmas 2026.
            </p>
            <p className="mb-3">
              May this festive season fill your heart with warmth and your year
              ahead with countless blessings.
            </p>
            <p className="font-bold text-[#343434]">Smt. Bhuvaneswari Nara</p>
            <p className="text-xs text-[#636362]">
              Vice Chairperson &amp; Managing Director
            </p>
          </div>
        </div>

        {/* Green trigger bar matching .womensdayawrapsec */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="relative w-full bg-[#4aa147] hover:bg-[#3f913d] transition-colors text-white px-4 py-2.5 flex items-center shadow-[0_0_30px_rgba(0,0,0,0.15)] cursor-pointer text-left"
          aria-expanded={expanded}
          aria-label="Toggle festive greeting message"
        >
          <span className="hidden sm:block absolute bottom-0 -left-14 w-[108px] pointer-events-none select-none">
            <img
              src="/images/bhuvaneshawari.png"
              alt="Smt. Bhuvaneswari Nara"
              className="w-full h-auto object-contain drop-shadow-md"
            />
          </span>
          <span className="sm:ml-14 flex-1 pr-8">
            <span className="block text-[18px] font-bold leading-tight">
              Happy Christmas
            </span>
            <span className="block text-[12.5px] opacity-95">
              Smt. Bhuvaneswari Nara
            </span>
          </span>
          <span
            className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center shrink-0 transition-transform ${
              expanded ? "rotate-180" : "heritage-pulse-icon"
            }`}
            aria-hidden="true"
          >
            {expanded ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 12h14" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M12 5v14M5 12h14" />
              </svg>
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
