import React from "react";
import { Waves, VolumeX, ShieldAlert, Target } from "lucide-react";

export default function EngineeringStability() {
  const cards = [
    {
      title: "Vibration Isolation",
      subtitle: "DYNAMIC DEFLECTION",
      description: "Reducing the transmission of unwanted vibration.",
      detail: "Specially formulated elastomers absorb dynamic forces, preventing harmonic resonance from transferring between equipment and building foundations.",
      icon: Waves,
      accentColor: "#36D5D0",
    },
    {
      title: "Noise Reduction",
      subtitle: "ACOUSTIC DAMPING",
      description: "Helping create quieter and more stable operating environments.",
      detail: "Interrupts structural sound transmission paths and eliminates mechanical rattle, significantly reducing ambient decibel levels across work floors.",
      icon: VolumeX,
      accentColor: "#A5E8D5",
    },
    {
      title: "Equipment Protection",
      subtitle: "LIFESPAN EXTENSION",
      description: "Helping reduce vibration-related wear and tear.",
      detail: "Cushions shock impacts, protects critical bearings, seals, and welded machine frames from premature stress fatigue and catastrophic failure.",
      icon: ShieldAlert,
      accentColor: "#B9C5C5",
    },
    {
      title: "Precision Performance",
      subtitle: "OPERATIONAL ACCURACY",
      description: "Supporting stable operation and equipment accuracy.",
      detail: "Eliminates external ambient tremors and internal tool chatter, maintaining tight machining tolerances, optical alignment, and measurement integrity.",
      icon: Target,
      accentColor: "#36D5D0",
    },
  ];

  return (
    <section className="py-20 bg-industrial-dark relative overflow-hidden border-b border-industrial-teal/30">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-industrial-teal/20 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-industrial-cyan/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-widest uppercase">
            Core Engineering Principles
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            ENGINEERING STABILITY. <br />
            <span className="text-industrial-cyan drop-shadow-[0_0_20px_rgba(54,213,208,0.4)]">
              ENHANCING PERFORMANCE.
            </span>
          </h2>

          <p className="text-industrial-silver/90 text-sm sm:text-base leading-relaxed">
            Our anti-vibration mountings are engineered to address the critical physical challenges of modern industrial equipment, delivering comprehensive vibration, shock, and acoustic mitigation.
          </p>
        </div>

        {/* 4 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group relative rounded-xl p-6 sm:p-7 glass-panel glass-panel-hover flex flex-col justify-between overflow-hidden"
              >
                {/* Top Corner Technical Index */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-lg bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan group-hover:scale-110 group-hover:bg-industrial-cyan group-hover:text-industrial-dark transition-all duration-300 shadow-cyan-glow">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono text-industrial-silver/40 group-hover:text-industrial-cyan transition-colors">
                    0{index + 1}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono tracking-wider text-industrial-cyan/80 block uppercase">
                    {card.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-industrial-softMint transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm font-medium text-industrial-softMint/90 leading-snug">
                    {card.description}
                  </p>
                  <p className="text-xs text-industrial-silver/70 leading-relaxed pt-1">
                    {card.detail}
                  </p>
                </div>

                {/* Subtle bottom glowing active line */}
                <div className="mt-6 pt-4 border-t border-industrial-teal/40 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-industrial-silver/60">V TECH CERTIFIED</span>
                  <div className="w-2 h-2 rounded-full bg-industrial-cyan/40 group-hover:bg-industrial-cyan group-hover:shadow-cyan-glow transition-all" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
