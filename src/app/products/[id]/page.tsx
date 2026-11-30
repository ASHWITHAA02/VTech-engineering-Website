import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowLeft,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Sliders,
  ChevronRight,
  Download,
  Info,
  Phone
} from "lucide-react";
import { PRODUCTS, Product } from "@/data/products";
import EnquiryForm from "@/components/EnquiryForm";
import ProductCard from "@/components/ProductCard";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = PRODUCTS.find((p) => p.id === params.id);
  if (!product) {
    return { title: "Product Not Found | V Tech Engineering" };
  }
  return {
    title: `${product.series} | ${product.fullName}`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.series} - Anti-Vibration Mounts | V Tech Engineering`,
      description: product.shortDescription,
      images: [{ url: product.image }]
    }
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = PRODUCTS.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  // Related products from the same family
  const relatedProducts = PRODUCTS.filter(
    (p) => p.family === product.family && p.id !== product.id
  ).slice(0, 3);

  return (
    <div className="flex flex-col bg-industrial-dark">
      {/* Breadcrumb Header */}
      <section className="bg-industrial-slate/60 border-b border-industrial-teal/30 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono text-industrial-silver/70">
          <Link href="/" className="hover:text-industrial-cyan transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/products" className="hover:text-industrial-cyan transition-colors">
            Products
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-industrial-cyan font-bold">{product.series}</span>
        </div>
      </section>

      {/* Main Product Showcase Section */}
      <section className="py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left: Product Image Stage with Metallic Depth */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative rounded-2xl glass-panel border border-industrial-cardBorder p-8 flex items-center justify-center min-h-[380px] sm:min-h-[440px] overflow-hidden group">
                {/* Glow backdrop */}
                <div className="absolute w-56 h-56 rounded-full bg-industrial-cyan/15 blur-[60px] pointer-events-none -z-10 group-hover:bg-industrial-cyan/25 transition-all" />

                <div className="relative w-full h-72 sm:h-80 flex items-center justify-center">
                  <Image
                    src={product.image}
                    alt={product.fullName}
                    width={450}
                    height={380}
                    priority
                    className="max-h-full max-w-full object-contain filter drop-shadow-[0_12px_28px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Family Badge */}
                <div className="absolute top-4 left-4 text-[10px] font-mono px-3 py-1 rounded bg-industrial-teal/60 border border-industrial-cyan/30 text-industrial-cyan uppercase font-bold">
                  {product.family}
                </div>

                <div className="absolute bottom-4 right-4 text-[10px] font-mono text-industrial-silver/50">
                  GENUINE CATALOGUE IMAGE
                </div>
              </div>

              {/* PDF Catalogue Quick Link */}
              <div className="p-4 rounded-xl bg-industrial-slate border border-industrial-teal/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-industrial-cyan" />
                  <div>
                    <p className="text-xs font-bold text-white">Official Catalogue Datasheet</p>
                    <p className="text-[11px] text-industrial-silver/70">Complete engineering specs in PDF</p>
                  </div>
                </div>
                <a
                  href="/catalogues/v-tech-engineering-complete-product-catalogue.pdf"
                  download
                  className="px-3 py-1.5 rounded bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-bold hover:bg-industrial-cyan hover:text-industrial-dark transition-all flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  PDF
                </a>
              </div>
            </div>

            {/* Right: Technical Details & Specifications */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-industrial-cyan tracking-wider uppercase">
                    SERIES: {product.series}
                  </span>
                  <span className="text-xs font-mono text-industrial-silver/50">•</span>
                  <span className="text-xs font-mono text-industrial-softMint">
                    {product.family}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {product.fullName}
                </h1>

                <p className="text-sm sm:text-base font-semibold text-industrial-softMint leading-relaxed">
                  {product.tagline}
                </p>
              </div>

              {/* Full Description */}
              <p className="text-sm text-industrial-silver/90 leading-relaxed">
                {product.fullDescription}
              </p>

              {/* Pricing Notice */}
              <div className="p-3.5 rounded-lg bg-industrial-teal/30 border border-industrial-cyan/30 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-white">
                  <Info className="w-4 h-4 text-industrial-cyan shrink-0" />
                  <span>Custom engineering &amp; volume batch pricing available</span>
                </div>
                <span className="text-xs font-mono font-bold text-industrial-cyan px-2.5 py-1 rounded bg-industrial-dark/60">
                  REQUEST A QUOTE
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#enquire-section"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-industrial-cyan text-industrial-dark font-bold text-xs uppercase tracking-wider hover:bg-industrial-softMint hover:shadow-cyan-glow transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  ENQUIRE ABOUT THIS PRODUCT
                </a>

                <a
                  href={`https://wa.me/919940888935?text=${encodeURIComponent(
                    `Hello V Tech Engineering, I would like to request a quote and technical datasheet for: ${product.series} (${product.fullName}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg transition-all"
                >
                  <Phone className="w-4 h-4" />
                  WhatsApp Quotation
                </a>
              </div>

              {/* Key Features */}
              <div className="pt-4 space-y-3">
                <h3 className="text-xs font-mono uppercase text-industrial-cyan tracking-wider">
                  Key Technical Features
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {product.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-industrial-silver">
                      <CheckCircle2 className="w-4 h-4 text-industrial-cyan shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Specifications Table */}
              <div className="pt-4 space-y-3">
                <h3 className="text-xs font-mono uppercase text-industrial-cyan tracking-wider">
                  Technical Specifications
                </h3>
                <div className="rounded-xl overflow-hidden border border-industrial-teal/40 bg-industrial-slate">
                  <table className="w-full text-xs text-left border-collapse">
                    <tbody>
                      {product.specifications.map((spec, idx) => (
                        <tr
                          key={spec.label}
                          className={idx % 2 === 0 ? "bg-industrial-dark/40" : "bg-transparent"}
                        >
                          <td className="py-2.5 px-4 font-mono text-industrial-silver/70 border-b border-industrial-teal/20 w-2/5">
                            {spec.label}
                          </td>
                          <td className="py-2.5 px-4 font-medium text-white border-b border-industrial-teal/20">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Typical Applications */}
              <div className="pt-4 space-y-3">
                <h3 className="text-xs font-mono uppercase text-industrial-cyan tracking-wider">
                  Typical Industrial Applications
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <span
                      key={app}
                      className="text-xs px-3 py-1.5 rounded-md bg-industrial-dark border border-industrial-teal/50 text-industrial-softMint"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Customization Options */}
              <div className="pt-4 space-y-3">
                <h3 className="text-xs font-mono uppercase text-industrial-cyan tracking-wider">
                  Available Customization
                </h3>
                <div className="p-4 rounded-xl bg-industrial-teal/20 border border-industrial-teal/40 space-y-2">
                  {product.customizationOptions.map((opt) => (
                    <div key={opt} className="flex items-start gap-2 text-xs text-industrial-silver/90">
                      <Sliders className="w-3.5 h-3.5 text-industrial-cyan shrink-0 mt-0.5" />
                      <span>{opt}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Dedicated Enquiry Section with Auto-Populated Product */}
      <section id="enquire-section" className="py-16 bg-industrial-slate border-t border-industrial-teal/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            initialProduct={product.series}
            initialType="Product Enquiry"
            title={`Enquire About ${product.series}`}
            subtitle={`Request technical datasheets, CAD dimensional drawings, or volume pricing for ${product.fullName}.`}
          />
        </div>
      </section>

      {/* Related Products Showcase */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-industrial-dark border-t border-industrial-teal/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-mono text-industrial-cyan uppercase">
                  Product Family Recommendations
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Related Products in {product.family}
                </h3>
              </div>
              <Link
                href="/products"
                className="text-xs font-mono text-industrial-cyan hover:underline flex items-center gap-1"
              >
                <span>View All Products</span>
                <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
