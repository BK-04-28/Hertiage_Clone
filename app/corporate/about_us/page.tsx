import type { Metadata } from "next";
import HeritageButton from "@/components/HeritageButton";

export const metadata: Metadata = {
  title: "About Us | Heritage Foods Limited",
  description:
    "Learn about Heritage Foods Limited — Vision 2030, Mission, Relationship Farming Model, and corporate journey since 1992.",
};

const MISSION_POINTS = [
  "To be a nationally recognized brand for fresh and healthy products.",
  "To anticipate, understand and respond to our customers’ needs by creating high-quality products through innovative and convenient channels.",
  "To embrace the right technology to delight our customers.",
  "Advocating the balancing of economic, social and environmental aspects to create a better tomorrow.",
  "Empowering the farmer community through our unique ‘Relationship Farming Model’.",
  "Be the employer of choice by nurturing entrepreneurship, empowerment, and transparency.",
];

const MILESTONES = [
  { year: "1992", event: "Founded in Hyderabad with a mission to empower dairy farmers and deliver fresh milk." },
  { year: "1994", event: "Publicly listed on BSE & NSE, achieving overwhelming investor trust." },
  { year: "2008", event: "Expanded into Renewable Energy with solar and wind power initiatives." },
  { year: "2017", event: "Acquired Reliance Retail’s dairy business, strengthening pan-India presence." },
  { year: "2020+", event: "Launched high-protein Greek Yogurt, LIVO Flavoured Milk, and Truly Good range." },
  { year: "2026", event: "Serving 10 million consumers daily across 16 states with 3,00,000+ farmer partners." },
];

export default function AboutUsPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-[#187115] via-[#259821] to-[#20aab4] text-white py-16 md:py-20">
        <div className="max-w-[1170px] mx-auto px-4 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8">
            <p className="text-sm uppercase tracking-widest text-white/85 mb-2">
              Heritage at a Glance
            </p>
            <h1 className="font-boomerang text-[42px] md:text-[58px] leading-tight mb-4">
              Nourishing Millions Since 1992
            </h1>
            <p className="text-[16.5px] leading-relaxed text-white/95 max-w-2xl">
              Founded in 1992 and headquartered in Hyderabad, Heritage Foods
              Limited is one of India’s leading private dairy and renewable
              energy enterprises, connecting 3,00,000+ farming families directly
              with 10 million daily consumers across 16 states.
            </p>
          </div>
          <div className="md:col-span-4 flex justify-center">
            <img
              src="/images/cowandcalf.png"
              alt="Heritage Cow and Calf"
              className="max-w-[280px] w-full h-auto drop-shadow-xl bg-white/90 rounded-2xl p-4"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="py-16 max-w-[1170px] mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-xl p-8 bg-gradient-to-br from-[#eef8ee] to-white border border-[#d7ecd6]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#259821]">
              Vision 2030
            </span>
            <h2 className="text-[30px] font-black text-[#278c4a] mt-1 mb-4">
              Our Vision
            </h2>
            <p className="text-[18px] leading-relaxed text-[#343434] font-medium">
              &ldquo;To be the most admired Dairy Nutrition company in India.&rdquo;
            </p>
            <p className="text-[15px] text-[#636362] mt-4 leading-relaxed">
              We continue to deepen our farm-to-home cold chain, expand
              value-added dairy nutrition, and uphold uncompromising quality and
              ethical governance.
            </p>
          </div>

          <div className="rounded-xl p-8 bg-gradient-to-br from-[#e8f6f7] to-white border border-[#cce9ec]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#20aab4]">
              Purpose that Leads Us Forward
            </span>
            <h2 className="text-[30px] font-black text-[#20aab4] mt-1 mb-4">
              Our Mission
            </h2>
            <p className="text-[16.5px] font-semibold text-[#343434] mb-4">
              ‘Delighting every home with Fresh &amp; Healthy products and
              Empowering the Farmer’
            </p>
            <ul className="space-y-2.5 text-[14.5px] text-[#636362]">
              {MISSION_POINTS.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#259821] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-14 bg-[#f8f8f8]">
        <div className="max-w-[1170px] mx-auto px-4">
          <h2 className="text-[34px] font-black text-[#278c4a] text-center mb-10">
            Corporate Management
          </h2>
          <div className="max-w-3xl mx-auto bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6">
            <img
              src="/images/bhuvaneshawari.png"
              alt="Smt. Bhuvaneswari Nara"
              className="w-36 h-36 object-contain rounded-full bg-[#eef7ee] p-2 shrink-0"
            />
            <div>
              <h3 className="text-xl font-bold text-[#343434]">
                Smt. Bhuvaneswari Nara
              </h3>
              <p className="text-sm font-semibold text-[#259821] mb-3">
                Vice Chairperson &amp; Managing Director
              </p>
              <p className="text-[14.5px] text-[#636362] leading-relaxed">
                Guiding Heritage Foods’ strategic vision, farmer welfare
                programs, quality excellence, and nationwide dairy growth with
                an unwavering focus on transparency and community prosperity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones & CSR */}
      <section id="milestones" className="py-16 max-w-[1170px] mx-auto px-4">
        <h2 className="text-[34px] font-black text-[#278c4a] text-center mb-12">
          Journey &amp; Milestones
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MILESTONES.map((m) => (
            <div
              key={m.year}
              className="border border-gray-100 rounded-xl p-6 shadow-xs hover:shadow-md transition-shadow bg-white"
            >
              <div className="font-boomerang text-[34px] text-[#259821] leading-none mb-2">
                {m.year}
              </div>
              <p className="text-[14.5px] text-[#636362] leading-relaxed">
                {m.event}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Commitments, CSR & Subsidiaries */}
      <section id="commitments" className="py-14 bg-[#f2f9f2]">
        <div className="max-w-[1170px] mx-auto px-4 grid md:grid-cols-2 gap-8 items-start">
          <div id="csr" className="bg-white rounded-xl p-8 border border-[#dcecd9]">
            <h3 className="text-2xl font-bold text-[#278c4a] mb-3">
              CSR &amp; Farmer Welfare
            </h3>
            <p className="text-[15px] text-[#636362] leading-relaxed mb-4">
              Through the Heritage Farmers Welfare Trust, we facilitate cattle
              health camps, veterinary care, clean drinking water, rural
              education, and sustainable animal nutrition programs across our
              milk procurement regions.
            </p>
          </div>
          <div id="subsidiaries" className="bg-white rounded-xl p-8 border border-[#dcecd9]">
            <h3 className="text-2xl font-bold text-[#278c4a] mb-3">
              Group Subsidiaries
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#4e4f50]">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#259821]" />
                Heritage Nutrivet Limited
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#259821]" />
                Heritage Novandie Foods Limited
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#259821]" />
                Peanutbutter and Jelly Limited
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-10">
          <HeritageButton href="/products" label="Explore Our Products" />
        </div>
      </section>
    </div>
  );
}
