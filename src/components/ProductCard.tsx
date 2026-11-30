import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageSquare, ArrowUpRight } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative rounded-xl glass-panel glass-panel-hover flex flex-col justify-between overflow-hidden border border-industrial-cardBorder hover:border-industrial-cyan/50 transition-all duration-300">
      {/* Top Banner Tag */}
      <div className="p-5 pb-0 flex items-center justify-between">
        <span className="text-[10px] font-mono font-semibold tracking-wider px-2.5 py-1 rounded bg-industrial-teal/40 text-industrial-cyan border border-industrial-cyan/20 uppercase">
          {product.family}
        </span>
        <span className="text-[11px] font-mono text-industrial-silver/60">
          VT-ENG
        </span>
      </div>

      {/* Product Image Stage */}
      <div className="relative h-52 sm:h-56 w-full flex items-center justify-center p-6 overflow-hidden">
        {/* Glow behind product image */}
        <div className="absolute w-32 h-32 rounded-full bg-industrial-cyan/10 blur-[40px] group-hover:bg-industrial-cyan/25 transition-all duration-500 pointer-events-none" />
        
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src={product.image}
            alt={product.fullName}
            width={300}
            height={220}
            className="max-h-full max-w-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Product Details */}
      <div className="p-5 pt-0 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-white group-hover:text-industrial-cyan transition-colors line-clamp-1">
            {product.series}
          </h3>
          <p className="text-xs text-industrial-silver/80 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Main Application Tag */}
        <div className="pt-2 border-t border-industrial-teal/30">
          <span className="text-[10px] font-mono uppercase text-industrial-silver/60 block mb-0.5">
            Main Application
          </span>
          <p className="text-xs font-semibold text-industrial-softMint line-clamp-1">
            {product.mainApplication}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 grid grid-cols-2 gap-2">
          <Link
            href={`/products/${product.id}`}
            className="inline-flex items-center justify-center px-3 py-2 rounded bg-industrial-teal/40 border border-industrial-teal/80 text-xs font-semibold text-white hover:bg-industrial-teal hover:border-industrial-cyan/40 transition-all text-center group/btn"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover/btn:translate-x-1" />
          </Link>

          <Link
            href={`/contact?product=${encodeURIComponent(product.series)}&type=quote`}
            className="inline-flex items-center justify-center px-3 py-2 rounded bg-industrial-cyan text-industrial-dark text-xs font-bold hover:bg-industrial-softMint hover:shadow-cyan-glow transition-all text-center"
          >
            <MessageSquare className="w-3.5 h-3.5 mr-1" />
            <span>Enquire Now</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
