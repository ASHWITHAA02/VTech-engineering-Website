import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Download, ArrowUpRight, Shield, Layers, FileText } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0b1011] text-industrial-silver border-t border-industrial-teal/40 relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-industrial-teal/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-industrial-cyan/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Top Tagline Banner */}
      <div className="border-b border-industrial-teal/30 py-8 px-4 sm:px-6 lg:px-8 bg-industrial-dark/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono text-industrial-cyan tracking-widest block uppercase mb-1">
              Precision Vibration Control
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              ELIMINATING VIBRATION. ENHANCING PERFORMANCE.
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact?type=quote"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-industrial-cyan text-industrial-dark font-bold text-xs uppercase tracking-wider hover:bg-industrial-softMint transition-all shadow-cyan-glow"
            >
              Request a Quote
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/custom-solutions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-industrial-cyan/40 text-industrial-cyan font-bold text-xs uppercase tracking-wider hover:bg-industrial-cyan/10 transition-all"
            >
              Custom Engineering
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info (2 Columns on large screens) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center p-1.5">
                <Image
                  src="/images/logo/vt-icon.svg"
                  alt="V Tech Engineering Emblem"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg tracking-tight text-white">
                  V TECH <span className="text-industrial-cyan font-normal">ENGINEERING</span>
                </span>
                <span className="text-[9px] font-mono tracking-widest text-industrial-silver/70">
                  YOUR VIBRATION SOLUTION EXPERT
                </span>
              </div>
            </Link>

            <p className="text-sm text-industrial-silver/80 leading-relaxed max-w-sm pt-2">
              Manufacturer of high-performance anti-vibration mounts and vibration isolation solutions designed to protect sensitive machinery, reduce wear, and extend the lifespan of critical industrial systems.
            </p>

            <div className="pt-2 flex items-center gap-4">
              <a
                href="https://wa.me/919940888935"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-industrial-teal/30 border border-industrial-cyan/20 flex items-center justify-center text-industrial-cyan hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-all"
                aria-label="WhatsApp"
              >
                <span className="font-bold text-xs">WA</span>
              </a>
              <a
                href="mailto:vtechengg24@gmail.com"
                className="w-10 h-10 rounded-lg bg-industrial-teal/30 border border-industrial-cyan/20 flex items-center justify-center text-industrial-cyan hover:bg-industrial-cyan hover:text-industrial-dark transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:9940888935"
                className="w-10 h-10 rounded-lg bg-industrial-teal/30 border border-industrial-cyan/20 flex items-center justify-center text-industrial-cyan hover:bg-industrial-cyan hover:text-industrial-dark transition-all"
                aria-label="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-white border-l-2 border-industrial-cyan pl-2">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-industrial-cyan transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-industrial-cyan transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-industrial-cyan transition-colors">Product Catalogue</Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-industrial-cyan transition-colors">Industries We Serve</Link>
              </li>
              <li>
                <Link href="/custom-solutions" className="hover:text-industrial-cyan transition-colors">Custom Solutions</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-industrial-cyan transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Product Series */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-white border-l-2 border-industrial-cyan pl-2">
              Product Series
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/products?category=Latex+Q+Series" className="hover:text-industrial-cyan transition-colors">Latex Q Series</Link>
              </li>
              <li>
                <Link href="/products?category=V+Tech+Series" className="hover:text-industrial-cyan transition-colors">V Tech Series</Link>
              </li>
              <li>
                <Link href="/products?category=Heavy-Duty+Mounts" className="hover:text-industrial-cyan transition-colors">Heavy-Duty Mounts</Link>
              </li>
              <li>
                <Link href="/products?category=Precision+Equipment" className="hover:text-industrial-cyan transition-colors">Precision Mounts</Link>
              </li>
              <li>
                <Link href="/products?category=Mobile+Applications" className="hover:text-industrial-cyan transition-colors">Mobile Applications</Link>
              </li>
              <li>
                <Link href="/products#catalogues" className="hover:text-industrial-cyan transition-colors">Download Catalogues</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-white border-l-2 border-industrial-cyan pl-2">
              Manufacturing Unit
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-industrial-silver/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-industrial-cyan shrink-0 mt-0.5" />
                <span>
                  #73, 3rd Cross, TGK Nagar,<br />
                  Near Ananda Garden,<br />
                  Thoppampatti,<br />
                  Coimbatore – 641017,<br />
                  Tamil Nadu, India.
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-industrial-cyan shrink-0" />
                <a href="tel:9940888935" className="hover:text-white transition-colors">
                  +91 9940888935
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-industrial-cyan shrink-0" />
                <a href="mailto:vtechengg24@gmail.com" className="hover:text-white transition-colors">
                  vtechengg24@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Download Catalogues Direct Links Bar */}
        <div className="mt-12 pt-8 border-t border-industrial-teal/30 grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="/catalogues/v-tech-engineering-complete-product-catalogue.pdf"
            download
            className="flex items-center justify-between p-4 rounded-lg bg-industrial-teal/20 border border-industrial-teal/40 hover:border-industrial-cyan/40 transition-all group"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-industrial-cyan" />
              <div>
                <p className="text-sm font-semibold text-white group-hover:text-industrial-cyan transition-colors">
                  Complete Product Catalogue (PDF)
                </p>
                <p className="text-xs text-industrial-silver/70">Full Specifications & Product Families</p>
              </div>
            </div>
            <Download className="w-4 h-4 text-industrial-silver group-hover:text-industrial-cyan transition-colors" />
          </a>

          <a
            href="/catalogues/v-tech-engineering-latex-q-catalogue.pdf"
            download
            className="flex items-center justify-between p-4 rounded-lg bg-industrial-teal/20 border border-industrial-teal/40 hover:border-industrial-cyan/40 transition-all group"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-industrial-cyan" />
              <div>
                <p className="text-sm font-semibold text-white group-hover:text-industrial-cyan transition-colors">
                  Latex &quot;Q&quot; Product Catalogue (PDF)
                </p>
                <p className="text-xs text-industrial-silver/70">Wedge, Compac, HF &amp; Cushy Foot Mounts</p>
              </div>
            </div>
            <Download className="w-4 h-4 text-industrial-silver group-hover:text-industrial-cyan transition-colors" />
          </a>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-industrial-teal/30 py-6 px-4 bg-[#080c0d]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-industrial-silver/70">
          <p>© V Tech Engineering. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span>Coimbatore, Tamil Nadu, India</span>
            <span>•</span>
            <Link href="/contact" className="hover:text-industrial-cyan transition-colors">
              Enquiry &amp; Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
