import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { GuestPhotoFigure } from "@/src/components/common/GuestPhotoFigure";
import { ScrollLink } from "@/src/components/common/ScrollLink";
import { BookingForm } from "@/src/components/booking/BookingForm";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";
import { JsonLd } from "@/src/components/seo/JsonLd";
import { TempoNetwork } from "@/src/components/delhi/TempoNetwork";
import { BlockView, inline } from "@/src/components/agra/AgraClusterPage";
import type { GuestPhoto } from "@/src/data/intlPhotos";
import { nineFleet as tempoFleet } from "@/src/data/nineSeater";
import { TWENTY, twentyFaqs, twentyPills, twentyQuick, twentySections } from "@/src/data/twentySeater";

const URL_ = `${siteConfig.url}/20-seater-tempo-traveller-in-delhi`;
const TITLE = "20 Seater Tempo Traveller & Mini Bus in Delhi ₹30 per Km";
const DESCRIPTION =
  "20 seater Tempo Traveller and mini bus on rent in Delhi at ₹30 per km, local day from ₹7,500. See photos, trip prices and seating plan. Call 9792-000-555.";
const WA = "https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2020%20seater%20Tempo%20Traveller%20in%20Delhi";

const COVER: GuestPhoto = {
  src: "/guest-photos/tour-group-with-garlands-beside-white-van.jpg", width: 1400, height: 1050,
  caption: "Tour group with garlands before departure",
  alt: "Eight tour guests in marigold garlands beside a white group van with bags on the roof, 20 seater Tempo Traveller and mini bus hire in Delhi",
};

/** Photos by section heading, each beside the text it illustrates. */
const PHOTOS: Record<string, GuestPhoto> = {
  "20 seater mini bus or Tempo Traveller?": {
    src: "/tempo/white-urbania-group-van-parked-city-road.jpg", width: 1600, height: 1200,
    caption: "A group van is often called a mini bus",
    alt: "Long white group van parked on a city road, the kind of vehicle people call a mini bus in Delhi",
  },
  "Seating plan for twenty": {
    src: "/tempo/quilted-tan-seats-purple-aisle-back-bench.jpg", width: 1600, height: 900,
    caption: "Pairs, single seats and a back bench",
    alt: "Quilted tan pushback seats with seat belts in pairs and single rows, purple aisle and back bench inside a group van",
  },
  "Force Urbania as an alternative": {
    src: "/tempo/white-urbania-front-view-open-ground.jpg", width: 588, height: 760,
    caption: "Force Urbania from the front",
    alt: "White Force Urbania van from the front, an alternative to a 20 seater Tempo Traveller for smaller groups",
  },
  "Family tours: grandparents, parents, children": {
    src: "/guest-photos/families-children-marigold-garlands-tourist-van.jpg", width: 1600, height: 900,
    caption: "Families with children before a tour",
    alt: "Families with three children wearing marigold garlands in front of a white tourist Tempo Traveller",
  },
  "Welcoming guests and delegations": {
    src: "/guest-photos/driver-handing-bouquet-two-friends-urbania-vans.jpg", width: 591, height: 1280,
    caption: "Guests welcomed with a bouquet",
    alt: "Driver giving a bouquet to two guests in front of two dark group vans in a hill town",
  },
  "Food and drinks on board": {
    src: "/guest-photos/snack-box-inside-group-van.jpg", width: 1000, height: 1333,
    caption: "Snack box between the front seats",
    alt: "Box of packed chips and moong dal on an icebox between the front seats of a group van",
  },
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "20 seater tempo traveller in delhi",
    "20 seater mini bus",
    "20 seater mini bus on rent",
    "20 seater bus on rent",
    "tempo traveller 20 seater rent per km",
    "tempo traveller 20 seater per km rate",
    "tempo traveller 20 seater price in delhi",
    "20 seater tempo traveller on rent in delhi",
    "20 seater bus rate per km",
    "20 seater mini bus price",
    "20 seater tempo traveller hire in delhi",
  ],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_, siteName: siteConfig.fullName, locale: "en_IN", type: "website", images: [{ url: `${siteConfig.url}${COVER.src}`, alt: COVER.alt }] },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "20 Seater Tempo Traveller and Mini Bus on Rent in Delhi",
  serviceType: "20 seater mini bus hire with driver",
  url: URL_,
  description: DESCRIPTION,
  image: `${siteConfig.url}${COVER.src}`,
  areaServed: { "@type": "City", name: "Delhi" },
  provider: {
    "@type": "LocalBusiness",
    name: "Go India Cab",
    url: siteConfig.url,
    telephone: siteConfig.phone.booking1,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "WZ-69, First Floor Todapur Periphery Rd, Todapur",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110012",
      addressCountry: "IN",
    },
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    price: TWENTY.perKm,
    priceSpecification: { "@type": "UnitPriceSpecification", price: TWENTY.perKm, priceCurrency: "INR", unitCode: "KMT", unitText: "per km" },
    url: URL_,
  },
};

const anchor = (i: number) => `part-${i + 1}`;

