import React, { Suspense } from "react";
import { Metadata } from "next";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ExternalLink,
  ShieldCheck,
  Building,
  Navigation
} from "lucide-react";
import ContactFormWrapper from "@/components/ContactFormWrapper";

export const metadata: Metadata = {
  title: "Contact Us | V Tech Engineering Coimbatore",
  description: "Contact V Tech Engineering in Coimbatore for anti-vibration mount quotes, technical consultations, custom dimensions, and bulk manufacturing inquiries.",
};

export default function ContactPage() {
  const contactDetails = {
    company: "V TECH ENGINEERING",
    tagline: "YOUR VIBRATION SOLUTION EXPERT",
    phone: "9940888935",
    phoneFormatted: "+91 99408 88935",
    email: "vtechengg24@gmail.com",
    addressLines: [
      "#73, 3rd Cross, TGK Nagar,",
      "Near Ananda Garden,",
      "Thoppampatti,",
      "Coimbatore – 641017.",
      "Tamil Nadu, India."
    ],
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=TGK+Nagar+Thoppampatti+Coimbatore+641017",
    whatsappUrl: "https://wa.me/919940888935?text=Hello%20V%20Tech%20Engineering%2C%20I%20am%20interested%20in%20your%20anti-vibration%20mounting%20solutions.%20Please%20share%20further%20details%20and%20quotation.",
  };

  return (
    <div className="flex flex-col bg-industrial-dark">
      {/* 1. Header Banner */}
      <section className="relative py-16 bg-industrial-slate overflow-hidden border-b border-industrial-teal/30">
        <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />
        <div className="absolute -top-24 right-10 w-96 h-96 bg-industrial-teal/20 rounded-full blur-[130px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-industrial-teal/40 border border-industrial-cyan/30 text-industrial-cyan text-xs font-mono tracking-widest uppercase">
              Factory &amp; Engineering Headquarters
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase leading-tight">
              CONNECT WITH OUR <br />
              <span className="text-industrial-cyan drop-shadow-[0_0_20px_rgba(54,213,208,0.4)]">
                VIBRATION SPECIALISTS.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-industrial-silver/90 leading-relaxed">
              Reach out directly to our manufacturing facility in Coimbatore for technical sizing, custom mould requirements, sample evaluation, or direct factory pricing.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Direct Contact Cards & Quick Connect */}
      <section className="py-12 border-b border-industrial-teal/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Phone Card */}
            <div className="glass-panel p-6 rounded-2xl border border-industrial-teal/40 hover:border-industrial-cyan/50 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-industrial-teal/60 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Direct Phone</h3>
                <p className="text-xs text-industrial-silver/80">
                  Speak directly with our technical support and manufacturing desk.
                </p>
                <div className="pt-1">
                  <span className="text-xl font-mono font-bold text-industrial-cyan">
                    {contactDetails.phoneFormatted}
                  </span>
                </div>
              </div>

              <a
                href={`tel:${contactDetails.phone}`}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-industrial-cyan text-industrial-dark font-bold text-xs uppercase tracking-wider hover:bg-industrial-softMint transition-all shadow-cyan-glow"
              >
                <Phone className="w-4 h-4" />
                <span>Call Factory Desk</span>
              </a>
            </div>

            {/* Email Card */}
            <div className="glass-panel p-6 rounded-2xl border border-industrial-teal/40 hover:border-industrial-cyan/50 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-industrial-teal/60 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Email Enquiries</h3>
                <p className="text-xs text-industrial-silver/80">
                  Send equipment datasheets, drawings, RFQs, and purchase orders.
                </p>
                <div className="pt-1">
                  <span className="text-base font-mono font-semibold text-industrial-softMint break-all">
                    {contactDetails.email}
                  </span>
                </div>
              </div>

              <a
                href={`mailto:${contactDetails.email}`}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-industrial-teal/60 border border-industrial-cardBorder text-white font-bold text-xs uppercase tracking-wider hover:border-industrial-cyan/60 hover:text-industrial-cyan transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Send Official Email</span>
              </a>
            </div>

            {/* WhatsApp Card */}
            <div className="glass-panel p-6 rounded-2xl border border-industrial-teal/40 hover:border-industrial-cyan/50 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Instant WhatsApp</h3>
                <p className="text-xs text-industrial-silver/80">
                  Quick technical inquiries, photo sharing of existing mounts, and instant quotes.
                </p>
                <div className="pt-1">
                  <span className="text-xl font-mono font-bold text-emerald-400">
                    {contactDetails.phoneFormatted}
                  </span>
                </div>
              </div>

              <a
                href={contactDetails.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-emerald-500 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Address & Form Layout */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Manufacturing Facility Info & Map */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-industrial-teal/30 border border-industrial-cyan/20 text-industrial-cyan text-xs font-mono uppercase">
                  Manufacturing Facility
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
                  V TECH ENGINEERING
                </h2>
                <p className="text-xs font-mono text-industrial-cyan uppercase tracking-widest">
                  YOUR VIBRATION SOLUTION EXPERT
                </p>
                <p className="text-sm text-industrial-silver/90 leading-relaxed">
                  Headquartered in the premier manufacturing and engineering industrial hub of Coimbatore, Tamil Nadu. Equipped for precision elastomer compounding, vulcanization, and custom anti-vibration mount fabrication.
                </p>
              </div>

              {/* Physical Address Block */}
              <div className="glass-panel p-6 rounded-2xl border border-industrial-teal/40 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-industrial-teal/50 border border-industrial-cyan/30 flex items-center justify-center text-industrial-cyan shrink-0 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Registered Address</h3>
                    <div className="text-xs text-industrial-silver space-y-0.5 leading-relaxed font-mono">
                      {contactDetails.addressLines.map((line, idx) => (
                        <p key={idx}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={contactDetails.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-industrial-teal/60 border border-industrial-cyan/40 text-industrial-cyan text-xs font-bold uppercase tracking-wider hover:bg-industrial-cyan hover:text-industrial-dark transition-all"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </div>
              </div>

              {/* Facility Hours & Response Times */}
              <div className="glass-panel p-6 rounded-2xl border border-industrial-teal/40 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-industrial-cyan/20 flex items-center justify-center text-industrial-cyan">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">Operations &amp; Enquiries</h4>
                    <p className="text-xs text-industrial-silver/80">Monday – Saturday: 9:00 AM – 7:00 PM IST</p>
                  </div>
                </div>
                <div className="text-xs text-industrial-silver/70 pt-2 border-t border-industrial-teal/30">
                  <span className="text-industrial-cyan font-bold">Rapid Response:</span> Technical queries sent via WhatsApp or the enquiry form receive engineering acknowledgement within 2 to 4 business hours.
                </div>
              </div>

              {/* Manufacturing Promise */}
              <div className="p-5 rounded-xl border border-industrial-cyan/20 bg-industrial-teal/20 space-y-2">
                <div className="flex items-center gap-2 text-industrial-cyan text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Quality Assured Manufacturing</span>
                </div>
                <p className="text-xs text-industrial-silver/80 leading-relaxed">
                  Every anti-vibration mount manufactured by V Tech Engineering undergoes rigorous dimensional verification, elastomer-to-metal bonding checks, and durometer inspection.
                </p>
              </div>

            </div>

            {/* Right: Technical Enquiry Form */}
            <div className="lg:col-span-7">
              <Suspense fallback={<div className="p-8 text-center text-industrial-cyan">Loading enquiry interface...</div>}>
                <ContactFormWrapper />
              </Suspense>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
