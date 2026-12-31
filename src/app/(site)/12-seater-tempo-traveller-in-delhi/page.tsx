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
import { TWELVE, twelveFacts, twelveFaqs, twelveQuick, twelveSections } from "@/src/data/twelveSeater";

const URL_ = `${siteConfig.url}/12-seater-tempo-traveller-in-delhi`;
const TITLE = "12 Seater Tempo Traveller in Delhi ₹26/km: Van & Taxi Hire";
const DESCRIPTION =
  "12 seater Tempo Traveller on rent in Delhi at ₹26 per km, local day from ₹5,500. See photos, trip prices, seating plan and luxury rates. Call 9792-000-555.";
const WA = "https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2012%20seater%20Tempo%20Traveller%20in%20Delhi";

const COVER: GuestPhoto = {
  src: "/tempo/white-urbania-group-van-parked-city-road.jpg", width: 1600, height: 1200,
  caption: "White group van ready for pickup",
  alt: "White Force Urbania group van parked on a city road, for 12 seater Tempo Traveller and van hire in Delhi",
};

/** Photos by section heading, each beside the text it illustrates. */
const PHOTOS: Record<string, GuestPhoto> = {
  "Inside the cabin: seating plan": {
    src: "/tempo/tan-quilted-seats-pairs-red-aisle-group-van.jpg", width: 900, height: 1600,
    caption: "Pairs on one side, single seats on the other, a bench at the back",
    alt: "Group van cabin with tan quilted seats in pairs, single seats across the aisle and a back bench with four headrests",
  },
  "Features you can expect": {
    src: "/guest-photos/group-van-interior-tan-pushback-seats.jpg", width: 1200, height: 1600,
    caption: "Pushback seats, cup holders and overhead shelves",
    alt: "Orange tan pushback seats with seat belts, cup holders, charging sockets and overhead shelves in a group van",
  },
  "Delhi to Manali with a 12 seater": {
    src: "/tempo/white-urbania-front-view-open-ground.jpg", width: 588, height: 760,
    caption: "Force Urbania, front view",
    alt: "Front view of a white Force Urbania group van on open ground, a vehicle type used for long road trips",
  },
  "Two families, one vehicle: how to share the cost": {
    src: "/guest-photos/families-children-marigold-garlands-tourist-van.jpg", width: 1600, height: 900,
    caption: "Families travelling together, with garlands",
    alt: "Families with three small children in marigold garlands in front of a white tourist Tempo Traveller",
  },
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "12 seater tempo traveller in delhi",
    "12 seater tempo traveller on rent in delhi",
    "tempo traveller 12 seater price in delhi",
    "tempo traveller 12 seater rent per km",
    "12 seater tempo traveller hire in delhi",
    "luxury 12 seater tempo traveller price",
    "ac tempo traveller 12 seater price",
    "force traveller 12 seater price",
    "12 seater van",
    "12 seater taxi",
    "12 seater airport transfer",
    "delhi to manali 12 seater tempo traveller price",
  ],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_, siteName: siteConfig.fullName, locale: "en_IN", type: "website", images: [{ url: `${siteConfig.url}${COVER.src}`, alt: COVER.alt }] },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "12 Seater Tempo Traveller on Rent in Delhi",
  serviceType: "12 seater van and taxi hire with driver",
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
    price: TWELVE.perKm,
    priceSpecification: { "@type": "UnitPriceSpecification", price: TWELVE.perKm, priceCurrency: "INR", unitCode: "KMT", unitText: "per km" },
    url: URL_,
  },
};

const anchor = (i: number) => `part-${i + 1}`;

