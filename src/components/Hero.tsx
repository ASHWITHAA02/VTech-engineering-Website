"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, ShieldCheck, Activity, Award, Sliders, ChevronDown } from "lucide-react";
import VibrationWave from "./VibrationWave";

// Dynamic client import for WebGL 3D Mount with fallback placeholder
const ThreeDHeroMount = dynamic(() => import("./ThreeDHeroMount"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[460px] md:h-[560px] lg:h-[640px] flex items-center justify-center">
      <div className="relative w-64 h-64 rounded-full border border-industrial-cyan/20 flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-industrial-cyan/30 animate-spin" />
        <span className="absolute text-xs font-mono text-industrial-cyan">INITIALIZING 3D ENGINE</span>
      </div>
    </div>
  ),
});

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-industrial-dark pt-8 pb-12 sm:pt-12 sm:pb-16">
      {/* Background Technical Grid and Ambient Glows */}
      <div className="absolute inset-0 bg-tech-grid opacity-70 pointer-events-none" />
      
      {/* Top Left Teal Radial Ambient Glow */}
      <div className="absolute top-10 left-0 w-[500px] h-[500px] bg-industrial-teal/30 rounded-full blur-[140px] pointer-events-none -z-10" />
      {/* Bottom Center Cyan Glow */}
      <div className="absolute bottom-10 right-1/4 w-[420px] h-[420px] bg-industrial-cyan/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Industrial Engineering Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
            
            {/* Engineering Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-wider w-fit shadow-cyan-glow">
              <span className="w-2 h-2 rounded-full bg-industrial-cyan animate-pulse" />
              <span>V TECH ENGINEERING | YOUR VIBRATION SOLUTION EXPERT</span>
            </div>

            {/* Main Visual Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.08]">
                ENGINEERED TO <br />
                <span className="text-metallic bg-clip-text text-transparent">
                  ELIMINATE
                </span>{" "}
                <span className="text-industrial-cyan drop-shadow-[0_0_24px_rgba(54,213,208,0.45)]">
                  VIBRATION.
                </span>
              </h1>
            </div>

            {/* Subheading */}
            <h2 className="text-lg sm:text-xl font-semibold text-industrial-softMint/90 tracking-normal max-w-2xl leading-relaxed">
              Advanced Anti-Vibration Mounting Solutions for Industrial Performance, Precision and Reliability.
            </h2>

            {/* Supporting Text */}
            <p className="text-sm sm:text-base text-industrial-silver/90 max-w-xl leading-relaxed font-normal">
              Protect your machinery, reduce unwanted vibration and enhance operational efficiency with precision-engineered anti-vibration mounting solutions from V Tech Engineering.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 text-sm font-bold tracking-wider text-industrial-dark bg-industrial-cyan rounded-md overflow-hidden transition-all duration-300 hover:bg-industrial-softMint hover:shadow-cyan-glow hover:scale-[1.02] group"
              >
                <span>EXPLORE OUR PRODUCTS</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1.5" />
              </Link>

              <Link
                href="/contact?type=quote"
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 text-sm font-bold tracking-wider text-white bg-industrial-teal/40 border border-industrial-cardBorder rounded-md transition-all duration-300 hover:bg-industrial-teal/80 hover:border-industrial-cyan/60 hover:text-industrial-cyan group"
              >
                <span>REQUEST A QUOTE</span>
              </Link>
            </div>

            {/* Quick Engineering Specification Metrics */}
            <div className="pt-6 border-t border-industrial-teal/40 grid grid-cols-3 gap-4 max-w-lg">
              <div className="space-y-1">
                <span className="text-xs font-mono text-industrial-cyan block">SERIES</span>
                <span className="text-sm sm:text-base font-bold text-white">V Tech &amp; Latex Q</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono text-industrial-cyan block">CUSTOMIZATION</span>
                <span className="text-sm sm:text-base font-bold text-white">100% Tailored</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono text-industrial-cyan block">APPLICATIONS</span>
                <span className="text-sm sm:text-base font-bold text-white">Heavy Industrial</span>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Centerpiece with Floating Elements */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Dynamic 3D Anti-Vibration Mount Model */}
            <ThreeDHeroMount />

            {/* Floating Engineering Badges */}
            <div className="absolute -bottom-4 sm:bottom-4 left-2 sm:left-4 z-20 glass-panel px-3 py-2 rounded-lg border border-industrial-cyan/30 text-xs font-mono text-white flex items-center gap-2.5 shadow-cyan-glow animate-float">
              <div className="w-7 h-7 rounded bg-industrial-cyan/20 flex items-center justify-center text-industrial-cyan">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-industrial-cyan">DYNAMIC DAMPING</p>
                <p className="text-[10px] text-industrial-silver">Tri-axial shock mitigation</p>
              </div>
            </div>

            <div className="absolute top-2 sm:top-6 right-2 sm:right-4 z-20 glass-panel px-3 py-2 rounded-lg border border-industrial-cyan/30 text-xs font-mono text-white flex items-center gap-2.5 shadow-cyan-glow animate-float-reverse">
              <div className="w-7 h-7 rounded bg-industrial-teal/50 flex items-center justify-center text-industrial-softMint">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-industrial-softMint">CUSTOM TUNED</p>
                <p className="text-[10px] text-industrial-silver">Load &amp; durometer matching</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Vibration Waveform Section Anchor */}
      <div className="w-full mt-6 z-10 border-t border-industrial-teal/30 bg-industrial-dark/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs font-mono text-industrial-silver/80">
            <span className="flex items-center gap-1.5 text-industrial-cyan">
              <span className="w-2 h-2 rounded-full bg-industrial-cyan animate-ping" />
              LIVE HARMONIC ANALYSIS
            </span>
            <span className="hidden sm:inline text-industrial-silver/50">|</span>
            <span className="hidden sm:inline">INPUT HARMONIC VS. ATTENUATED STABILIZED OUTPUT</span>
          </div>

          <div className="w-full md:w-1/2">
            <VibrationWave height={44} />
          </div>
        </div>
      </div>
    </section>
  );
}
