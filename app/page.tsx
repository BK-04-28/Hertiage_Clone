import HeroBanner from "@/components/HeroBanner";
import CautionTicker from "@/components/CautionTicker";
import GheeSection from "@/components/GheeSection";
import MilkCarousel from "@/components/MilkCarousel";
import OurGoodnessSection from "@/components/OurGoodnessSection";
import HappinessSection from "@/components/HappinessSection";
import AboutPreviewSection from "@/components/AboutPreviewSection";
import LazySection from "@/components/LazySection";
import {
  GoodnessSectionSkeleton,
  HappinessSectionSkeleton,
  MilkSectionSkeleton,
  SectionHeaderSkeleton,
} from "@/components/SectionSkeletons";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CautionTicker />
      <GheeSection />

      <LazySection fallback={<MilkSectionSkeleton />}>
        <MilkCarousel />
      </LazySection>

      <LazySection fallback={<GoodnessSectionSkeleton />}>
        <OurGoodnessSection />
      </LazySection>

      <LazySection fallback={<HappinessSectionSkeleton />}>
        <HappinessSection />
      </LazySection>

      <LazySection
        fallback={
          <section className="py-20 max-w-[1170px] mx-auto px-4">
            <div className="max-w-[660px]">
              <SectionHeaderSkeleton center={false} />
            </div>
          </section>
        }
      >
        <AboutPreviewSection />
      </LazySection>
    </>
  );
}
