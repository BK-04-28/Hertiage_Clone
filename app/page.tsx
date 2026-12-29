import HeroBanner from "@/components/HeroBanner";
import CautionTicker from "@/components/CautionTicker";
import GheeSection from "@/components/GheeSection";
import MilkCarousel from "@/components/MilkCarousel";
import OurGoodnessSection from "@/components/OurGoodnessSection";
import HappinessSection from "@/components/HappinessSection";
import AboutPreviewSection from "@/components/AboutPreviewSection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CautionTicker />
      <GheeSection />
      <MilkCarousel />
      <OurGoodnessSection />
      <HappinessSection />
      <AboutPreviewSection />
    </>
  );
}
