import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, Sliders, ShieldCheck, Download } from "lucide-react";
import Hero from "@/components/Hero";
import EngineeringStability from "@/components/EngineeringStability";
import CompanyOverview from "@/components/CompanyOverview";
import ProductCard from "@/components/ProductCard";
import CatalogueSection from "@/components/CatalogueSection";
import CustomSolutionsSection from "@/components/CustomSolutionsSection";
import EnquiryForm from "@/components/EnquiryForm";
import { PRODUCTS } from "@/data/products";

export default function HomePage() {
  // Select 6 prime flagship products for the homepage showcase
  const featuredProducts = PRODUCTS.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* 1. Full-Screen 3D Interactive Hero */}
      <Hero />

      {/* 2. Engineering Stability. Enhancing Performance. */}
      <EngineeringStability />

      {/* 3. Company Overview: Engineering Solutions That Keep Industries Moving */}
      <CompanyOverview />

      {/* 4. Flagship Product Showcase */}
      <section className="py-20 bg-industrial-dark relative overflow-hidden border-b border-industrial-teal/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-widest uppercase">
                Product Engineering Portfolio
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
                HIGH-PERFORMANCE <br />
                <span className="text-industrial-cyan">ANTI-VIBRATION MOUNTS</span>
              </h2>
              <p className="text-sm text-industrial-silver/80 max-w-xl">
                Precision-manufactured mounting systems designed to eliminate unwanted vibration, isolate structural harmonics, and protect critical capital equipment.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-industrial-cyan text-industrial-dark font-bold text-xs uppercase tracking-wider hover:bg-industrial-softMint hover:shadow-cyan-glow transition-all"
              >
                <span>View Full Catalogue ({PRODUCTS.length} Products)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Grid of 6 Featured Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Bottom Action Bar */}
          <div className="mt-12 p-6 rounded-2xl glass-panel border border-industrial-teal/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-industrial-cyan/20 flex items-center justify-center text-industrial-cyan shrink-0">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Need a non-standard size or custom durometer?</p>
                <p className="text-xs text-industrial-silver/80">We manufacture mounts tailored to exact load, material, and damping specs.</p>
              </div>
            </div>

            <Link
              href="/custom-solutions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-industrial-cyan/50 text-industrial-cyan text-xs font-bold uppercase tracking-wider hover:bg-industrial-cyan/10 transition-all shrink-0"
            >
              <span>Explore Custom Options</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* 5. Custom Solutions: Your Application. Our Engineering Solution. */}
      <CustomSolutionsSection />

      {/* 6. Download Our Catalogue */}
      <CatalogueSection />

      {/* 7. Homepage Direct Factory Enquiry Section */}
      <section className="py-20 bg-industrial-slate relative overflow-hidden">
        <div className="absolute top-1/2 left-10 w-96 h-96 bg-industrial-teal/20 rounded-full blur-[120px] pointer-events-none -z-10" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            title="Request Engineering Consultation & Quotation"
            subtitle="Submit your machinery specifications, dynamic requirements, or batch inquiries. Our engineers will reply with formal technical datasheets and quotations."
          />
        </div>
      </section>
    </div>
  );
}
