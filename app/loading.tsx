import {
  GheeSectionSkeleton,
  GoodnessSectionSkeleton,
  HeroSkeleton,
} from "@/components/SectionSkeletons";

export default function Loading() {
  return (
    <div className="w-full" aria-busy="true" aria-label="Loading page">
      <HeroSkeleton />
      <div className="h-10 w-full shimmer-skeleton" />
      <GheeSectionSkeleton />
      <GoodnessSectionSkeleton />
    </div>
  );
}
