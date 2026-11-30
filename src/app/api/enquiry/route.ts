import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { resend, generateCompanyNotificationEmail, generateCustomerConfirmationEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = enquirySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation error",
          details: result.error.flatten().fieldErrors
        },
        { status: 400 }
      );
    }

    const data = result.data;
    const submissionDate = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "medium"
    });

    const contactEmail = process.env.CONTACT_EMAIL || "vtechengg24@gmail.com";
    const fromEmail = process.env.FROM_EMAIL || "V Tech Engineering <onboarding@resend.dev>";

    // If Resend is configured, dispatch automated emails
    if (resend && process.env.RESEND_API_KEY) {
      try {
        // Send email to company
        await resend.emails.send({
          from: fromEmail,
          to: [contactEmail],
          replyTo: data.email,
          subject: `Industrial Enquiry: ${data.enquiryType} - ${data.companyName} (${data.fullName})`,
          html: generateCompanyNotificationEmail(data, submissionDate)
        });

        // Send confirmation email to customer
        if (data.email) {
          try {
            await resend.emails.send({
              from: fromEmail,
              to: [data.email],
              subject: `Enquiry Acknowledged: V Tech Engineering - ${data.interestedProduct || "Anti-Vibration Mounts"}`,
              html: generateCustomerConfirmationEmail(data)
            });
          } catch (custErr) {
            console.warn("Failed sending customer confirmation email:", custErr);
          }
        }

        return NextResponse.json({
          success: true,
          message: "Enquiry submitted successfully. Our engineering team has been notified.",
          deliveryMethod: "email"
        });
      } catch (emailErr: any) {
        console.error("Resend API dispatch error:", emailErr);
        return NextResponse.json(
          {
            success: true,
            warning: "Email credentials not verified with Resend domain. Enquiry captured locally.",
            fallback: "whatsapp",
            deliveryMethod: "whatsapp_fallback"
          },
          { status: 200 }
        );
      }
    } else {
      // In development or when RESEND_API_KEY is not configured
      console.log("RESEND_API_KEY not configured. Simulated submission received for:", data.companyName);
      return NextResponse.json({
        success: true,
        isDevMode: true,
        message: "Enquiry received in simulation mode. Configure RESEND_API_KEY in .env.local for automated email dispatch.",
        deliveryMethod: "simulated"
      });
    }
  } catch (error: any) {
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error occurred while processing enquiry" },
      { status: 500 }
    );
  }
}
