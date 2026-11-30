"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

interface WhatsAppButtonProps {
  product?: string;
}

export default function WhatsAppButton({ product }: WhatsAppButtonProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  const defaultText = encodeURIComponent(
    `Hello V Tech Engineering,\nI am interested in your anti-vibration mounting products.${
      product ? `\nProduct: ${product}` : ""
    }\nPlease share further details and quotation.`
  );

  const whatsappUrl = `https://wa.me/919940888935?text=${defaultText}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Tooltip Badge */}
      {showTooltip && (
        <div className="relative bg-industrial-slate text-white text-xs font-medium py-2 px-3.5 rounded-lg border border-industrial-cyan/30 shadow-xl hidden sm:flex items-center gap-2 animate-fadeIn">
          <span>Chat directly on WhatsApp (9940888935)</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-industrial-silver hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="relative group w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
        aria-label="Contact V Tech Engineering on WhatsApp"
      >
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none" />
        
        {/* WhatsApp Icon */}
        <MessageCircle className="w-7 h-7 fill-white stroke-[#25D366] group-hover:rotate-12 transition-transform duration-300" />
      </a>
    </div>
  );
}
