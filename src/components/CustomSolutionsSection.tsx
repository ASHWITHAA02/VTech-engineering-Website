import React from "react";
import Link from "next/link";
import { Sliders, Maximize2, Shield, Activity, Settings2, ArrowRight } from "lucide-react";

export default function CustomSolutionsSection() {
  const customizationPoints = [
    {
      title: "Custom Dimensions",
      desc: "Tailored bolt hole center distances, stud projection heights, overall footprint dimensions, and compact envelopes for tight machine chassis.",
      icon: Maximize2,
    },
    {
      title: "Material Selection",
      desc: "Engineered elastomer compounding including Natural Rubber, Chloroprene (Neoprene), Nitrile (NBR), EPDM, and High-Damping Silicone for extreme oil or temperature environments.",
      icon: Shield,
    },
    {
      title: "Load Capacity Requirements",
      desc: "Static and dynamic load capacity matching from lightweight precision instruments (5 kg) up to heavy industrial presses exceeding 50,000 kg.",
      icon: Activity,
    },
    {
      title: "Damping Characteristics",
      desc: "Fine-tuned durometer hardness (35 to 80 Shore A), variable hysteresis loss factors, and optimized resonant frequency shift to avoid equipment harmonic resonance.",
      icon: Sliders,
    },
    {
      title: "Application-Specific Configurations",
      desc: "Captive fail-safe marine brackets, interlocking safety limiters, 45-degree angled chevron designs, and corrosion-resistant zinc-nickel / SS hardware.",
      icon: Settings2,
    },
  ];

  return (
    <section className="py-20 bg-industrial-slate relative overflow-hidden border-b border-industrial-teal/30">
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-industrial-cyan/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-industrial-teal/30 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-widest uppercase">
            Bespoke Engineering Capabilities
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            YOUR APPLICATION. <br />
            <span className="text-industrial-cyan drop-shadow-[0_0_20px_rgba(54,213,208,0.4)]">
              OUR ENGINEERING SOLUTION.
            </span>
          </h2>

          <p className="text-industrial-silver/90 text-sm sm:text-base leading-relaxed">
            Every piece of rotating machinery, engine package, and precision instrument exhibits unique dynamic harmonics. At V Tech Engineering, we design and manufacture mounts tailored exactly to your equipment&apos;s load, dimensions, and operational environment.
          </p>
        </div>

        {/* 5 Customization Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customizationPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="group relative rounded-xl p-6 glass-panel glass-panel-hover border border-industrial-cardBorder hover:border-industrial-cyan/50 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan group-hover:scale-110 group-hover:bg-industrial-cyan group-hover:text-industrial-dark transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white group-hover:text-industrial-softMint transition-colors">
                    {point.title}
                  </h3>
                  <span className="text-[10px] font-mono text-industrial-silver/40">
                    PARAM 0{index + 1}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-industrial-silver/80 leading-relaxed">
                  {point.desc}
                </p>
              </div>
            );
          })}

          {/* Special CTA Card */}
          <div className="rounded-xl p-6 bg-gradient-to-br from-industrial-teal to-industrial-dark border border-industrial-cyan/40 shadow-cyan-glow flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-mono text-industrial-cyan font-bold tracking-wider">
                HAVE A UNIQUE REQUIREMENT?
              </span>
              <h3 className="text-xl font-extrabold text-white">
                Custom Anti-Vibration Solutions
              </h3>
              <p className="text-xs text-industrial-silver/90 leading-relaxed">
                Send us your equipment drawings, machinery weight, operating RPM, and space constraints for a custom-engineered mounting proposal.
              </p>
            </div>

            <Link
              href="/contact?type=Custom+Manufacturing"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-industrial-cyan text-industrial-dark font-bold text-xs uppercase tracking-wider hover:bg-industrial-softMint hover:shadow-cyan-glow transition-all"
            >
              <span>DISCUSS YOUR REQUIREMENTS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
