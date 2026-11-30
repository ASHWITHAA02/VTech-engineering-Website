"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, Phone, Mail, ArrowRight, ShieldCheck, ChevronRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Industries", href: "/industries" },
    { name: "Custom Solutions", href: "/custom-solutions" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top Engineering Micro-Bar */}
      <div className="hidden lg:block bg-industrial-dark/95 border-b border-industrial-teal/40 text-xs text-industrial-silver font-mono py-1.5 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-industrial-cyan">
              <span className="w-1.5 h-1.5 rounded-full bg-industrial-cyan animate-pulse" />
              V TECH ENGINEERING | YOUR VIBRATION SOLUTION EXPERT
            </span>
            <span className="text-industrial-silver/60">•</span>
            <span className="text-industrial-silver/80">Coimbatore – 641017, Tamil Nadu</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="tel:9940888935"
              className="flex items-center gap-1.5 hover:text-industrial-cyan transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-industrial-cyan" />
              <span>+91 9940888935</span>
            </a>
            <a
              href="mailto:vtechengg24@gmail.com"
              className="flex items-center gap-1.5 hover:text-industrial-cyan transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-industrial-cyan" />
              <span>vtechengg24@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-industrial-dark/90 backdrop-blur-xl border-b border-industrial-cardBorder shadow-glass py-3"
            : "bg-industrial-dark/40 backdrop-blur-md border-b border-white/5 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-industrial-teal/40 border border-industrial-cyan/30 flex items-center justify-center p-1.5 group-hover:border-industrial-cyan transition-colors">
              <Image
                src="/images/logo/vt-icon.svg"
                alt="V Tech Engineering Logo"
                width={40}
                height={40}
                className="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(54,213,208,0.4)]"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-industrial-white transition-colors">
                  V TECH
                </span>
                <span className="font-medium text-xs sm:text-sm tracking-wider text-industrial-cyan">
                  ENGINEERING
                </span>
              </div>
              <span className="text-[9px] font-mono tracking-widest text-industrial-silver/70 hidden sm:block">
                YOUR VIBRATION SOLUTION EXPERT
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-all duration-200 rounded-md ${
                    isActive
                      ? "text-industrial-cyan bg-industrial-teal/30"
                      : "text-industrial-silver hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-industrial-cyan shadow-[0_0_8px_#36D5D0]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact?type=quote"
              className="relative inline-flex items-center justify-center px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide text-industrial-dark bg-industrial-cyan rounded-md overflow-hidden transition-all duration-300 hover:bg-industrial-softMint hover:shadow-cyan-glow group"
            >
              <span className="relative z-10 flex items-center gap-1.5 font-bold">
                GET A QUOTE
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 text-industrial-silver hover:text-industrial-cyan focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileOpen && (
        <div className="fixed inset-0 top-[65px] z-40 bg-industrial-dark/95 backdrop-blur-2xl border-b border-industrial-cardBorder md:hidden flex flex-col justify-between p-6 overflow-y-auto animate-fadeIn">
          <div className="flex flex-col gap-2">
            <div className="text-[11px] font-mono tracking-widest text-industrial-cyan mb-2">
              NAVIGATION MENU
            </div>
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center justify-between px-4 py-3 text-base font-semibold rounded-lg transition-colors ${
                    isActive
                      ? "text-industrial-cyan bg-industrial-teal/40 border border-industrial-cyan/30"
                      : "text-industrial-silver hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-industrial-cyan/70" />
                </Link>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-industrial-teal/40 flex flex-col gap-4">
            <div className="text-xs text-industrial-silver/80 space-y-2">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-industrial-cyan" />
                <a href="tel:9940888935" className="hover:text-industrial-cyan">9940888935</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-industrial-cyan" />
                <a href="mailto:vtechengg24@gmail.com" className="hover:text-industrial-cyan">vtechengg24@gmail.com</a>
              </p>
            </div>

            <a
              href="https://wa.me/919940888935?text=Hello%20V%20Tech%20Engineering,%20I%20would%20like%20to%20enquire%20about%20your%20anti-vibration%20mounts."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-[#25D366] text-white font-semibold text-center rounded-lg flex items-center justify-center gap-2 shadow-lg hover:brightness-110 transition-all text-sm"
            >
              Chat on WhatsApp
            </a>

            <Link
              href="/contact?type=quote"
              className="w-full py-3 bg-industrial-cyan text-industrial-dark font-bold text-center rounded-lg hover:bg-industrial-softMint transition-all text-sm"
            >
              Request a Formal Quote
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
