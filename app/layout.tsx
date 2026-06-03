import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFAB from "@/components/shared/WhatsAppFAB";

export const metadata: Metadata = {
  title: "Royal Kings Securities (RKS) | Professional Security Solutions India",
  description:
    "Royal Kings Securities — Providing trained security personnel, PSOs, bouncers, housekeeping staff, event security teams and facility management services across India. Trusted by 50+ corporate clients.",
  keywords:
    "security services India, security guards, PSO, event security, bouncers, housekeeping, facility management, Royal Kings Securities, RKS",
  openGraph: {
    title: "Royal Kings Securities | Professional Security Solutions You Can Trust",
    description:
      "Highly trained security personnel across India. Guards, PSOs, bouncers, event security and more.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-navy-950 text-white font-sans antialiased">
        <Navbar />
        <main className="page-enter">{children}</main>
        <Footer />
        <WhatsAppFAB />
      </body>
    </html>
  );
}
