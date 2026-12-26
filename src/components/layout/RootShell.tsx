import type { Metadata, Viewport } from "next";
import "@/src/app/globals.css";
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import { FloatingContact } from "@/src/components/common/FloatingContact";
import { BackToTop } from "@/src/components/common/BackToTop";
import { NavProgress } from "@/src/components/common/NavProgress";
import { Analytics } from "@/src/components/common/Analytics";

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // brand colour for the mobile browser bar
  themeColor: "#4054B8",
};

export const rootMetadata: Metadata = {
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
    images: [{ url: "https://www.goindiacab.com/goindiacab-logo-wide.png" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book Cab & Taxi Services Across India | GoIndiaCab",
    description: "Book reliable one-way, round-trip, local and airport taxi services across India.",
  },
};

/** The <html> document shared by every root layout; only the language and text direction differ. */
export function RootShell({ lang = "en", dir = "ltr", children }: Readonly<{ lang?: string; dir?: "ltr" | "rtl"; children: React.ReactNode }>) {
  return (
    <html lang={lang} dir={dir}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <NavProgress />
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <FloatingContact />
        <BackToTop />
        <Analytics />
      </body>
    </html>
  );
}
