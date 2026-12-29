import { GHEE_FEATURES } from "@/lib/data";
import HeritageButton from "./HeritageButton";

export default function GheeSection() {
  return (
    <section
      className="relative w-full py-14 md:py-16 min-h-[540px] flex items-center bg-cover bg-left bg-no-repeat overflow-hidden"
      style={{ backgroundImage: "url('/images/bg/gheebg.jpg')" }}
    >
      {/* Subtle dark overlay for crisp readability on smaller screens */}
      <div className="absolute inset-0 bg-black/25 lg:bg-black/10 pointer-events-none" />

      {/* Floating Ghee Jars Image on Right (matching .gheeimgsec) */}
      <div className="hidden lg:block absolute bottom-6 right-[4%] w-[36%] max-w-[500px] z-10 pointer-events-none">
        <img
          src="/images/ghee-imgs-n.webp"
          alt="Heritage Ghee Jars"
          className="w-full h-auto object-contain drop-shadow-2xl"
        />
      </div>

      <div className="relative z-10 max-w-[1170px] w-full mx-auto px-4">
        <div className="max-w-[700px] mx-auto lg:mx-auto text-center text-white">
          <h3 className="text-[20px] md:text-[22px] font-normal text-white mb-1 drop-shadow-xs">
            Give your family
          </h3>
          <h2 className="font-boomerang text-[40px] sm:text-[48px] md:text-[54px] leading-[1.1] text-white mb-4 drop-shadow-sm">
            The Goodness of Ghee
          </h2>
          <p className="text-[17px] md:text-[18px] font-light leading-[25px] text-white/95 mb-6 drop-shadow-xs">
            Make your cooking ultra-delicious
            <br />
            and provide a golden treat to your taste buds
          </p>

          <div className="mb-8">
            <HeritageButton href="/products?category=ghee" label="Explore More" />
          </div>

          {/* 2x2 Dark Translucent Feature Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[440px] mx-auto text-left">
            {GHEE_FEATURES.map((feat) => (
              <div
                key={feat.line2}
                className="flex items-center gap-3 bg-black/50 backdrop-blur-[2px] min-h-[64px] px-4 py-2.5 rounded-[8px] border border-white/10 transition-transform hover:-translate-y-0.5"
              >
                <img
                  src={feat.icon}
                  alt=""
                  className="w-8 h-8 object-contain brightness-0 invert shrink-0"
                />
                <p className="text-[14px] leading-[18px] text-white font-normal m-0">
                  {feat.line1}
                  <br />
                  {feat.line2}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile Ghee Image */}
          <div className="lg:hidden mt-8 max-w-[340px] mx-auto">
            <img
              src="/images/ghee-imgs-n.webp"
              alt="Heritage Ghee Jars"
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