export default function Seater12Page() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={serviceSchema} />
      <CabSearchWidget heading="12 Seater Van & Tempo Traveller Hire in Delhi" />

      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" }, { label: "12 Seater" }]} />
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl order-2 lg:order-1">
              <Image src={COVER.src} alt={COVER.alt} title={COVER.caption} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
            </div>
            <div className="order-1 lg:order-2">
              <h1 className="text-2xl md:text-4xl font-semibold text-dark leading-tight">
                Hire a 12 Seater Tempo Traveller in <span className="text-primary">Delhi</span> with Driver
              </h1>
              <p className="text-gray-text text-lg mt-4">
                Two families, one office team or eleven friends: a 12 seater keeps everybody together. See what it costs, how you sit and which cabin suits your journey.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call {siteConfig.phone.booking1}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
          <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {twelveFacts.map((f) => (
              <div key={f.label} className="rounded-xl bg-white border border-border p-4 flex flex-col">
                <dt className="text-sm text-gray-text">{f.label}</dt>
                <dd className="text-xl font-bold text-dark mt-1">{f.value}</dd>
                <dd className="text-xs text-gray-text mt-1">{f.note}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <Container className="py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12 text-gray-text leading-relaxed min-w-0">
            <section>
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">What does a 12 seater cost in Delhi?</h2>
              <p className="text-lg border-l-4 border-primary pl-5">{inline(twelveQuick, "quick")}</p>
            </section>

            <section id="vehicles" className="scroll-mt-24">
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-5">All Tempo Travellers with photo and rate</h2>
              <ul className="divide-y divide-border border border-border rounded-2xl overflow-hidden">
                {tempoFleet.map((v) => {
                  const own = v.seats === TWELVE.seats;
                  return (
                    <li key={v.seats} className={`relative group transition flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 ${own ? "bg-primary-50" : "bg-white hover:bg-gray-light"}`}>
                      <div className="relative w-full sm:w-52 shrink-0 aspect-[16/10] rounded-xl overflow-hidden">
                        <Image src={v.photo} alt={v.alt} title={`${v.seats} Seater Tempo Traveller`} fill sizes="(max-width: 640px) 90vw, 208px" className={`object-cover ${v.top ? "object-[50%_62%]" : ""}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[17px] font-semibold text-dark">
                          {own ? "12 Seater Tempo Traveller" : <Link href={v.href} className="group-hover:text-primary after:absolute after:inset-0 after:z-10">{v.seats} Seater Tempo Traveller</Link>}
                        </h3>
                        <p className="text-sm mt-1">{v.group}. {v.use}.</p>
                        <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
                          <div><dt className="text-xs">Outstation</dt><dd className="font-bold text-dark">₹{v.perKm}/km</dd></div>
                          <div><dt className="text-xs">250 km day</dt><dd className="font-bold text-dark">{v.day}</dd></div>
                          <div><dt className="text-xs">8 hrs / 80 km</dt><dd className="font-bold text-dark">{v.local}</dd></div>
                        </dl>
                        <p className="mt-3 text-sm font-bold text-primary group-hover:underline">{own ? "You are viewing this page" : "View details →"}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="text-sm mt-3">Standard AC rates. Driver allowance, toll, parking, state tax and GST are extra where they apply. Photos are samples; ask for pictures of the actual vehicle before you book.</p>
            </section>

            <nav aria-label="On this page" className="rounded-2xl border border-border p-6">
              <h2 className="text-lg font-semibold text-dark">On this page</h2>
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4 text-sm">
                {twelveSections.map((s, i) => (
                  <li key={s.heading} className="flex gap-2"><span className="font-bold text-primary">{i + 1}.</span><ScrollLink to={anchor(i)} className="text-dark hover:text-primary">{s.heading}</ScrollLink></li>
                ))}
              </ol>
            </nav>

            {twelveSections.map((s, i) => (
              <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
                <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">{s.heading}</h2>
                {PHOTOS[s.heading] && <GuestPhotoFigure photo={PHOTOS[s.heading]} />}
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`t${i}b${bi}`} />)}
              </section>
            ))}

            <TempoNetwork current="/12-seater-tempo-traveller-in-delhi" />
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

      <FAQSection faqs={twelveFaqs} title="12 Seater Tempo Traveller in Delhi: What People Ask" subtitle="Rent, seats, routes and rules in short answers." />
    </div>
  );
}
