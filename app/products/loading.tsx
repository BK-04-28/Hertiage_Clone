import { ProductGridSkeleton } from "@/components/SectionSkeletons";

export default function ProductsLoading() {
  return (
    <div className="bg-white min-h-screen" aria-busy="true" aria-label="Loading products">
      <section className="bg-gradient-to-r from-[#187115] via-[#259821] to-[#4aa147] text-white py-14 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col items-center gap-3">
          <div className="h-3.5 w-36 rounded-full shimmer-skeleton-dark" />
          <div className="h-12 w-64 rounded-xl shimmer-skeleton-dark" />
          <div className="h-4 w-96 max-w-full rounded-full shimmer-skeleton-dark" />
        </div>
      </section>
      <div className="max-w-[1200px] mx-auto px-4 py-12 space-y-8">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-9 w-24 rounded-full shimmer-skeleton" />
          ))}
        </div>
        <ProductGridSkeleton count={8} />
      </div>
    </div>
  );
}
