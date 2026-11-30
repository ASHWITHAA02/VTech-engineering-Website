import React, { Suspense } from "react";
import { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";
import CatalogueSection from "@/components/CatalogueSection";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Anti-Vibration Mounts Product Catalogue | V Tech & Latex Q Series",
  description: "Explore the complete catalogue of high-performance anti-vibration mountings from V Tech Engineering: Wedge Mounts, Cushy Foot, Compac, Bobbins, Generator Mounts, and U-Shear isolators."
};

function ProductGridWrapper() {
  return <ProductGrid products={PRODUCTS} />;
}

export default function ProductsPage() {
  return (
    <div className="flex flex-col bg-industrial-dark">
      {/* Header */}
      <section className="relative py-16 bg-industrial-slate overflow-hidden border-b border-industrial-teal/30">
        <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-industrial-teal/20 rounded-full blur-[130px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-widest uppercase">
              V Tech &amp; Latex Q Mountings
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase leading-tight">
              COMPLETE PRODUCT <br />
              <span className="text-industrial-cyan drop-shadow-[0_0_20px_rgba(54,213,208,0.4)]">
                ENGINEERING CATALOGUE.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-industrial-silver/90 leading-relaxed">
              Explore our full range of vibration isolation solutions, including precision leveling wedge mounts, multi-axis cushy foot isolators, generator bell mounts, and heavy-duty industrial damping units.
            </p>
          </div>
        </div>
      </section>

      {/* Main Interactive Product Grid */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="text-center py-20 text-industrial-cyan">Loading product catalogue...</div>}>
            <ProductGridWrapper />
          </Suspense>
        </div>
      </section>

      {/* Official Catalogues Section */}
      <CatalogueSection />
    </div>
  );
}
