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
import { TWENTYSIX, twentySixFacts, twentySixFaqs, twentySixQuick, twentySixSections } from "@/src/data/twentySixSeater";

const URL_ = `${siteConfig.url}/26-seater-tempo-traveller-in-delhi`;
const TITLE = "26 Seater Tempo Traveller Price in Delhi ₹34/km | On Rent";
const DESCRIPTION =
  "26 seater Tempo Traveller on rent in Delhi at ₹34 per km with driver and fuel. See trip fares, seating arrangement, luggage space and photos. 9792-000-555.";
const WA = "https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2026%20seater%20Tempo%20Traveller%20in%20Delhi";

const COVER: GuestPhoto = {
  src: "/tempo/grey-group-van-rear-side-view-roadside.jpg", width: 1026, height: 773,
  caption: "Long grey group van, seen from the rear side",
  alt: "Long grey group van with large tinted windows parked at the roadside, for 26 seater Tempo Traveller hire in Delhi",
};

/** Photos by section heading, each beside the text it illustrates. */
const PHOTOS: Record<string, GuestPhoto> = {
  "Lights, cooling and other cabin features": {
    src: "/tempo/white-yellow-elephant-seats-welcome-ceiling-lights.jpg", width: 900, height: 1150,
    caption: "Ceiling lights and AC vents in a premium cabin",
    alt: "Premium van cabin with bright ceiling light panels, welcome sign, AC vents and white and yellow seats with elephant motif",
  },
  "Luxury seats: more comfort, fewer places": {
    src: "/tempo/white-yellow-recliner-seats-cushion-red-carpet.jpg", width: 900, height: 1200,
    caption: "Luxury armchairs with cushion and cup holder",
    alt: "White and yellow luxury recliner seats with armrests, cushion, seat belts and cup holder on a red carpet",
  },
  "White recliners for elders and VIP guests": {
    src: "/tempo/maharaja-tempo-traveller-interior.jpg", width: 960, height: 1280,
    caption: "Quilted white recliners with a wide aisle",
    alt: "Quilted white recliner seats with headrests, seat belts and lit aisle in a luxury Tempo Traveller",
  },
  "Tempo Traveller, Urbania, Winger or mini bus?": {
    src: "/guest-photos/force-urbania-tourist-van-front-view.jpg", width: 960, height: 1280,
    caption: "Force Urbania, front view",
    alt: "White Force Urbania tourist van seen from the front, an alternative to the Tempo Traveller for smaller groups",
  },
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "26 seater tempo traveller in delhi",
    "26 seater tempo traveller price",
    "26 seater tempo traveller on rent in delhi",
    "tempo traveller 26 seater rent per km",
    "force traveller 26 seater price",
    "26 seater traveller price",
    "tempo traveller 26 seater price in delhi",
    "26 seater bus on rent",
    "26 seater tempo traveller seating arrangement",
    "26 seater tempo traveller luggage space",
  ],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_, siteName: siteConfig.fullName, locale: "en_IN", type: "website", images: [{ url: `${siteConfig.url}${COVER.src}`, alt: COVER.alt }] },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "26 Seater Tempo Traveller on Rent in Delhi",
  serviceType: "26 seater Tempo Traveller and mini bus hire with driver",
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
    price: TWENTYSIX.perKm,
    priceSpecification: { "@type": "UnitPriceSpecification", price: TWENTYSIX.perKm, priceCurrency: "INR", unitCode: "KMT", unitText: "per km" },
    url: URL_,
  },
};

const anchor = (i: number) => `part-${i + 1}`;

