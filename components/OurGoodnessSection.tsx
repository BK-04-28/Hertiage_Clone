import Link from "next/link";
import { GOODNESS_CARDS } from "@/lib/data";
import HeritageButton from "./HeritageButton";
import RevealOnScroll from "./RevealOnScroll";
import ShimmerImage from "./ShimmerImage";

const VARIANT_CLASS = {
  purple: "goodness-card-purple",
  cream: "goodness-card-cream",
  blue: "goodness-card-blue",
  green: "goodness-card-green",
  pink: "goodness-card-pink",
  yellow: "goodness-card-yellow",
};

export default function OurGoodnessSection() {
  return (
    <section className="w-full py-16 md:py-20 bg-white">
      <div className="max-w-[1170px] mx-auto px-4">
        {/* Heading */}
        <RevealOnScroll variant="fade-up">
          <div className="text-center mb-12 md:mb-14">
            <h2 className="text-[38px] md:text-[46px] font-black text-[#278c4a] leading-tight mb-2">
              Our goodness
            </h2>
            <p className="text-[20px] md:text-[24px] text-[#6d6e71] font-normal">
              Comes in many types!
            </p>
          </div>
        </RevealOnScroll>

        {/* 2-Column Pastel Card Grid with Shine Sweep & Shimmer Lazy Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {GOODNESS_CARDS.map((card, idx) => (
            <RevealOnScroll
              key={card.id}
              variant="fade-up"
              delay={(idx % 2) * 120}
              duration={700}
            >
              <div className="group flex flex-col items-center">
                <Link
                  href={card.href}
                  className={`card-shine w-full min-h-[340px] sm:min-h-[380px] rounded-sm px-6 sm:px-10 pt-10 pb-14 flex flex-col items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(37,152,33,0.1)] ${VARIANT_CLASS[card.variant]}`}
                >
                  <div className="w-full flex-1 flex items-center justify-center overflow-hidden">
                    <ShimmerImage
                      src={card.image}
                      alt={card.title}
                      wrapperClassName="w-full flex items-center justify-center min-h-[220px] sm:min-h-[250px] rounded-lg"
                      className="max-h-[250px] sm:max-h-[275px] w-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                  </div>
                  <p className="text-[21px] md:text-[22px] text-[#636362] group-hover:text-[#278c4a] transition-colors duration-300 font-normal mt-4 text-center">
                    {card.title}
                    {card.hasSup && <sup className="text-[14px] ml-0.5">+</sup>}
                  </p>
                </Link>

                {/* Overlapping centered green CTA pill */}
                <div className="-mt-[20px] relative z-10 bg-white px-2 rounded-full transition-transform duration-300 group-hover:scale-105">
                  <HeritageButton href={card.href} label="View All" />
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
