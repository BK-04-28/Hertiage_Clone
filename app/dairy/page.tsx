import type { Metadata } from "next";
import HeritageButton from "@/components/HeritageButton";

export const metadata: Metadata = {
  title: "Dairy & Business Verticals | Heritage Foods Limited",
  description:
    "Explore Heritage Foods Dairy vertical, Parlours, Distribution Centres, Quality Excellence, Renewable Energy, and Exports.",
};

const HIGHLIGHTS = [
  {
    id: "parlours",
    title: "Heritage Parlours",
    metric: "850+",
    desc: "Exclusive franchisee-operated outlets offering the entire range of fresh milk, curd, ghee, paneer, beverages, and sweets directly to neighborhoods.",
  },
  {
    id: "distribution",
    title: "Distribution Centres",
    metric: "1,80,000",
    desc: "Retail touchpoints powered by Heritage Distribution Centres and an uninterrupted cold-chain logistics network across 16 Indian states.",
  },
  {
    id: "manufacturing",
    title: "Chilling & Processing Network",
    metric: "190",
    desc: "Bulk milk coolers, mini chilling units, and modern automated processing plants safeguarding freshness from farm to doorstep.",
  },
];

export default function DairyPage() {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-r from-[#20aab4] via-[#259821] to-[#187115] text-white py-16 md:py-20">
        <div className="max-w-[1170px] mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-widest text-white/85 mb-2">
            Business Verticals
          </p>
          <h1 className="font-boomerang text-[42px] md:text-[58px] leading-tight mb-3">
            Dairy &amp; Clean Energy
          </h1>
          <p className="max-w-2xl mx-auto text-[16.5px] text-white/95 font-light">
            From farm-level Relationship Farming to automated pasteurization and
            solar-powered plants, every step puts purity and sustainability first.
          </p>
        </div>
      </section>

      <section id="network" className="max-w-[1170px] mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.id}
              id={h.id}
              className="rounded-xl p-7 bg-[#f8faf8] border border-[#dcecd9] hover:shadow-md transition-shadow"
            >
              <div className="font-roboto font-black text-[38px] text-[#259821] mb-2">
                {h.metric}
              </div>
              <h2 className="text-xl font-bold text-[#343434] mb-3">
                {h.title}
              </h2>
              <p className="text-[14.5px] text-[#636362] leading-relaxed">
                {h.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="quality" className="bg-[#eef8ee] py-14">
        <div className="max-w-[1170px] mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#259821]">
              #PureDoodhKiShakti
            </span>
            <h2 className="text-[32px] font-black text-[#278c4a] mt-1 mb-4">
              Excellence in Quality
            </h2>
            <p className="text-[15.5px] text-[#4e4f50] leading-relaxed mb-4">
              Every batch of Heritage milk undergoes rigorous multi-stage
              adulteration, fat, SNF, and microbiological testing at procurement
              centres and processing plants to guarantee safe, unadulterated
              nutrition for your family.
            </p>
            <HeritageButton href="/products" label="Browse Dairy Range" />
          </div>
          <div className="flex justify-center">
            <img
              src="/images/milk-1.png"
              alt="Heritage Fresh Milk"
              className="max-h-[300px] object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </section>

      <section id="renewable" className="max-w-[1170px] mx-auto px-4 py-16 grid md:grid-cols-2 gap-8">
        <div className="border border-[#dcecd9] rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#278c4a] mb-3">
            Renewable Energy
          </h3>
          <p className="text-[15px] text-[#636362] leading-relaxed">
            Heritage Foods operates captive solar and wind power plants that
            significantly offset operational carbon emissions, reinforcing our
            commitment to environmentally responsible dairy processing and
            Extended Producer Responsibility (EPR) packaging initiatives.
          </p>
        </div>
        <div id="exports" className="border border-[#cce9ec] rounded-xl p-8 bg-[#f3fbfc]">
          <h3 className="text-2xl font-bold text-[#20aab4] mb-3">
            Exports
          </h3>
          <p className="text-[15px] text-[#636362] leading-relaxed">
            Delivering Indian dairy heritage globally with export-grade UHT
            milk, pure ghee, skimmed milk powder, and traditional sweets meeting
            strict international food safety standards.
          </p>
        </div>
      </section>
    </div>
  );
}
