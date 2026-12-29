import { Suspense } from "react";
import type { Metadata } from "next";
import ProductCatalogClient from "@/components/ProductCatalogClient";

export const metadata: Metadata = {
  title: "Products | Heritage Foods Limited",
  description:
    "Explore Heritage Foods milk, curd, paneer, ghee, butter, cheese, lassi, buttermilk, milkshakes, Greek yogurt, Nourish+ and traditional sweets.",
};

export default function ProductsPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Banner */}
      <section className="bg-gradient-to-r from-[#187115] via-[#259821] to-[#4aa147] text-white py-14 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-widest text-white/85 mb-2">
            Pure &amp; Fresh Dairy Range
          </p>
          <h1 className="font-boomerang text-[42px] md:text-[58px] leading-tight mb-3">
            Our Products
          </h1>
          <p className="max-w-2xl mx-auto text-[16px] md:text-[17px] text-white/95 font-light">
            Procured fresh twice a day from 3,00,000+ dedicated farmers and
            processed at state-of-the-art plants across India.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="max-w-[1200px] mx-auto px-4 py-16 text-center text-[#636362]">
            Loading products...
          </div>
        }
      >
        <ProductCatalogClient />
      </Suspense>
    </div>
  );
}
