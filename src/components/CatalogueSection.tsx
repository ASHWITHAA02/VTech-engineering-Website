import React from "react";
import Image from "next/image";
import { Download, ExternalLink, FileText, CheckCircle2 } from "lucide-react";

export default function CatalogueSection() {
  const catalogues = [
    {
      id: "complete-catalogue",
      title: "V Tech Engineering – Complete Product Catalogue",
      description: "Official comprehensive product technical guide featuring the full VT series & Latex \"Q\" anti-vibration mountings, isolation specs, and custom engineering options.",
      pages: "2 Pages (High-Res)",
      fileSize: "2.9 MB",
      pdfUrl: "/catalogues/v-tech-engineering-complete-product-catalogue.pdf",
      coverImage: "/images/catalogues/catalogue-cover-complete.png",
      seriesHighlighted: "V Tech Series (VT-SA, VT-GB, VT-B, VT-RH, VT-M, VT-A, VT-WM, VT-RB, VT-C, VT-G)",
    },
    {
      id: "latex-q-catalogue",
      title: "V Tech Engineering – Company and Latex Q Product Catalogue",
      description: "Specialized engineering catalog covering the Latex \"Q\" series vibration isolators: Series VW Wedge Mounts, High Frequency mobile mounts, Cushy Foot, Compac, and U-Shear isolators.",
      pages: "2 Pages (High-Res)",
      fileSize: "2.9 MB",
      pdfUrl: "/catalogues/v-tech-engineering-latex-q-catalogue.pdf",
      coverImage: "/images/catalogues/catalogue-cover-latex-q.png",
      seriesHighlighted: "Latex \"Q\" Series (LX Wedge, LX HF, LX CF, LX Compac, LX GL, LX U-Shear)",
    },
  ];

  return (
    <section id="catalogues" className="py-20 bg-industrial-dark relative overflow-hidden border-b border-industrial-teal/30">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-industrial-teal/20 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-industrial-cyan/10 rounded-full blur-[110px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-widest uppercase">
            Official Technical Documentation
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            DOWNLOAD OUR <br />
            <span className="text-industrial-cyan drop-shadow-[0_0_20px_rgba(54,213,208,0.4)]">
              ENGINEERING CATALOGUES.
            </span>
          </h2>

          <p className="text-industrial-silver/90 text-sm sm:text-base leading-relaxed">
            Access our authentic, official product catalogues directly without login. Review product specifications, mount dimensions, and engineering capabilities.
          </p>
        </div>

        {/* 2 Attractive PDF Preview Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {catalogues.map((cat) => (
            <div
              key={cat.id}
              className="group relative rounded-2xl p-6 sm:p-8 glass-panel glass-panel-hover border border-industrial-cardBorder hover:border-industrial-cyan/50 flex flex-col md:flex-row gap-6 items-stretch"
            >
              {/* PDF Cover Preview Thumbnail */}
              <div className="relative w-full md:w-48 h-64 md:h-auto shrink-0 rounded-xl overflow-hidden bg-industrial-dark border border-industrial-teal/50 group-hover:border-industrial-cyan/40 transition-colors shadow-2xl">
                <Image
                  src={cat.coverImage}
                  alt={cat.title}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-industrial-dark/80 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono text-white bg-industrial-dark/80 px-2 py-1 rounded border border-white/10">
                  <span>PDF DOC</span>
                  <span className="text-industrial-cyan font-bold">{cat.pages}</span>
                </div>
              </div>

              {/* PDF Content & Meta */}
              <div className="flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-industrial-cyan">
                    <FileText className="w-4 h-4" />
                    <span>AUTHENTIC CATALOGUE</span>
                    <span>•</span>
                    <span className="text-industrial-silver/70">{cat.fileSize}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-industrial-softMint transition-colors">
                    {cat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-industrial-silver/80 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="pt-1">
                    <span className="text-[10px] font-mono uppercase text-industrial-cyan block mb-1">
                      Featured Products
                    </span>
                    <p className="text-xs text-industrial-silver/90 font-medium">
                      {cat.seriesHighlighted}
                    </p>
                  </div>
                </div>

                {/* Download and View Buttons */}
                <div className="pt-4 border-t border-industrial-teal/40 flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={cat.pdfUrl}
                    download
                    className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-industrial-cyan text-industrial-dark text-xs font-bold uppercase tracking-wider hover:bg-industrial-softMint hover:shadow-cyan-glow transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </a>

                  <a
                    href={cat.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-industrial-teal/40 border border-industrial-teal/80 text-white text-xs font-bold uppercase tracking-wider hover:bg-industrial-teal hover:border-industrial-cyan/40 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Catalogue
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Notice */}
        <div className="mt-12 text-center text-xs font-mono text-industrial-silver/70">
          <p>
            * All PDF documents are stored locally in the project repository and are downloadable without authentication.
          </p>
        </div>

      </div>
    </section>
  );
}
