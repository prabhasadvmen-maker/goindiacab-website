import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, Users, MapPin } from "lucide-react";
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
import { NINE, nineFaqs, nineFleet, nineQuick, nineSections } from "@/src/data/nineSeater";

const URL_ = `${siteConfig.url}/9-seater-tempo-traveller-in-delhi`;
const TITLE = "9 Seater Tempo Traveller in Delhi ₹24/km: Cab & Taxi Rent";
const DESCRIPTION =
  "9 seater Tempo Traveller in Delhi at ₹24 per km, local day from ₹4,500. Photos, rate list, route prices and 9 seater cab booking. Call 9792-000-555.";
const WA = "https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%209%20seater%20Tempo%20Traveller%20in%20Delhi";

const COVER: GuestPhoto = {
  src: "/tempo/young-friends-with-snacks-beside-grey-group-van.jpg", width: 1280, height: 960,
  caption: "Friends with snacks beside their group van",
  alt: "Six young friends with snacks beside a grey group van, a typical party for a 9 seater Tempo Traveller in Delhi",
};

/** Photos by section heading, each beside the text it illustrates. */
const PHOTOS: Record<string, GuestPhoto> = {
  "Seating: how nine passengers sit": {
    src: "/tempo/beige-recliner-seats-cabin-blue-light.jpg", width: 1440, height: 1076,
    caption: "Single seats on both sides, a bench at the back",
    alt: "Tempo Traveller cabin with single beige reclining seats on both sides of the aisle and a bench for three at the back",
  },
  "Standard, luxury or Maharaja 9 seater": {
    src: "/tempo/white-leather-seats-elephant-cushions-seat-belts.jpg", width: 1200, height: 1600,
    caption: "White leather seats with elephant cushions",
    alt: "White leather seats with seat belts, cup holders and embroidered elephant cushions in a luxury group van",
  },
  "Pilgrim groups: Vrindavan, Khatu Shyam and Amritsar": {
    src: "/guest-photos/tour-group-with-garlands-beside-white-van.jpg", width: 1400, height: 1050,
    caption: "Eight guests in garlands, one vehicle",
    alt: "Eight guests in marigold garlands beside a white group van before a pilgrimage from Delhi",
  },
  "What you find inside the vehicle": {
    src: "/tempo/tan-leather-luxury-seats.jpg", width: 960, height: 1280,
    caption: "Tan single seats with armrests and seat belts",
    alt: "Inside a group van: tan single seats with armrests, seat belts, blue lights and a wooden finish floor",
  },
  "9 seater airport taxi: Delhi Airport pickup and drop": {
    src: "/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", width: 960, height: 1280,
    caption: "A night arrival, welcomed with garlands",
    alt: "Group of guests with garlands and bags beside a white Tempo Traveller at night after an airport pickup",
  },
  "Office teams and small delegations": {
    src: "/guest-photos/family-group-with-force-urbania-at-highway-dhaba.jpg", width: 1400, height: 946,
    caption: "Group halt at a highway dhaba",
    alt: "Group of eight travellers in front of a white Force Urbania van during a halt at a highway dhaba",
  },
  "Family holidays with children and elders": {
    src: "/guest-photos/families-with-children-garlands-tourist-tempo-traveller.jpg", width: 1200, height: 1065,
    caption: "Families with small children before the trip",
    alt: "Families with small children in marigold garlands in front of a tourist Tempo Traveller",
  },
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "9 seater tempo traveller in delhi",
    "9 seater cab",
    "9 seater taxi",
    "9 seater tempo traveller on rent in delhi",
    "tempo traveller 9 seater per km rate",
    "tempo traveller 9 seater price in delhi",
    "nine seater taxi",
    "9 seater airport taxi",
    "9 seater car on rent in delhi",
    "delhi to manali 9 seater tempo traveller",
  ],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_, siteName: siteConfig.fullName, locale: "en_IN", type: "website", images: [{ url: `${siteConfig.url}${COVER.src}`, alt: COVER.alt }] },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "9 Seater Tempo Traveller on Rent in Delhi",
  serviceType: "9 seater cab and taxi hire with driver",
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
    price: NINE.perKm,
    priceSpecification: { "@type": "UnitPriceSpecification", price: NINE.perKm, priceCurrency: "INR", unitCode: "KMT", unitText: "per km" },
    url: URL_,
  },
};

