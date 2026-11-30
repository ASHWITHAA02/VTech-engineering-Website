import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  Factory,
  ShieldCheck,
  Sliders,
  Cpu,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Layers,
  Wrench,
  CheckCircle2,
  Settings
} from "lucide-react";
import CatalogueSection from "@/components/CatalogueSection";

export const metadata: Metadata = {
  title: "About Us | Industrial Anti-Vibration Mounts Manufacturer",
  description: "Learn about V Tech Engineering - manufacturer of high-performance anti-vibration mounts and vibration isolation solutions based in Coimbatore, Tamil Nadu, India."
};

export default function AboutPage() {
  const pillars = [
    {
      title: "Manufacturing Focus",
      desc: "Specialized in anti-vibration mountings that decouple severe dynamic oscillating forces, reducing structural fatigue and mechanical wear on rotating and reciprocating equipment.",
      icon: Factory,
    },
    {
      title: "Engineering Expertise",
      desc: "Precision compounding and elastomer-to-metal vulcanization providing high tensile bonding, predictable spring rates, and controlled multi-axis dynamic deflection.",
      icon: Wrench,
    },
    {
      title: "Bespoke Customization",
      desc: "Comprehensive customization across physical dimensions, elastomeric compounds (Natural Rubber, Nitrile, Neoprene, EPDM, Silicone), load ratings, and damping characteristics.",
      icon: Sliders,
    },
    {
      title: "Manufacturing Quality",
      desc: "Rigorous dimensional inspection, bond integrity evaluation, and durometer consistency checks ensuring every mount meets industrial standards.",
      icon: ShieldCheck,
    },
  ];

  const customizationFactors = [
    "Product dimensions (outer diameter, height, stud length, hole pitch)",
    "Elastomer material selection based on operating media and fluid exposure",
    "Static and dynamic load capacity specifications",
    "Damping characteristics and target natural frequency",
    "Application-specific mounting plates, brackets, and fail-safe hoods",
  ];

  return (
    <div className="flex flex-col bg-industrial-dark">
      {/* 1. Page Header */}
      <section className="relative py-20 bg-industrial-slate overflow-hidden border-b border-industrial-teal/30">
        <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-industrial-teal/20 rounded-full blur-[130px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-widest uppercase">
              About V Tech Engineering
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight uppercase leading-tight">
              ENGINEERING SOLUTIONS THAT <br />
              <span className="text-industrial-cyan drop-shadow-[0_0_20px_rgba(54,213,208,0.4)]">
                KEEP INDUSTRIES MOVING.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-industrial-softMint/90 leading-relaxed">
              YOUR VIBRATION SOLUTION EXPERT — Eliminating Vibration, Enhancing Performance.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Core Story & Factory Background */}
      <section className="py-20 relative overflow-hidden border-b border-industrial-teal/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono text-industrial-cyan uppercase tracking-widest block">
                  Company Background
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  High-Performance Anti-Vibration Mounts for Sensitive Industrial Machinery
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-industrial-silver/90 leading-relaxed">
                <p>
                  V Tech Engineering manufactures high-performance anti-vibration mounts designed to protect sensitive equipment and enhance operational efficiency across various industries. Its products deliver superior vibration isolation, helping extend the lifespan of critical systems.
                </p>
                <p>
                  The company provides solutions for industrial machinery, automotive applications, marine equipment, generators, HVAC systems, precision instruments, and other vibration-sensitive machinery.
                </p>
                <p>
                  Based in the engineering manufacturing center of Coimbatore, Tamil Nadu, V Tech Engineering combines precision tooling with vulcanized elastomer formulation to produce mountings that attenuate dynamic vibration harmonics, reduce transmission shocks, and minimize structure-borne noise.
                </p>
              </div>

              {/* Customization Options Highlight */}
              <div className="pt-4 border-t border-industrial-teal/40 space-y-3">
                <h4 className="text-xs font-mono text-industrial-cyan uppercase tracking-wider">
                  Customization is Available According To:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white">
                  {customizationFactors.map((factor) => (
                    <div key={factor} className="flex items-start gap-2 bg-industrial-slate p-2.5 rounded border border-industrial-teal/40">
                      <CheckCircle2 className="w-4 h-4 text-industrial-cyan shrink-0 mt-0.5" />
                      <span>{factor}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Factory Image Stage */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-industrial-cardBorder shadow-2xl relative">
                <div className="relative h-[440px] w-full">
                  <Image
                    src="/images/about/factory-machinery.jpg"
                    alt="V Tech Engineering Production Unit"
                    fill
                    className="object-cover brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-industrial-dark/90 via-transparent to-transparent" />
                </div>

                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border border-industrial-cyan/30 text-white space-y-1">
                  <div className="flex items-center gap-2 text-industrial-cyan text-xs font-mono font-bold">
                    <MapPin className="w-4 h-4" />
                    <span>MANUFACTURING LOCATION</span>
                  </div>
                  <p className="text-sm font-bold">V TECH ENGINEERING</p>
                  <p className="text-xs text-industrial-silver/80">
                    #73, 3rd Cross, TGK Nagar, Near Ananda Garden, Thoppampatti, Coimbatore – 641017, Tamil Nadu, India.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Four Core Capabilities */}
      <section className="py-20 bg-industrial-slate relative overflow-hidden border-b border-industrial-teal/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono text-industrial-cyan uppercase tracking-widest">
              Engineering Focus
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
              ENGINEERING EXPERTISE &amp; QUALITY FOCUS
            </h2>
            <p className="text-sm text-industrial-silver/80">
              Reliable vibration solutions engineered around dynamic stability, load distribution, and material endurance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="p-6 rounded-xl glass-panel border border-industrial-cardBorder hover:border-industrial-cyan/50 transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="w-12 h-12 rounded-lg bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-industrial-silver/80 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-industrial-teal/30 text-[10px] font-mono text-industrial-cyan">
                    V TECH STANDARD
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Download Catalogues */}
      <CatalogueSection />

      {/* 5. Contact CTA */}
      <section className="py-16 bg-industrial-dark text-center border-t border-industrial-teal/30">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase">
            CONNECT WITH OUR ENGINEERING SPECIALISTS
          </h3>
          <p className="text-sm text-industrial-silver/80 leading-relaxed">
            Need consultation on vibration damping, dynamic stiffness selection, or custom mounting footprints? We are ready to assist.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact?type=Technical+Information"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-industrial-cyan text-industrial-dark font-bold text-xs uppercase tracking-wider hover:bg-industrial-softMint hover:shadow-cyan-glow transition-all"
            >
              <span>Contact Our Engineering Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/919940888935?text=Hello%20V%20Tech%20Engineering,%20I%20would%20like%20to%20consult%20on%20an%20anti-vibration%20mounting%20requirement."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all"
            >
              <span>Direct WhatsApp Discussion</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
