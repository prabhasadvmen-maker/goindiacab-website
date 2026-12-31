import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KNOWN_PLACES } from "@/src/lib/knownPlaces";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/src/components/common/Container";
import { BookingForm } from "@/src/components/booking/BookingForm";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";

// No pages are built ahead of time; each one is rendered on its first visit
// and then served from the cache instead of being re-rendered on every request.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!KNOWN_PLACES.has(slug)) return {};
  const place = slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  const title = `Airport Taxi in ${place} | Go India Cab`;
  const description = `Book airport taxi in ${place} with Go India Cab. Choose your car, see the fare before you confirm and book online or on WhatsApp.`;
  return { title, description, alternates: { canonical: `/airport-taxi-in-${slug}` }, openGraph: { title, description, url: `/airport-taxi-in-${slug}`, images: [{ url: "/goindiacab-logo-wide.png" }] } };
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
          {slug === "delhi" && (
            <p className="text-gray-text mt-3 max-w-2xl">
              Travelling light with up to four people? See our{" "}
              <Link href="/delhi/sedan-car-rental" className="font-semibold text-primary hover:underline">sedan cab service in Delhi</Link>{" "}
              or book a <Link href="/delhi/dzire-cab-service" className="font-semibold text-primary hover:underline">Swift Dzire taxi</Link>.
              Five or six people can take an <Link href="/delhi/ertiga-cab-service" className="font-semibold text-primary hover:underline">Ertiga cab</Link>{" "}
              or a <Link href="/delhi/kia-carens-cab-service" className="font-semibold text-primary hover:underline">Kia Carens taxi</Link>.{" "}
              For six people with suitcases, choose an <Link href="/delhi/innova-crysta-cab-service" className="font-semibold text-primary hover:underline">Innova Crysta taxi</Link>{" "}
              or ask for another <Link href="/delhi/xuv-car-rental" className="font-semibold text-primary hover:underline">SUV on rent</Link>.{" "}
              Not sure how many can sit? See our <Link href="/delhi/7-seater-innova-crysta-rental" className="font-semibold text-primary hover:underline">7 seater cab</Link> guide.{" "}
              For a senior guest, request a <Link href="/delhi/luxury-car-rental" className="font-semibold text-primary hover:underline">luxury car with driver</Link>.
            </p>
          )}
        
            </div>
            <div className="w-full md:w-1/2 lg:w-2/5 flex justify-end">
              <Image src="/hero_white_sedan.webp" alt="Premium Cab Service" width={600} height={400} className="object-cover rounded-xl shadow-2xl hover:scale-105 transition-transform duration-500" priority />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-20">
        <div className="max-w-4xl mx-auto">
          <BookingForm />
        </div>
      </Container>
    </div>
  );
}
