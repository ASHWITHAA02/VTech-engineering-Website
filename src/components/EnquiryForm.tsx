"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Send,
  MessageCircle,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Building,
  User,
  Mail,
  Phone,
  Globe,
  Layers,
  FileText,
  Sliders,
  Hash
} from "lucide-react";
import { enquirySchema, EnquiryFormData, ENQUIRY_TYPES } from "@/lib/validation";
import { formatWhatsAppMessage } from "@/lib/utils";
import { PRODUCTS } from "@/data/products";

interface EnquiryFormProps {
  initialProduct?: string;
  initialType?: string;
  title?: string;
  subtitle?: string;
}

export default function EnquiryForm({
  initialProduct = "",
  initialType = "Product Enquiry",
  title = "Request Technical Proposal & Quotation",
  subtitle = "Our engineering team reviews your dynamic specifications and delivers tailored isolation recommendations."
}: EnquiryFormProps) {
  const [activeMethod, setActiveMethod] = useState<"email" | "whatsapp">("email");
  const [submissionStatus, setSubmissionStatus] = useState<{
    state: "idle" | "submitting" | "success" | "warning" | "error";
    message: string;
    whatsappUrl?: string;
  }>({ state: "idle", message: "" });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      country: "India",
      enquiryType: (ENQUIRY_TYPES.includes(initialType as any) ? initialType : "Product Enquiry") as any,
      interestedProduct: initialProduct,
      estimatedQuantity: "",
      applicationDetails: "",
      additionalRequirements: ""
    }
  });

  // Keep form updated when initialProduct changes via query string or props
  useEffect(() => {
    if (initialProduct) {
      setValue("interestedProduct", initialProduct);
    }
    if (initialType && ENQUIRY_TYPES.includes(initialType as any)) {
      setValue("enquiryType", initialType as any);
    }
  }, [initialProduct, initialType, setValue]);

  const watchedValues = watch();

  // Handle Email Submission
  const onEmailSubmit = async (data: EnquiryFormData) => {
    setSubmissionStatus({ state: "submitting", message: "Connecting to V Tech engineering servers..." });

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        if (resData.isDevMode) {
          // Explicit message about dev mode so user knows no fake email was sent
          setSubmissionStatus({
            state: "warning",
            message: "Enquiry recorded in simulation mode. RESEND_API_KEY environment variable is not yet configured on this deployment. Please click below to send your enquiry directly to our engineers via WhatsApp.",
            whatsappUrl: `https://wa.me/919940888935?text=${formatWhatsAppMessage({
              product: data.interestedProduct,
              companyName: data.companyName,
              enquiryType: data.enquiryType,
              requirement: data.additionalRequirements,
              name: data.fullName
            })}`
          });
        } else if (resData.warning) {
          setSubmissionStatus({
            state: "warning",
            message: "Your enquiry was saved, but the email server is in test domain mode. Click below to confirm via WhatsApp.",
            whatsappUrl: `https://wa.me/919940888935?text=${formatWhatsAppMessage({
              product: data.interestedProduct,
              companyName: data.companyName,
              enquiryType: data.enquiryType,
              requirement: data.additionalRequirements,
              name: data.fullName
            })}`
          });
        } else {
          setSubmissionStatus({
            state: "success",
            message: "Your enquiry has been successfully transmitted to vtechengg24@gmail.com. A confirmation email has also been sent to your address."
          });
        }
      } else {
        setSubmissionStatus({
          state: "error",
          message: resData.error || "Failed to submit enquiry. Please use our direct WhatsApp channel.",
          whatsappUrl: `https://wa.me/919940888935?text=${formatWhatsAppMessage({
            product: data.interestedProduct,
            companyName: data.companyName,
            enquiryType: data.enquiryType,
            requirement: data.additionalRequirements,
            name: data.fullName
          })}`
        });
      }
    } catch (err: any) {
      setSubmissionStatus({
        state: "error",
        message: "Network error occurred while contacting the server. You can instantly reach us via WhatsApp.",
        whatsappUrl: `https://wa.me/919940888935?text=${formatWhatsAppMessage({
          product: data.interestedProduct,
          companyName: data.companyName,
          enquiryType: data.enquiryType,
          requirement: data.additionalRequirements,
          name: data.fullName
        })}`
      });
    }
  };

  // Handle Direct WhatsApp Dispatch
  const handleWhatsAppDispatch = () => {
    const text = formatWhatsAppMessage({
      product: watchedValues.interestedProduct,
      companyName: watchedValues.companyName,
      enquiryType: watchedValues.enquiryType,
      requirement: watchedValues.additionalRequirements,
      name: watchedValues.fullName
    });
    window.open(`https://wa.me/919940888935?text=${text}`, "_blank");
  };

  return (
    <div className="relative rounded-2xl glass-panel border border-industrial-cardBorder overflow-hidden shadow-2xl p-6 sm:p-10">
      
      {/* Form Header */}
      <div className="border-b border-industrial-teal/40 pb-6 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-industrial-teal/40 text-industrial-cyan text-xs font-mono tracking-widest uppercase mb-3">
          DIRECT FACTORY INQUIRY
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-industrial-silver/80 mt-2 leading-relaxed">
          {subtitle}
        </p>

        {/* Communication Method Toggle */}
        <div className="mt-6 flex items-center gap-3 p-1 rounded-lg bg-industrial-dark/80 border border-industrial-teal/40 max-w-md">
          <button
            type="button"
            onClick={() => setActiveMethod("email")}
            className={`flex-1 py-2 px-3 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeMethod === "email"
                ? "bg-industrial-cyan text-industrial-dark shadow-cyan-glow"
                : "text-industrial-silver hover:text-white"
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            Email Enquiry
          </button>

          <button
            type="button"
            onClick={() => setActiveMethod("whatsapp")}
            className={`flex-1 py-2 px-3 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeMethod === "whatsapp"
                ? "bg-[#25D366] text-white shadow-lg"
                : "text-industrial-silver hover:text-white"
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp Direct
          </button>
        </div>
      </div>

      {/* Submission Feedback Alert */}
      {submissionStatus.state === "success" && (
        <div className="mb-6 p-4 rounded-xl bg-industrial-teal/40 border border-industrial-cyan text-white space-y-2">
          <div className="flex items-center gap-2 text-industrial-cyan font-bold text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            Enquiry Dispatched Successfully
          </div>
          <p className="text-xs text-industrial-silver/90">{submissionStatus.message}</p>
        </div>
      )}

      {submissionStatus.state === "warning" && (
        <div className="mb-6 p-4 rounded-xl bg-amber-950/40 border border-amber-500/60 text-white space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            Verification Notice
          </div>
          <p className="text-xs text-industrial-silver/90 leading-relaxed">
            {submissionStatus.message}
          </p>
          {submissionStatus.whatsappUrl && (
            <a
              href={submissionStatus.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#25D366] text-white font-bold text-xs hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Send Direct via WhatsApp Now
            </a>
          )}
        </div>
      )}

      {submissionStatus.state === "error" && (
        <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-500/60 text-white space-y-3">
          <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            Submission Error
          </div>
          <p className="text-xs text-industrial-silver/90">{submissionStatus.message}</p>
          {submissionStatus.whatsappUrl && (
            <a
              href={submissionStatus.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#25D366] text-white font-bold text-xs"
            >
              <MessageCircle className="w-4 h-4" />
              Submit via WhatsApp Instead
            </a>
          )}
        </div>
      )}

      {/* Main Form Fields */}
      <form onSubmit={handleSubmit(onEmailSubmit)} className="space-y-6">
        
        {/* Row 1: Full Name & Company Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-industrial-silver/90 mb-1.5">
              Full Name <span className="text-industrial-cyan">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-industrial-silver/50" />
              <input
                type="text"
                {...register("fullName")}
                placeholder="e.g. Rajesh Kumar"
                className="w-full pl-10 pr-4 py-2.5 bg-industrial-dark/80 border border-industrial-teal/60 rounded-lg text-sm text-white placeholder-industrial-silver/40 focus:outline-none focus:border-industrial-cyan transition-colors"
              />
            </div>
            {errors.fullName && (
              <span className="text-[11px] text-red-400 mt-1 block">
                {errors.fullName.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-industrial-silver/90 mb-1.5">
              Company Name <span className="text-industrial-cyan">*</span>
            </label>
            <div className="relative">
              <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-industrial-silver/50" />
              <input
                type="text"
                {...register("companyName")}
                placeholder="e.g. Precision Machine Works Ltd."
                className="w-full pl-10 pr-4 py-2.5 bg-industrial-dark/80 border border-industrial-teal/60 rounded-lg text-sm text-white placeholder-industrial-silver/40 focus:outline-none focus:border-industrial-cyan transition-colors"
              />
            </div>
            {errors.companyName && (
              <span className="text-[11px] text-red-400 mt-1 block">
                {errors.companyName.message}
              </span>
            )}
          </div>
        </div>

        {/* Row 2: Email, Phone & Country */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-industrial-silver/90 mb-1.5">
              Email Address <span className="text-industrial-cyan">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-industrial-silver/50" />
              <input
                type="email"
                {...register("email")}
                placeholder="contact@company.com"
                className="w-full pl-10 pr-4 py-2.5 bg-industrial-dark/80 border border-industrial-teal/60 rounded-lg text-sm text-white placeholder-industrial-silver/40 focus:outline-none focus:border-industrial-cyan transition-colors"
              />
            </div>
            {errors.email && (
              <span className="text-[11px] text-red-400 mt-1 block">
                {errors.email.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-industrial-silver/90 mb-1.5">
              Phone Number <span className="text-industrial-cyan">*</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-industrial-silver/50" />
              <input
                type="tel"
                {...register("phone")}
                placeholder="+91 9876543210"
                className="w-full pl-10 pr-4 py-2.5 bg-industrial-dark/80 border border-industrial-teal/60 rounded-lg text-sm text-white placeholder-industrial-silver/40 focus:outline-none focus:border-industrial-cyan transition-colors"
              />
            </div>
            {errors.phone && (
              <span className="text-[11px] text-red-400 mt-1 block">
                {errors.phone.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-industrial-silver/90 mb-1.5">
              Country <span className="text-industrial-cyan">*</span>
            </label>
            <div className="relative">
              <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-industrial-silver/50" />
              <input
                type="text"
                {...register("country")}
                placeholder="India / UAE / Germany"
                className="w-full pl-10 pr-4 py-2.5 bg-industrial-dark/80 border border-industrial-teal/60 rounded-lg text-sm text-white placeholder-industrial-silver/40 focus:outline-none focus:border-industrial-cyan transition-colors"
              />
            </div>
            {errors.country && (
              <span className="text-[11px] text-red-400 mt-1 block">
                {errors.country.message}
              </span>
            )}
          </div>
        </div>

        {/* Row 3: Enquiry Type & Interested Product */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-industrial-silver/90 mb-1.5">
              Enquiry Type <span className="text-industrial-cyan">*</span>
            </label>
            <select
              {...register("enquiryType")}
              className="w-full px-4 py-2.5 bg-industrial-dark/80 border border-industrial-teal/60 rounded-lg text-sm text-white focus:outline-none focus:border-industrial-cyan transition-colors"
            >
              {ENQUIRY_TYPES.map((t) => (
                <option key={t} value={t} className="bg-industrial-dark text-white">
                  {t}
                </option>
              ))}
            </select>
            {errors.enquiryType && (
              <span className="text-[11px] text-red-400 mt-1 block">
                {errors.enquiryType.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-industrial-silver/90 mb-1.5">
              Interested Product / Series
            </label>
            <select
              {...register("interestedProduct")}
              className="w-full px-4 py-2.5 bg-industrial-dark/80 border border-industrial-teal/60 rounded-lg text-sm text-white focus:outline-none focus:border-industrial-cyan transition-colors"
            >
              <option value="" className="bg-industrial-dark text-white">
                -- Select Product or General Solution --
              </option>
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.series} className="bg-industrial-dark text-white">
                  {p.series} - {p.family}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 4: Estimated Quantity & Machinery Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-industrial-silver/90 mb-1.5">
              Estimated Quantity
            </label>
            <div className="relative">
              <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-industrial-silver/50" />
              <input
                type="text"
                {...register("estimatedQuantity")}
                placeholder="e.g. 20 Units / Monthly Production Batch"
                className="w-full pl-10 pr-4 py-2.5 bg-industrial-dark/80 border border-industrial-teal/60 rounded-lg text-sm text-white placeholder-industrial-silver/40 focus:outline-none focus:border-industrial-cyan transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-industrial-silver/90 mb-1.5">
              Application / Machinery Details
            </label>
            <div className="relative">
              <Sliders className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-industrial-silver/50" />
              <input
                type="text"
                {...register("applicationDetails")}
                placeholder="e.g. 500 kVA Diesel Generator, 1500 RPM"
                className="w-full pl-10 pr-4 py-2.5 bg-industrial-dark/80 border border-industrial-teal/60 rounded-lg text-sm text-white placeholder-industrial-silver/40 focus:outline-none focus:border-industrial-cyan transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Row 5: Additional Requirements */}
        <div>
          <label className="block text-xs font-mono uppercase text-industrial-silver/90 mb-1.5">
            Technical Requirements &amp; Operating Conditions <span className="text-industrial-cyan">*</span>
          </label>
          <textarea
            rows={4}
            {...register("additionalRequirements")}
            placeholder="Please specify total machine weight, operating frequency/RPM, environmental constraints (oil, outdoor, temperature), target deflection, or existing mounting issues..."
            className="w-full p-4 bg-industrial-dark/80 border border-industrial-teal/60 rounded-lg text-sm text-white placeholder-industrial-silver/40 focus:outline-none focus:border-industrial-cyan transition-colors resize-y"
          />
          {errors.additionalRequirements && (
            <span className="text-[11px] text-red-400 mt-1 block">
              {errors.additionalRequirements.message}
            </span>
          )}
        </div>

        {/* Submit Actions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-industrial-teal/40">
          <div className="text-xs text-industrial-silver/70">
            Direct Phone: <span className="text-white font-mono font-bold">9940888935</span> | Email: <span className="text-white font-mono">vtechengg24@gmail.com</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {activeMethod === "email" ? (
              <button
                type="submit"
                disabled={submissionStatus.state === "submitting"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-industrial-cyan text-industrial-dark font-bold text-xs uppercase tracking-wider hover:bg-industrial-softMint hover:shadow-cyan-glow transition-all disabled:opacity-50"
              >
                {submissionStatus.state === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Transmitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Formal Enquiry
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleWhatsAppDispatch}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Open WhatsApp with Details
              </button>
            )}
          </div>
        </div>

      </form>
    </div>
  );
}
