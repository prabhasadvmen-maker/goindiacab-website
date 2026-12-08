import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import { FloatingContact } from "@/src/components/common/FloatingContact";
import { BackToTop } from "@/src/components/common/BackToTop";
import { Chatbot } from "@/src/components/common/Chatbot";
import { NavProgress } from "@/src/components/common/NavProgress";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // brand colour for the mobile browser bar
  themeColor: "#4054B8",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.goindiacab.com"),
  title: "Book Cab & Taxi Services Across India | GoIndiaCab",
  description: "Book reliable one-way, round-trip, local and airport taxi services across India with GoIndiaCab. Best cab service in Delhi.",
  icons: {
    icon: "/Goindiacab favicon logo.jpeg",
  },
  verification: {
    google: "_C_mT0ZojV60op4hOr-Mu3Gq99sA90sFPBVEB9JNKK0",
  },
  openGraph: {
    title: "Book Cab & Taxi Services Across India | GoIndiaCab",
    description: "Book reliable one-way, round-trip, local and airport taxi services across India.",
    url: "https://www.goindiacab.com",
    siteName: "GoIndiaCab",
    images: [{ url: "https://www.goindiacab.com/wp-content/uploads/2025/07/Go-India-Logo.webp", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book Cab & Taxi Services Across India | GoIndiaCab",
    description: "Book reliable one-way, round-trip, local and airport taxi services across India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <NavProgress />
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <FloatingContact />
        <BackToTop />
        <Chatbot />
      </body>
    </html>
  );
}