const anchor = (i: number) => `part-${i + 1}`;

export default function Seater9Page() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={serviceSchema} />
      <CabSearchWidget heading="9 Seater Cab & Tempo Traveller on Rent in Delhi" />

      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" }, { label: "9 Seater" }]} />
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-2xl md:text-4xl font-semibold text-dark leading-tight">
                9 Seater Tempo Traveller in <span className="text-primary">Delhi</span>: Cab and Taxi on Rent
              </h1>
              <p className="text-gray-text text-lg mt-4 max-w-2xl">
                Eight or nine people, one vehicle, one driver and one bill. Below you find the full rate list, photos and prices of every Tempo Traveller size, and the cost of popular trips from Delhi.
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
            <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image src={COVER.src} alt={COVER.alt} title={COVER.caption} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" priority />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12 text-gray-text leading-relaxed min-w-0">
            <aside className="rounded-2xl border border-primary/30 bg-gray-light p-6">
              <p className="text-sm font-bold uppercase tracking-wide text-primary">Quick answer</p>
              <p className="text-xl font-bold text-dark mt-2">{nineQuick.q}</p>
              <p className="text-lg mt-2">{inline(nineQuick.a, "quick")}</p>
            </aside>

            <section id="vehicles" className="scroll-mt-24">
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-5">Tempo Traveller photos and rates, 9 to 26 seater</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {nineFleet.map((v) => (
                  <li key={v.seats} className={`relative group transition hover:border-primary hover:shadow-md rounded-2xl border bg-white p-5 ${v.seats === 9 ? "border-primary ring-1 ring-primary" : "border-border"}`}>
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                      <Image src={v.photo} alt={v.alt} title={`${v.seats} Seater Tempo Traveller`} fill sizes="(max-width: 640px) 90vw, 30vw" className={`object-cover ${v.top ? "object-[50%_62%]" : ""}`} />
                    </div>
                    <h3 className="text-[17px] font-semibold text-dark mt-4">
                      {v.seats === 9 ? "9 Seater Tempo Traveller" : <Link href={v.href} className="group-hover:text-primary after:absolute after:inset-0 after:z-10">{v.seats} Seater Tempo Traveller</Link>}
                    </h3>
                    <p className="text-sm mt-1 space-y-1">
                      <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />{v.group}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />{v.use}</span>
                    </p>
                    <dl className="mt-3 pt-3 border-t border-border text-sm space-y-1">
                      <div className="flex justify-between gap-3"><dt>Outstation</dt><dd className="font-bold text-dark">₹{v.perKm}/km</dd></div>
                      <div className="flex justify-between gap-3"><dt>Minimum per day</dt><dd className="font-bold text-dark">{v.day}</dd></div>
                      <div className="flex justify-between gap-3"><dt>Local, 8 hrs / 80 km</dt><dd className="font-bold text-dark">{v.local}</dd></div>
                    </dl>
                    <p className="mt-3 text-sm font-bold text-primary group-hover:underline">{v.seats === 9 ? "You are viewing this page" : "View details →"}</p>
                  </li>
                ))}
              </ul>
              <p className="text-sm mt-3">Toll, parking, state tax, driver allowance and GST are extra where they apply. Photos are samples; ask for pictures of the actual vehicle before you book.</p>
            </section>

            <nav aria-label="In this guide" className="rounded-2xl border border-border p-6">
              <h2 className="text-lg font-semibold text-dark">In this guide</h2>
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4 text-sm">
                {nineSections.map((s, i) => (
                  <li key={s.heading} className="flex gap-2"><span className="font-bold text-primary">{i + 1}.</span><ScrollLink to={anchor(i)} className="text-dark hover:text-primary">{s.heading}</ScrollLink></li>
                ))}
              </ol>
            </nav>

            {nineSections.map((s, i) => (
              <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
                <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">{s.heading}</h2>
                {PHOTOS[s.heading] && <GuestPhotoFigure photo={PHOTOS[s.heading]} />}
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`n${i}b${bi}`} />)}
              </section>
            ))}

            <TempoNetwork current="/9-seater-tempo-traveller-in-delhi" />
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

      <FAQSection faqs={nineFaqs} title="9 Seater Cab and Tempo Traveller in Delhi: Questions and Answers" subtitle="Price, seats, bags and booking, answered briefly." />
    </div>
  );
}
