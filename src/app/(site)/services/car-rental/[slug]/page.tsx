import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KNOWN_PLACES } from "@/src/lib/knownPlaces";
import Image from "next/image";
import { Container } from "@/src/components/common/Container";
import { BookingForm } from "@/src/components/booking/BookingForm";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";
import { DelhiClusterLinks } from "@/src/components/delhi/DelhiClusterPage";

// No pages are built ahead of time; each one is rendered on its first visit
// and then served from the cache instead of being re-rendered on every request.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!KNOWN_PLACES.has(slug)) return {};
  const place = slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  const title = `Car Rental in ${place} | Go India Cab`;
  const description = `Book car rental in ${place} with Go India Cab. Choose your car, see the fare before you confirm and book online or on WhatsApp.`;
  return { title, description, alternates: { canonical: `/car-rental-in-${slug}` }, openGraph: { title, description, url: `/car-rental-in-${slug}`, images: [{ url: "/goindiacab-logo-wide.png" }] } };
}

export default async function GenericServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // Only places the site covers get a page; anything else is a real 404, not a thin soft-404 page.
  if (!KNOWN_PLACES.has(slug)) notFound();
  const formattedSlug = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  
  return (
    <div className="bg-white min-h-screen">
      <CabSearchWidget />

      <div className="bg-gray-light py-12 md:py-16 border-b border-border overflow-hidden">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">

          <Breadcrumb items={[{ label: formattedSlug }]} />
          <h1 className="text-3xl md:text-4xl font-semibold text-dark mt-4">
            {formattedSlug}
          </h1>
          <p className="text-gray-text mt-4 max-w-2xl text-lg">
            Book reliable and affordable services for {formattedSlug} with GoIndiaCab.
          </p>
        
            </div>
            <div className="w-full md:w-1/2 lg:w-2/5 flex justify-end">
              <Image src="/hero_white_sedan.webp" alt="Premium Cab Service" width={600} height={400} className="object-cover rounded-xl shadow-2xl hover:scale-105 transition-transform duration-500" priority />
            </div>
          </div>
        </Container>
      </div>

      {slug === "delhi" && (
        <Container className="pt-16">
          <div className="max-w-4xl mx-auto space-y-10">
            <DelhiClusterLinks group="car" title="Choose Your Car in Delhi" />
            <DelhiClusterLinks group="tempo" title="Group Travel: Tempo Traveller Options" />
          </div>
        </Container>
      )}

      <Container className="py-20">
        <div className="max-w-4xl mx-auto">
          <BookingForm />
        </div>
      </Container>
    </div>
  );
}
