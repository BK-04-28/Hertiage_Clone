export function SectionHeaderSkeleton({ center = true }: { center?: boolean }) {
  return (
    <div className={`space-y-3 ${center ? "flex flex-col items-center" : ""}`}>
      <div className="h-4 w-32 rounded-full shimmer-skeleton" />
      <div className="h-10 w-72 max-w-[85%] rounded-lg shimmer-skeleton" />
      <div className="h-4 w-96 max-w-[92%] rounded-full shimmer-skeleton" />
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="w-full aspect-[16/6] min-h-[240px] max-h-[540px] shimmer-skeleton relative">
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-white/70 px-3 py-1.5 rounded-full">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="w-3 h-3 rounded-full bg-gray-300/80" />
        ))}
      </div>
    </div>
  );
}

export function GheeSectionSkeleton() {
  return (
    <section className="w-full py-16 min-h-[520px] bg-[#2f452e]/10 flex items-center">
      <div className="max-w-[1170px] w-full mx-auto px-4">
        <div className="max-w-[660px] mx-auto flex flex-col items-center gap-4">
          <div className="h-5 w-36 rounded-full shimmer-skeleton" />
          <div className="h-12 w-80 max-w-full rounded-xl shimmer-skeleton" />
          <div className="h-4 w-72 max-w-full rounded-full shimmer-skeleton" />
          <div className="h-10 w-40 rounded-full shimmer-skeleton mt-2" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-[440px] mt-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-[8px] shimmer-skeleton" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function MilkSectionSkeleton() {
  return (
    <section className="w-full py-16 bg-[#f7fafd]">
      <div className="max-w-[1100px] mx-auto px-4 flex flex-col items-center gap-6">
        <SectionHeaderSkeleton />
        <div className="h-10 w-40 rounded-full shimmer-skeleton" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full max-w-[900px] items-center mt-4">
          <div className="md:col-span-3 flex flex-col gap-4">
            <div className="h-12 rounded-xl shimmer-skeleton" />
            <div className="h-12 rounded-xl shimmer-skeleton" />
          </div>
          <div className="md:col-span-6 h-[290px] rounded-2xl shimmer-skeleton" />
          <div className="md:col-span-3 flex flex-col gap-4">
            <div className="h-12 rounded-xl shimmer-skeleton" />
            <div className="h-12 rounded-xl shimmer-skeleton" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function GoodnessSectionSkeleton() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-[1170px] mx-auto px-4">
        <div className="mb-12">
          <SectionHeaderSkeleton />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-full h-[360px] rounded-sm shimmer-skeleton" />
              <div className="-mt-5 h-10 w-36 rounded-full bg-white p-1">
                <div className="h-full w-full rounded-full shimmer-skeleton" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HappinessSectionSkeleton() {
  return (
    <section className="w-full py-20 bg-[#20aab4]/20">
      <div className="max-w-[1170px] mx-auto px-4 flex flex-col items-center gap-10">
        <SectionHeaderSkeleton />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-center">
          <div className="space-y-8">
            <div className="h-32 rounded-xl shimmer-skeleton" />
            <div className="h-32 rounded-xl shimmer-skeleton" />
          </div>
          <div className="h-44 rounded-2xl shimmer-skeleton" />
          <div className="space-y-8">
            <div className="h-32 rounded-xl shimmer-skeleton" />
            <div className="h-32 rounded-xl shimmer-skeleton" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white border border-gray-100 rounded-xl overflow-hidden flex flex-col"
        >
          <div className="h-52 shimmer-skeleton" />
          <div className="p-5 space-y-3 flex-1">
            <div className="h-3 w-20 rounded-full shimmer-skeleton" />
            <div className="h-5 w-3/4 rounded-md shimmer-skeleton" />
            <div className="h-3.5 w-full rounded-full shimmer-skeleton" />
            <div className="h-3.5 w-5/6 rounded-full shimmer-skeleton" />
            <div className="flex gap-2 pt-3 border-t border-gray-100">
              <div className="h-6 w-16 rounded-full shimmer-skeleton" />
              <div className="h-6 w-20 rounded-full shimmer-skeleton" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
