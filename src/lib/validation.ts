import { z } from "zod";

export const ENQUIRY_TYPES = [
  "Product Enquiry",
  "Bulk Order",
  "Custom Manufacturing",
  "Technical Information",
  "Distributor Enquiry",
  "General Enquiry"
] as const;

export const enquirySchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number with country/area code"),
  country: z.string().min(2, "Please enter your country"),
  enquiryType: z.enum(ENQUIRY_TYPES, {
    errorMap: () => ({ message: "Please select an enquiry category" })
  }),
  interestedProduct: z.string().optional(),
  estimatedQuantity: z.string().optional(),
  applicationDetails: z.string().optional(),
  additionalRequirements: z.string().min(5, "Please provide some details regarding your requirement or machinery")
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;
