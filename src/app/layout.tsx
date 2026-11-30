import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://v-tech-engineering.vercel.app"),
  title: {
    default: "V TECH ENGINEERING | Anti-Vibration Mounts & Vibration Isolation Solutions",
    template: "%s | V Tech Engineering"
  },
  description: "Manufacturer of high-performance anti-vibration mounts and vibration isolation solutions designed to protect sensitive equipment and enhance operational efficiency across heavy industrial machinery, automotive, marine, generators, and HVAC systems.",
  keywords: [
    "anti-vibration mounts",
    "vibration isolation",
    "V Tech Engineering",
    "Latex Q mounts",
    "wedge mounts",
    "cushy foot mount",
    "compac machinery mounts",
    "generator mounts",
    "machine leveling mounts",
    "Coimbatore engineering manufacturer"
  ],
  authors: [{ name: "V Tech Engineering" }],
  creator: "V Tech Engineering",
  icons: {
    icon: "/images/logo/vt-icon.svg",
    apple: "/images/logo/vt-icon.svg"
  },
  openGraph: {
    title: "V TECH ENGINEERING – Eliminating Vibration, Enhancing Performance",
    description: "Manufacturer of high-performance anti-vibration mountings and isolation solutions. Custom engineering available.",
    url: "https://v-tech-engineering.vercel.app",
    siteName: "V Tech Engineering",
    locale: "en_IN",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-industrial-dark text-industrial-white font-sans antialiased selection:bg-industrial-cyan selection:text-industrial-dark">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
