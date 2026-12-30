import HeritageButton from "./HeritageButton";
import RevealOnScroll from "./RevealOnScroll";
import ShimmerImage from "./ShimmerImage";

export default function AboutPreviewSection() {
  return (
    <section
      className="relative w-full pt-16 md:pt-20 pb-12 md:pb-24 bg-cover bg-no-repeat bg-right md:bg-center"
      style={{ backgroundImage: "url('/images/bg/testimonial-bg.jpg')" }}
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <RevealOnScroll variant="fade-up">
          <div className="max-w-[660px] text-center bg-white/75 md:bg-transparent backdrop-blur-xs md:backdrop-blur-none p-6 md:p-0 rounded-xl">
            <h2 className="text-[34px] sm:text-[42px] md:text-[48px] font-black text-[#278c4a] leading-[1.12] mb-5 capitalize">
              Heritage Foods limited
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[27px] text-[#636362] mb-7">
              Heritage Foods is one of India’s leading dairy companies, founded
              in 1992 with a vision to provide high-quality, nutritious milk and
              dairy products to families across the nation. Over the years,
              Heritage has grown into a trusted brand, known for its commitment
              to purity, freshness, and sustainability. With operations spanning
              16 states, Heritage Foods serves millions of consumers, offering a
              wide range of milk, curd, butter, paneer, and other value-added
              dairy products.
            </p>
            <HeritageButton href="/corporate/about_us" label="View More" />
          </div>
        </RevealOnScroll>

        {/* Mobile cow and calf illustration */}
        <RevealOnScroll variant="zoom-in" delay={180}>
          <div className="md:hidden mt-8 flex justify-center">
            <ShimmerImage
              src="/images/cowandcalf.png"
              alt="Heritage Cow and Calf"
              wrapperClassName="w-full max-w-[360px] rounded-xl"
              className="w-full h-auto object-contain"
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
