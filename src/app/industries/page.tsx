import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  Cog,
  Car,
  Shield,
  Anchor,
  HardHat,
  Wind,
  Cpu,
  Activity,
  Zap,
  Gauge,
  ArrowRight,
  CheckCircle2,
  Sliders
} from "lucide-react";
import { INDUSTRIES, Industry } from "@/data/industries";
import CustomSolutionsSection from "@/components/CustomSolutionsSection";

export const metadata: Metadata = {
  title: "Industries We Serve | Vibration Isolation Solutions",
  description: "V Tech Engineering provides anti-vibration mountings across heavy industrial machinery, automotive, aerospace, marine, construction, HVAC, power generation, and precision metrology."
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cog,
  Car,
  Shield,
  Anchor,
  HardHat,
  Wind,
  Cpu,
  Activity,
  Zap,
  Gauge,
};

export default function IndustriesPage() {
  return (
    <div className="flex flex-col bg-industrial-dark">
      {/* Header */}
      <section className="relative py-20 bg-industrial-slate overflow-hidden border-b border-industrial-teal/30">
        <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-industrial-teal/20 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-widest uppercase">
              Application Sectors
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase leading-tight">
              INDUSTRIES WE <br />
              <span className="text-industrial-cyan drop-shadow-[0_0_20px_rgba(54,213,208,0.4)]">
                ENGINEER SOLUTIONS FOR.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-industrial-silver/90 leading-relaxed">
              From heavy reciprocating power plants and marine propulsion engines to ultra-sensitive cleanroom metrology instruments, V Tech Engineering delivers tailored anti-vibration solutions across critical industrial sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Main 10 Industries Grid with Subtle 3D Hover Cards */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INDUSTRIES.map((ind, index) => {
              const IconComponent = iconMap[ind.iconName] || Cog;
              return (
                <div
                  key={ind.id}
                  className="group relative rounded-2xl p-7 glass-panel glass-panel-hover border border-industrial-cardBorder hover:border-industrial-cyan/50 flex flex-col justify-between space-y-6 transition-all duration-300"
                >
                  <div className="space-y-4">
                    {/* Top Row: Icon + Index */}
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan group-hover:scale-110 group-hover:bg-industrial-cyan group-hover:text-industrial-dark transition-all duration-300 shadow-cyan-glow">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono text-industrial-silver/40 group-hover:text-industrial-cyan transition-colors">
                        SECTOR 0{index + 1}
                      </span>
                    </div>

                    <h2 className="text-2xl font-bold text-white group-hover:text-industrial-softMint transition-colors">
                      {ind.name}
                    </h2>

                    <p className="text-xs sm:text-sm text-industrial-silver/90 leading-relaxed">
                      {ind.description}
                    </p>

                    {/* Key Challenges */}
                    <div className="p-3.5 rounded-lg bg-industrial-dark/60 border border-industrial-teal/40 space-y-1">
                      <span className="text-[10px] font-mono text-industrial-cyan uppercase block">
                        Dynamic Challenge
                      </span>
                      <p className="text-xs text-industrial-silver/80">
                        {ind.keyChallenges}
                      </p>
                    </div>

                    {/* Typical Equipment */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-mono text-industrial-silver/60 uppercase block">
                        Typical Machinery
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {ind.typicalEquipment.map((eq) => (
                          <span
                            key={eq}
                            className="text-[11px] px-2.5 py-1 rounded bg-industrial-teal/30 text-industrial-softMint/90 border border-industrial-teal/50"
                          >
                            {eq}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Recommended Mounts + Action */}
                  <div className="pt-4 border-t border-industrial-teal/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono text-industrial-cyan uppercase block">
                        Recommended Mounts
                      </span>
                      <p className="text-xs font-semibold text-white">
                        {ind.recommendedMounts.join(" • ")}
                      </p>
                    </div>

                    <Link
                      href={`/contact?type=${encodeURIComponent("Product Enquiry")}&product=${encodeURIComponent(ind.recommendedMounts[0] || "")}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-industrial-cyan hover:text-industrial-softMint transition-colors shrink-0"
                    >
                      <span>Consult Solutions</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Solutions Section */}
      <CustomSolutionsSection />
    </div>
  );
}