export default function Seater20Page() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={serviceSchema} />
      <CabSearchWidget heading="20 Seater Mini Bus & Tempo Traveller Booking in Delhi" />

      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" }, { label: "20 Seater" }]} />
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-white border border-border">
            <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-center">
              <h1 className="text-2xl md:text-3xl xl:text-4xl font-semibold text-dark leading-tight">
                20 Seater Tempo Traveller and Mini Bus on Rent in <span className="text-primary">Delhi</span>
              </h1>
              <p className="text-gray-text text-lg mt-4">
                For large families, clubs, offices and temple groups of 15 to 20 people. Compare rates, see the seats and plan a trip that keeps the whole group together.
              </p>
              <ul className="flex flex-wrap gap-2 mt-5 text-sm font-semibold text-dark">
                {twentyPills.map((x) => <li key={x} className="rounded-full bg-primary-50 border border-primary-200 px-3 py-1.5">{x}</li>)}
              </ul>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call {siteConfig.phone.booking1}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Us
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
              <Image src={COVER.src} alt={COVER.alt} title={COVER.caption} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12 text-gray-text leading-relaxed min-w-0">
            <section className="rounded-2xl bg-primary-50 border border-primary-200 p-6">
              <h2 className="text-lg md:text-xl font-semibold text-dark mb-3">How much does a 20 seater cost?</h2>
              <p className="text-lg">{inline(twentyQuick, "quick")}</p>
            </section>

            <section id="vehicles" className="scroll-mt-24">
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-5">Tempo Traveller price list with photos</h2>
              <div className="overflow-x-auto rounded-2xl border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-primary text-white text-left">
                    <tr>{["Photo", "Vehicle", "Per km", "250 km day", "8 hrs / 80 km"].map((x, i) => <th key={x} scope="col" className={`px-4 py-3 font-semibold ${i > 1 ? "hidden sm:table-cell" : ""}`}>{x}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {tempoFleet.map((v) => {
                      const own = v.seats === TWENTY.seats;
                      return (
                        <tr key={v.seats} className={`group ${own ? "bg-primary-50" : "bg-white hover:bg-gray-light"}`}>
                          <td className="p-3">
                            <Link href={v.href} tabIndex={-1} className="relative block w-28 sm:w-36 aspect-[4/3] rounded-lg overflow-hidden">
                              <Image src={v.photo} alt={v.alt} title={`${v.seats} Seater Tempo Traveller`} fill sizes="144px" className={`object-cover ${v.top ? "object-[50%_62%]" : ""}`} />
                            </Link>
                          </td>
                          <th scope="row" className="px-4 py-3 text-left font-bold text-dark">
                            {own ? "20 Seater Tempo Traveller" : <Link href={v.href} className="text-primary underline underline-offset-2">{v.seats} Seater Tempo Traveller</Link>}
                            <span className="block font-normal text-gray-text mt-1">{v.group}</span>
                            <span className="sm:hidden block mt-2">₹{v.perKm} per km</span>
                            <span className="sm:hidden block font-normal text-gray-text">250 km day {v.day}<br />Local day {v.local}</span>
                            {own ? <span className="block mt-2 text-primary">You are viewing this page</span> : <Link href={v.href} tabIndex={-1} className="block mt-2 text-primary hover:underline">View details →</Link>}
                          </th>
                          <td className="hidden sm:table-cell font-bold text-dark whitespace-nowrap"><Link href={v.href} tabIndex={-1} className="block px-4 py-10 group-hover:text-primary">₹{v.perKm}</Link></td>
                          <td className="hidden sm:table-cell whitespace-nowrap"><Link href={v.href} tabIndex={-1} className="block px-4 py-10 group-hover:text-primary">{v.day}</Link></td>
                          <td className="hidden sm:table-cell whitespace-nowrap"><Link href={v.href} tabIndex={-1} className="block px-4 py-10 group-hover:text-primary">{v.local}</Link></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="text-sm mt-3">Standard AC rates. Driver allowance, toll, parking, state tax and GST are extra where they apply. Photos are samples; ask for pictures of the actual vehicle before you book.</p>
            </section>

            <nav aria-label="What you will find here" className="rounded-2xl border border-border p-6">
              <h2 className="text-lg font-semibold text-dark">What you will find here</h2>
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4 text-sm">
                {twentySections.map((s, i) => (
                  <li key={s.heading} className="flex gap-2"><span className="font-bold text-primary">{i + 1}.</span><ScrollLink to={anchor(i)} className="text-dark hover:text-primary">{s.heading}</ScrollLink></li>
                ))}
              </ol>
            </nav>

            {twentySections.map((s, i) => (
              <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
                <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">{s.heading}</h2>
                {PHOTOS[s.heading] && <GuestPhotoFigure photo={PHOTOS[s.heading]} />}
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`w${i}b${bi}`} />)}
              </section>
            ))}

            <TempoNetwork current="/20-seater-tempo-traveller-in-delhi" />
          </div>

          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto space-y-6">
              <BookingForm variant="sidebar" />
              <div className="border border-border rounded-2xl p-5 space-y-3">
                <p className="font-semibold text-dark text-sm">Need a quick answer?</p>
                {[siteConfig.phone.booking1, siteConfig.phone.booking2].map((n) => (
                  <a key={n} href={`tel:${n}`} className="flex items-center gap-2 text-primary font-medium text-sm hover:underline"><Phone className="w-4 h-4" aria-hidden="true" />{n}</a>
                ))}
                <a href={`mailto:${siteConfig.email}`} className="block text-primary font-medium text-sm hover:underline">{siteConfig.email}</a>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <FAQSection faqs={twentyFaqs} title="20 Seater Tempo Traveller and Mini Bus: Your Questions" subtitle="Price, seats, luggage and booking in Delhi." />
    </div>
  );
}
