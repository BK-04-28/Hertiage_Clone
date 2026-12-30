import { GHEE_FEATURES } from "@/lib/data";
import HeritageButton from "./HeritageButton";
import RevealOnScroll from "./RevealOnScroll";
import ShimmerImage from "./ShimmerImage";

export default function GheeSection() {
  return (
    <section
      className="relative w-full py-14 md:py-16 min-h-[540px] flex items-center bg-cover bg-left bg-no-repeat overflow-hidden"
      style={{ backgroundImage: "url('/images/bg/gheebg.jpg')" }}
    >
      {/* Subtle dark overlay for crisp readability */}
      <div className="absolute inset-0 bg-black/25 lg:bg-black/10 pointer-events-none" />

      {/* Floating Ghee Jars Image on Right */}
      <div className="hidden lg:block absolute bottom-6 right-[4%] w-[36%] max-w-[500px] z-10 pointer-events-none">
        <RevealOnScroll variant="fade-left" delay={200} duration={850}>
          <div className="animate-float-slow">
            <ShimmerImage
              src="/images/ghee-imgs-n.webp"
              alt="Heritage Ghee Jars"
              dark
              wrapperClassName="w-full"
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </RevealOnScroll>
      </div>

      <div className="relative z-10 max-w-[1170px] w-full mx-auto px-4">
        <div className="max-w-[700px] mx-auto text-center text-white">
          <RevealOnScroll variant="fade-up" delay={50}>
            <h3 className="text-[20px] md:text-[22px] font-normal text-white mb-1 drop-shadow-xs">
              Give your family
            </h3>
          </RevealOnScroll>

          <RevealOnScroll variant="fade-up" delay={140}>
            <h2 className="font-boomerang text-[40px] sm:text-[48px] md:text-[54px] leading-[1.1] text-white mb-4 drop-shadow-sm">
              The Goodness of Ghee
            </h2>
          </RevealOnScroll>

          <RevealOnScroll variant="fade-up" delay={220}>
            <p className="text-[17px] md:text-[18px] font-light leading-[25px] text-white/95 mb-6 drop-shadow-xs">
              Make your cooking ultra-delicious
              <br />
              and provide a golden treat to your taste buds
            </p>
          </RevealOnScroll>

          <RevealOnScroll variant="zoom-in" delay={300}>
            <div className="mb-8">
              <HeritageButton
                href="/products?category=ghee"
                label="Explore More"
              />
            </div>
          </RevealOnScroll>

          {/* 2x2 Dark Translucent Feature Badges with staggered entrance */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[440px] mx-auto text-left">
            {GHEE_FEATURES.map((feat, idx) => (
              <RevealOnScroll
                key={feat.line2}
                variant="fade-up"
                delay={360 + idx * 90}
              >
                <div className="flex items-center gap-3 bg-black/50 hover:bg-black/65 backdrop-blur-[3px] min-h-[64px] px-4 py-2.5 rounded-[8px] border border-white/15 hover:border-white/35 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <img
                    src={feat.icon}
                    alt=""
                    loading="lazy"
                    className="w-8 h-8 object-contain brightness-0 invert shrink-0"
                  />
                  <p className="text-[14px] leading-[18px] text-white font-normal m-0">
                    {feat.line1}
                    <br />
                    {feat.line2}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Mobile Ghee Image */}
          <RevealOnScroll variant="zoom-in" delay={250}>
            <div className="lg:hidden mt-8 max-w-[340px] mx-auto animate-float-slow">
              <ShimmerImage
                src="/images/ghee-imgs-n.webp"
                alt="Heritage Ghee Jars"
                dark
                wrapperClassName="w-full"
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
