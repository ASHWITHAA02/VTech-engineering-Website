import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatWhatsAppMessage(details: {
  product?: string;
  companyName?: string;
  enquiryType?: string;
  requirement?: string;
  name?: string;
}) {
  const parts: string[] = [
    "Hello V Tech Engineering,",
    "I am interested in your anti-vibration mounting products."
  ];

  if (details.product) {
    parts.push(`Product: ${details.product}`);
  }
  if (details.companyName) {
    parts.push(`Company: ${details.companyName}`);
  }
  if (details.enquiryType) {
    parts.push(`Enquiry Type: ${details.enquiryType}`);
  }
  if (details.requirement) {
    parts.push(`Requirement: ${details.requirement}`);
  }
  if (details.name) {
    parts.push(`Name: ${details.name}`);
  }

  parts.push("Please share further details and quotation.");
  return encodeURIComponent(parts.join("\n"));
}
