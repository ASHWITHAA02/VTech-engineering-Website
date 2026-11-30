import React from "react";
import { Metadata } from "next";
import {
  Sliders,
  Maximize2,
  Shield,
  Activity,
  Settings2,
  CheckCircle2,
  ArrowRight,
  FileCheck,
  Cpu,
  Layers,
  Wrench
} from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Custom Anti-Vibration Solutions | V Tech Engineering",
  description: "Bespoke anti-vibration mountings engineered to your dimensions, elastomer material, load capacity, and dynamic damping characteristics."
};

export default function CustomSolutionsPage() {
  const steps = [
    {
      num: "01",
      title: "Harmonic & Dynamic Load Analysis",
      desc: "Our engineering team evaluates equipment weight, center of gravity, operating RPM, disturbing frequencies, and foundation resonance criteria."
    },
    {
      num: "02",
      title: "Elastomer Compounding & Design",
      desc: "Selection of base polymer (Natural Rubber, Nitrile, Neoprene, EPDM, Silicone) and durometer hardness (35 to 80 Shore A) for targeted dynamic deflection."
    },
    {
      num: "03",
      title: "CAD Modeling & Metalwork Fabrication",
      desc: "Designing custom base plates, mounting hole PCDs, protective hoods, and fail-safe interlocking brackets to match your exact chassis envelope."
    },
    {
      num: "04",
      title: "Vulcanization & Bond Testing",
      desc: "High-pressure compression transfer molding with chemical metal-to-rubber bonding agents, followed by shear and compression deflection testing."
    },
    {
      num: "05",
      title: "Production & Delivery",
      desc: "Quality-checked batch production delivered with full dimensional compliance and technical certification."
    }
  ];

  return (
    <div className="flex flex-col bg-industrial-dark">
      {/* Header */}
      <section className="relative py-20 bg-industrial-slate overflow-hidden border-b border-industrial-teal/30">
        <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-industrial-teal/20 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-widest uppercase">
              Bespoke Manufacturing Capabilities
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase leading-tight">
              YOUR APPLICATION. <br />
              <span className="text-industrial-cyan drop-shadow-[0_0_20px_rgba(54,213,208,0.4)]">
                OUR ENGINEERING SOLUTION.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-industrial-silver/90 leading-relaxed">
              When standard catalogue mounts cannot meet your equipment&apos;s physical footprint, extreme environmental exposure, or target natural frequency, V Tech Engineering designs and manufactures custom anti-vibration solutions.
            </p>
          </div>
        </div>
      </section>

      {/* 5 Customization Pillars Section */}
      <section className="py-20 relative border-b border-industrial-teal/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono text-industrial-cyan uppercase tracking-widest">
              Design Flexibility
            </span>
            <h2 className="text-3xl font-extrabold text-white uppercase">
              CUSTOMIZATION PARAMETERS
            </h2>
            <p className="text-xs sm:text-sm text-industrial-silver/80">
              We work closely with machinery builders and plant maintenance engineers to adjust every parameter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-7 rounded-2xl glass-panel border border-industrial-cardBorder hover:border-industrial-cyan/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan">
                <Maximize2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">Custom Dimensions</h3>
              <p className="text-xs sm:text-sm text-industrial-silver/80 leading-relaxed">
                Mount footprint width, bolt center spacing, overall height, stud diameters (metric M8 to M36 or Imperial), and projection lengths configured to mate directly with existing equipment chassis.
              </p>
            </div>

            <div className="p-7 rounded-2xl glass-panel border border-industrial-cardBorder hover:border-industrial-cyan/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">Material Selection</h3>
              <p className="text-xs sm:text-sm text-industrial-silver/80 leading-relaxed">
                Elastomer compound tailored to operating fluids and thermal range: Natural Rubber for highest mechanical resilience, Nitrile for oil resistance, Neoprene for ozone &amp; weather, or Silicone for high temperature.
              </p>
            </div>

            <div className="p-7 rounded-2xl glass-panel border border-industrial-cardBorder hover:border-industrial-cyan/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">Load Capacity Requirements</h3>
              <p className="text-xs sm:text-sm text-industrial-silver/80 leading-relaxed">
                Tailored for static loads ranging from lightweight laboratory electronics up to massive multi-ton industrial forging presses, stamping lines, and heavy diesel generator packages.
              </p>
            </div>

            <div className="p-7 rounded-2xl glass-panel border border-industrial-cardBorder hover:border-industrial-cyan/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan">
                <Sliders className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">Damping Characteristics</h3>
              <p className="text-xs sm:text-sm text-industrial-silver/80 leading-relaxed">
                Specific dynamic-to-static stiffness ratios, natural frequency tuning (from 3 Hz to 25 Hz), and high hysteresis energy dissipation to suppress resonance peaks during startup and rundown.
              </p>
            </div>

            <div className="p-7 rounded-2xl glass-panel border border-industrial-cardBorder hover:border-industrial-cyan/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan">
                <Settings2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">Application Configurations</h3>
              <p className="text-xs sm:text-sm text-industrial-silver/80 leading-relaxed">
                Custom brackets, captive interlocking fail-safe hoods for mobile equipment, stainless steel grade 304/316 metal components for marine/food plants, and anti-rebound travel limiters.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-gradient-to-br from-industrial-teal to-industrial-dark border border-industrial-cyan/40 shadow-cyan-glow flex flex-col justify-between space-y-3">
              <div>
                <span className="text-xs font-mono text-industrial-cyan font-bold tracking-wider">
                  DIRECT CONSULTATION
                </span>
                <h3 className="text-xl font-extrabold text-white mt-1">
                  Ready to Discuss Your Specs?
                </h3>
                <p className="text-xs text-industrial-silver/90 mt-2 leading-relaxed">
                  Scroll down to our engineering inquiry form or contact us on WhatsApp with your equipment weight and drawings.
                </p>
              </div>
              <a
                href="#custom-form"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-industrial-cyan text-industrial-dark font-bold text-xs uppercase tracking-wider hover:bg-industrial-softMint transition-all"
              >
                <span>Jump to Request Form</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Process Steps */}
      <section className="py-20 bg-industrial-slate relative border-b border-industrial-teal/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono text-industrial-cyan uppercase tracking-widest">
              Methodical Execution
            </span>
            <h2 className="text-3xl font-extrabold text-white uppercase">
              OUR CUSTOM MANUFACTURING PROCESS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((st) => (
              <div
                key={st.num}
                className="p-5 rounded-xl bg-industrial-dark border border-industrial-teal/40 space-y-2 flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-mono font-extrabold text-industrial-cyan/60 block mb-2">
                    {st.num}
                  </span>
                  <h4 className="text-sm font-bold text-white leading-snug">
                    {st.title}
                  </h4>
                </div>
                <p className="text-xs text-industrial-silver/70 leading-relaxed pt-2 border-t border-industrial-teal/20">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form with prefilled Custom Solution */}
      <section id="custom-form" className="py-20 bg-industrial-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            initialType="Custom Manufacturing"
            title="Discuss Your Custom Mounting Requirements"
            subtitle="Share your machine weight, operating RPM, dimensions, and operational requirements. Our technical team will review and respond with a customized proposal."
          />
        </div>
      </section>
    </div>
  );
}