export default function Seater26Page() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={serviceSchema} />
      <CabSearchWidget heading="26 Seater Tempo Traveller on Rent in Delhi" />

      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" }, { label: "26 Seater" }]} />
          <div className="mt-4 rounded-3xl bg-dark text-white overflow-hidden grid lg:grid-cols-2">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-full">
              <Image src={COVER.src} alt={COVER.alt} title={COVER.caption} fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" priority />
            </div>
            <div className="p-6 md:p-10">
              <h1 className="text-2xl md:text-3xl font-semibold leading-tight">
                26 Seater Tempo Traveller Price and Hire in Delhi
              </h1>
              <p className="text-white/80 text-lg mt-4">
                The largest Tempo Traveller for societies, schools, offices and pilgrim groups. See fares, seating plan and luggage space before you call.
              </p>
              <dl className="mt-6 divide-y divide-white/20 border-y border-white/20">
                {twentySixFacts.map((x) => (
                  <div key={x.k} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-white/80">{x.k}</dt>
                    <dd className="font-bold text-right">{x.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-white/90 transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call {siteConfig.phone.booking1}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12 text-gray-text leading-relaxed min-w-0">
            <section>
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">What does a 26 seater cost?</h2>
              <p className="text-lg rounded-2xl bg-primary-50 p-6">{inline(twentySixQuick, "quick")}</p>
            </section>

            <section id="vehicles" className="scroll-mt-24">
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-5">Our Tempo Travellers from 9 to 26 seats</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[...tempoFleet].reverse().map((v) => {
                  const own = v.seats === TWENTYSIX.seats;
                  return (
                    <li key={v.seats} className={`relative group transition hover:border-primary hover:shadow-md rounded-2xl overflow-hidden border ${own ? "border-primary bg-primary-50" : "border-border bg-white"}`}>
                      <div className="relative aspect-[4/3]">
                        <Image src={v.photo} alt={v.alt} title={`${v.seats} Seater Tempo Traveller`} fill sizes="(max-width: 640px) 100vw, 280px" className={`object-cover ${v.top ? "object-[50%_62%]" : ""}`} />
                        <span className="absolute left-3 bottom-3 rounded-lg bg-primary text-white font-bold px-3 py-1">₹{v.perKm} per km</span>
                      </div>
                      <div className="p-4 text-sm">
                        <h3 className="text-base font-semibold text-dark">
                          {own ? "26 Seater Tempo Traveller" : <Link href={v.href} className="group-hover:text-primary after:absolute after:inset-0 after:z-10">{v.seats} Seater Tempo Traveller</Link>}
                        </h3>
                        <p className="mt-1">{v.group}</p>
                        <p className="mt-2">250 km day: {v.day}</p>
                        <p>Local day: {v.local === "On quote" ? "on request" : v.local}</p>
                        <p className="mt-3 text-sm font-bold text-primary group-hover:underline">{own ? "You are viewing this page" : "View details →"}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="text-sm mt-3">Standard AC rates; a local day is 8 hours and 80 km. Driver allowance, toll, parking, state tax and GST are extra where they apply. Photos are samples; ask for pictures of the actual vehicle before you book.</p>
            </section>

            <nav aria-label="Jump to a topic" className="rounded-2xl border border-border p-6">
              <h2 className="text-lg font-semibold text-dark">Jump to a topic</h2>
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4 text-sm">
                {twentySixSections.map((s, i) => (
                  <li key={s.heading} className="flex gap-2"><span className="font-bold text-primary">{i + 1}.</span><ScrollLink to={anchor(i)} className="text-dark hover:text-primary">{s.heading}</ScrollLink></li>
                ))}
              </ol>
            </nav>

            {twentySixSections.map((s, i) => (
              <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
                <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">{s.heading}</h2>
                {PHOTOS[s.heading] && <GuestPhotoFigure photo={PHOTOS[s.heading]} />}
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`x${i}b${bi}`} />)}
              </section>
            ))}

            <TempoNetwork current="/26-seater-tempo-traveller-in-delhi" />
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

      <FAQSection faqs={twentySixFaqs} title="26 Seater Tempo Traveller: Quick Answers" subtitle="Price, seating, luggage and booking in Delhi." />
    </div>
  );
}
