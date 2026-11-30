import { Resend } from "resend";
import { EnquiryFormData } from "./validation";

const resendApiKey = process.env.RESEND_API_KEY;
const contactEmail = process.env.CONTACT_EMAIL || "vtechengg24@gmail.com";
const fromEmail = process.env.FROM_EMAIL || "enquiry@vtechengg.com";

export const resend = resendApiKey ? new Resend(resendApiKey) : null;

export function generateCompanyNotificationEmail(data: EnquiryFormData, submissionDate: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Industrial Enquiry - V Tech Engineering</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #101719; color: #F5F7F6; margin: 0; padding: 24px;">
  <div style="max-width: 650px; margin: 0 auto; background-color: #152023; border: 1px solid #193B3A; border-radius: 8px; overflow: hidden;">
    <div style="background: linear-gradient(135deg, #193B3A 0%, #101719 100%); padding: 24px; border-bottom: 2px solid #36D5D0;">
      <h1 style="margin: 0; font-size: 20px; color: #36D5D0; letter-spacing: 1px;">V TECH ENGINEERING</h1>
      <p style="margin: 4px 0 0 0; font-size: 13px; color: #B9C5C5;">YOUR VIBRATION SOLUTION EXPERT | NEW WEBSITE ENQUIRY</p>
    </div>
    
    <div style="padding: 24px;">
      <div style="background-color: rgba(54, 213, 208, 0.08); border-left: 4px solid #36D5D0; padding: 12px 16px; margin-bottom: 24px; border-radius: 4px;">
        <p style="margin: 0; font-size: 15px; font-weight: 600; color: #36D5D0;">Enquiry Category: ${data.enquiryType}</p>
        <p style="margin: 4px 0 0 0; font-size: 13px; color: #B9C5C5;">Received: ${submissionDate}</p>
      </div>

      <h3 style="color: #F5F7F6; font-size: 16px; margin-top: 0; border-bottom: 1px solid #193B3A; padding-bottom: 8px;">Customer Information</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #B9C5C5; width: 35%;">Contact Name:</td>
          <td style="padding: 8px 0; color: #F5F7F6; font-weight: 600;">${data.fullName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #B9C5C5;">Company / Organization:</td>
          <td style="padding: 8px 0; color: #F5F7F6; font-weight: 600;">${data.companyName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #B9C5C5;">Email Address:</td>
          <td style="padding: 8px 0; color: #36D5D0;"><a href="mailto:${data.email}" style="color: #36D5D0; text-decoration: none;">${data.email}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #B9C5C5;">Phone Number:</td>
          <td style="padding: 8px 0; color: #F5F7F6;"><a href="tel:${data.phone}" style="color: #F5F7F6; text-decoration: none;">${data.phone}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #B9C5C5;">Country / Region:</td>
          <td style="padding: 8px 0; color: #F5F7F6;">${data.country}</td>
        </tr>
      </table>

      <h3 style="color: #F5F7F6; font-size: 16px; border-bottom: 1px solid #193B3A; padding-bottom: 8px;">Product & Application Details</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #B9C5C5; width: 35%;">Interested Product / Series:</td>
          <td style="padding: 8px 0; color: #36D5D0; font-weight: 600;">${data.interestedProduct || "General Inquiry / Not Specified"}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #B9C5C5;">Estimated Quantity:</td>
          <td style="padding: 8px 0; color: #F5F7F6;">${data.estimatedQuantity || "Not Specified"}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #B9C5C5;">Application / Machinery:</td>
          <td style="padding: 8px 0; color: #F5F7F6;">${data.applicationDetails || "Not Specified"}</td>
        </tr>
      </table>

      <h3 style="color: #F5F7F6; font-size: 16px; border-bottom: 1px solid #193B3A; padding-bottom: 8px;">Customer Requirements</h3>
      <div style="background-color: #101719; border: 1px solid #193B3A; border-radius: 6px; padding: 16px; color: #F5F7F6; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${data.additionalRequirements}</div>

      <div style="margin-top: 28px; text-align: center;">
        <a href="https://wa.me/919940888935?text=${encodeURIComponent(`Replying to enquiry from ${data.fullName} (${data.companyName}) for ${data.interestedProduct || "anti-vibration mounts"}`)}" style="display: inline-block; background-color: #25D366; color: #ffffff; padding: 12px 24px; border-radius: 6px; font-weight: 600; text-decoration: none; margin-right: 12px; font-size: 14px;">Respond via WhatsApp</a>
        <a href="mailto:${data.email}?subject=RE: V Tech Engineering Enquiry - ${data.interestedProduct || data.enquiryType}" style="display: inline-block; background-color: #36D5D0; color: #101719; padding: 12px 24px; border-radius: 6px; font-weight: 600; text-decoration: none; font-size: 14px;">Reply via Email</a>
      </div>
    </div>

    <div style="background-color: #101719; border-top: 1px solid #193B3A; padding: 16px 24px; text-align: center; font-size: 12px; color: #6A7B7B;">
      <p style="margin: 0;">V TECH ENGINEERING • Coimbatore – 641017, Tamil Nadu, India • Phone: 9940888935</p>
    </div>
  </div>
</body>
</html>
`;
}

export function generateCustomerConfirmationEmail(data: EnquiryFormData): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Thank You for Contacting V Tech Engineering</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #101719; color: #F5F7F6; margin: 0; padding: 24px;">
  <div style="max-width: 650px; margin: 0 auto; background-color: #152023; border: 1px solid #193B3A; border-radius: 8px; overflow: hidden;">
    <div style="background: linear-gradient(135deg, #193B3A 0%, #101719 100%); padding: 28px; border-bottom: 2px solid #36D5D0;">
      <h1 style="margin: 0; font-size: 22px; color: #36D5D0;">V TECH ENGINEERING</h1>
      <p style="margin: 6px 0 0 0; font-size: 14px; color: #B9C5C5;">YOUR VIBRATION SOLUTION EXPERT</p>
    </div>
    
    <div style="padding: 28px;">
      <h2 style="color: #F5F7F6; font-size: 18px; margin-top: 0;">Dear ${data.fullName},</h2>
      <p style="color: #B9C5C5; font-size: 14px; line-height: 1.6;">
        Thank you for your enquiry regarding our high-performance anti-vibration mountings and isolation solutions. We have safely received your specifications and our engineering technical team has been notified.
      </p>

      <div style="background-color: rgba(54, 213, 208, 0.08); border-left: 4px solid #36D5D0; padding: 16px; margin: 24px 0; border-radius: 4px;">
        <h4 style="margin: 0 0 8px 0; color: #36D5D0; font-size: 14px;">Summary of Your Request:</h4>
        <p style="margin: 4px 0; font-size: 13px; color: #F5F7F6;"><strong>Enquiry Type:</strong> ${data.enquiryType}</p>
        ${data.interestedProduct ? `<p style="margin: 4px 0; font-size: 13px; color: #F5F7F6;"><strong>Interested Product:</strong> ${data.interestedProduct}</p>` : ""}
        ${data.estimatedQuantity ? `<p style="margin: 4px 0; font-size: 13px; color: #F5F7F6;"><strong>Estimated Quantity:</strong> ${data.estimatedQuantity}</p>` : ""}
      </div>

      <p style="color: #B9C5C5; font-size: 14px; line-height: 1.6;">
        Our technical sales team will review your application requirements (including dynamic load, damping characteristics, and environmental criteria) and contact you shortly with formal quotations, technical datasheets, or CAD drawings.
      </p>

      <p style="color: #B9C5C5; font-size: 14px; line-height: 1.6;">
        For urgent technical consultations or direct discussion, feel free to reach our engineering desk directly via WhatsApp or phone at <strong>+91 9940888935</strong>.
      </p>

      <div style="margin-top: 32px; border-top: 1px solid #193B3A; padding-top: 20px;">
        <p style="margin: 0; font-size: 13px; font-weight: 600; color: #F5F7F6;">V TECH ENGINEERING</p>
        <p style="margin: 4px 0; font-size: 12px; color: #B9C5C5;">#73, 3rd Cross, TGK Nagar, Near Ananda Garden, Thoppampatti, Coimbatore – 641017, Tamil Nadu, India</p>
        <p style="margin: 4px 0; font-size: 12px; color: #36D5D0;">Email: vtechengg24@gmail.com | Phone: +91 9940888935</p>
      </div>
    </div>
  </div>
</body>
</html>
`;
}
