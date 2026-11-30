"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";

export default function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const product = searchParams.get("product") || "";
  const type = searchParams.get("type") || "General Enquiry";

  return (
    <EnquiryForm
      initialProduct={product}
      initialType={type}
      title="Send a Technical Enquiry or Quote Request"
      subtitle="Complete the form below to reach our Coimbatore factory office directly. You can choose to submit via email or dispatch directly via WhatsApp."
    />
  );
}
