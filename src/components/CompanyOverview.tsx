import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Cpu, Sliders, Factory, Layers } from "lucide-react";

export default function CompanyOverview() {
  const capabilities = [
    {
      title: "Manufacturing Focus",
      desc: "Specialized production of anti-vibration mounts engineered to protect sensitive equipment and improve operational efficiency across severe dynamic conditions.",
      icon: Factory,
    },
    {
      title: "Anti-Vibration Expertise",
      desc: "Deep domain knowledge in elastomer-to-metal bonding, multi-axial stiffness control, compression/shear dynamics, and acoustic decoupling.",
      icon: Layers,
    },
    {
      title: "Extensive Customization",
      desc: "Tailoring every mount to exact customer dimensions, polymer material, static/dynamic load capacity, and target natural frequencies.",
      icon: Sliders,
    },
    {
      title: "Cross-Industry Reliability",
      desc: "Proven installations across heavy industrial machinery, automotive test rigs, marine propulsion, generators, and precision CNC equipment.",
      icon: Cpu,
    },
  ];

  return (
    <section className="py-20 bg-industrial-slate relative overflow-hidden border-b border-industrial-teal/30">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-tech-dots opacity-40 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-industrial-teal/20 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Factory and Floating Mount Render */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-industrial-cardBorder shadow-2xl group">
              {/* Actual Factory Machinery Image from Catalogue */}
              <div className="relative h-[380px] sm:h-[440px] w-full">
                <Image
                  src="/images/about/factory-machinery.jpg"
                  alt="V Tech Engineering Manufacturing Machinery"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-industrial-dark via-industrial-dark/30 to-transparent" />
              </div>

              {/* Floating Badge over image */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border border-industrial-cyan/30 text-white flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-industrial-cyan block">
                    LOCATION
                  </span>
                  <p className="text-sm font-bold">Coimbatore, Tamil Nadu, India</p>
                  <p className="text-xs text-industrial-silver/80">Engineering &amp; Manufacturing Hub</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-industrial-cyan/20 border border-industrial-cyan/40 flex items-center justify-center text-industrial-cyan">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Overlapping Floating 3D Mount Showcase */}
            <div className="hidden sm:flex absolute -bottom-8 -right-8 glass-panel p-4 rounded-xl border border-industrial-cyan/40 shadow-cyan-glow items-center gap-4 max-w-xs animate-float">
              <div className="relative w-16 h-16 shrink-0 bg-industrial-dark/80 rounded-lg p-1 border border-industrial-teal/40 flex items-center justify-center">
                <Image
                  src="/images/products/lx-wedge-mounts.png"
                  alt="LX Wedge Mount Floating Preview"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <div>
                <span className="text-[9px] font-mono text-industrial-cyan block uppercase">
                  PRECISION LEVELING
                </span>
                <p className="text-xs font-bold text-white">Latex &quot;Q&quot; Series VW</p>
                <p className="text-[11px] text-industrial-silver/80">Machine Tool Damping</p>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Engineering Focus */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-widest uppercase">
              Manufacturing &amp; Engineering Excellence
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight">
              ENGINEERING SOLUTIONS THAT <br />
              <span className="text-industrial-cyan drop-shadow-[0_0_20px_rgba(54,213,208,0.4)]">
                KEEP INDUSTRIES MOVING.
              </span>
            </h2>

            <p className="text-industrial-silver/90 text-sm sm:text-base leading-relaxed">
              V Tech Engineering manufactures high-performance anti-vibration mounts designed to protect sensitive equipment and enhance operational efficiency across a wide range of industries. Our products deliver superior vibration isolation, extending the lifespan of critical systems.
            </p>

            <p className="text-industrial-silver/80 text-sm leading-relaxed">
              The company provides solutions for industrial machinery, automotive applications, marine equipment, generators, HVAC systems, precision instruments, and other vibration-sensitive machinery.
            </p>

            {/* Capabilities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {capabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="p-4 rounded-lg bg-industrial-dark/60 border border-industrial-teal/40 hover:border-industrial-cyan/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <Icon className="w-4 h-4 text-industrial-cyan" />
                      <h4 className="text-sm font-bold text-white">{cap.title}</h4>
                    </div>
                    <p className="text-xs text-industrial-silver/80 leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-industrial-cyan text-industrial-dark font-bold text-sm tracking-wide hover:bg-industrial-softMint hover:shadow-cyan-glow transition-all group"
              >
                <span>DISCOVER OUR CAPABILITIES</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
