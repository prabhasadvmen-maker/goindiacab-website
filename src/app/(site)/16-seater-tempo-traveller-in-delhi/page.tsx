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
import { SIXTEEN, sixteenBoard, sixteenFaqs, sixteenQuick, sixteenSections } from "@/src/data/sixteenSeater";

const URL_ = `${siteConfig.url}/16-seater-tempo-traveller-in-delhi`;
const TITLE = "16 Seater Tempo Traveller in Delhi ₹28/km: Mini Bus Rent";
const DESCRIPTION =
  "16 seater Tempo Traveller in Delhi at ₹28 per km, local day from ₹6,500. Photos, trip prices, Urbania option and 16 seater mini bus hire. Call 9792-000-555.";
const WA = "https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2016%20seater%20Tempo%20Traveller%20in%20Delhi";

const COVER: GuestPhoto = {
  src: "/tempo/grey-group-van-rear-side-view-roadside.jpg", width: 1026, height: 773,
  caption: "Grey group van with wide windows",
  alt: "Grey group van with large windows and emergency exits at the roadside, for 16 seater Tempo Traveller hire in Delhi",
};

/** Photos by section heading, each beside the text it illustrates. */
const PHOTOS: Record<string, GuestPhoto> = {
  "Seat layout and who sits where": {
    src: "/tempo/tan-quilted-seats-pairs-red-aisle-group-van.jpg", width: 900, height: 1600,
    caption: "Pairs, single seats and a wide back bench",
    alt: "Tan pushback seats with seat belts in a group van, pairs on the left, single seats on the right and a four seat bench behind",
  },
  "16 seater Urbania on rent in Delhi": {
    src: "/tempo/white-urbania-front-view-open-ground.jpg", width: 588, height: 760,
    caption: "Force Urbania in white",
    alt: "White Force Urbania seen from the front, the model people ask for as a 16 seater Urbania on rent in Delhi",
  },
  "Family holidays: three generations in one vehicle": {
    src: "/tempo/family-of-seven-beside-grey-group-van-hills.jpg", width: 1600, height: 1200,
    caption: "A family of seven beside their group van",
    alt: "Family with two boys standing beside a grey group van on a tree lined hill road during a holiday",
  },
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "16 seater tempo traveller in delhi",
    "tempo traveller 16 seater rent per km",
    "16 seater tempo traveller per km rate",
    "16 seater tempo traveller hire in delhi",
    "16 seater tempo traveller price per km",
    "16 seater urbania on rent",
    "tempo traveller 16 seater price in delhi",
    "16 seater tempo traveller on rent in delhi",
    "16 seater bus on rent",
    "16 seater mini bus hire",
    "16 seater tempo traveller delhi to manali",
  ],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_, siteName: siteConfig.fullName, locale: "en_IN", type: "website", images: [{ url: `${siteConfig.url}${COVER.src}`, alt: COVER.alt }] },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "16 Seater Tempo Traveller on Rent in Delhi",
  serviceType: "16 seater mini bus hire with driver",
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
    price: SIXTEEN.perKm,
    priceSpecification: { "@type": "UnitPriceSpecification", price: SIXTEEN.perKm, priceCurrency: "INR", unitCode: "KMT", unitText: "per km" },
    url: URL_,
  },
};

const anchor = (i: number) => `part-${i + 1}`;

export default function Seater16Page() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={serviceSchema} />
      <CabSearchWidget heading="16 Seater Tempo Traveller & Mini Bus on Rent in Delhi" />

      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" }, { label: "16 Seater" }]} />
          <h1 className="text-2xl md:text-4xl font-semibold text-dark leading-tight mt-4 max-w-4xl">
            16 Seater Tempo Traveller in <span className="text-primary">Delhi</span>: Rent per Km and Trip Price
          </h1>
          <p className="text-gray-text text-lg mt-4 max-w-3xl">
            For a big family, a department or a temple group of 13 to 16 people. The rate board shows what you pay, and the guide below helps you to plan the rest.
          </p>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image src={COVER.src} alt={COVER.alt} title={COVER.caption} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
            </div>
            <div className="rounded-2xl bg-primary text-white p-6 md:p-8 flex flex-col justify-center">
              <p className="text-xl font-bold">16 seater rate board</p>
              <dl className="mt-4 divide-y divide-white/25">
                {sixteenBoard.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3"><dt>{k}</dt><dd className="font-bold text-right">{v}</dd></div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-5 py-3 rounded-lg hover:bg-white/90 transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call {siteConfig.phone.booking1}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-white font-semibold px-5 py-3 rounded-lg hover:bg-white/10 transition">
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
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">16 seater price in short</h2>
              <p className="text-lg">{inline(sixteenQuick, "quick")}</p>
            </section>

            <section id="vehicles" className="scroll-mt-24">
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-5">Compare every Tempo Traveller by photo and price</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {tempoFleet.map((v) => {
                  const own = v.seats === SIXTEEN.seats;
                  return (
                    <li key={v.seats} className={`relative group transition hover:border-primary hover:shadow-md rounded-xl overflow-hidden border-2 ${own ? "border-primary" : "border-border"}`}>
                      <div className="relative aspect-[4/3]">
                        <Image src={v.photo} alt={v.alt} title={`${v.seats} Seater Tempo Traveller`} fill sizes="(max-width: 640px) 90vw, 280px" className={`object-cover ${v.top ? "object-[50%_62%]" : ""}`} />
                        <span className="absolute left-3 bottom-3 rounded-lg bg-primary text-white font-bold px-3 py-1">₹{v.perKm}/km</span>
                      </div>
                      <div className="p-4 text-sm">
                        <h3 className="text-base font-semibold text-dark">
                          {own ? "16 Seater Tempo Traveller" : <Link href={v.href} className="group-hover:text-primary after:absolute after:inset-0 after:z-10">{v.seats} Seater Tempo Traveller</Link>}
                        </h3>
                        <p className="mt-1">{v.group}</p>
                        <p className="mt-2">Day of 250 km: <strong className="text-dark">{v.day}</strong></p>
                        <p>Local day: <strong className="text-dark">{v.local}</strong></p>
                        <p className="mt-3 text-sm font-bold text-primary group-hover:underline">{own ? "You are viewing this page" : "View details →"}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="text-sm mt-3">Standard AC rates. A local day is 8 hours and 80 km. Driver allowance, toll, parking, state tax and GST are extra where they apply. Photos are samples; ask for pictures of the actual vehicle before you book.</p>
            </section>

            <nav aria-label="Plan your trip" className="rounded-2xl border border-border p-6">
              <h2 className="text-lg font-semibold text-dark">Plan your trip</h2>
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4 text-sm">
                {sixteenSections.map((s, i) => (
                  <li key={s.heading} className="flex gap-2"><span className="font-bold text-primary">{i + 1}.</span><ScrollLink to={anchor(i)} className="text-dark hover:text-primary">{s.heading}</ScrollLink></li>
                ))}
              </ol>
            </nav>

            {sixteenSections.map((s, i) => (
              <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
                <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">{s.heading}</h2>
                {PHOTOS[s.heading] && <GuestPhotoFigure photo={PHOTOS[s.heading]} />}
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`s${i}b${bi}`} />)}
              </section>
            ))}

            <TempoNetwork current="/16-seater-tempo-traveller-in-delhi" />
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

      <FAQSection faqs={sixteenFaqs} title="16 Seater Tempo Traveller in Delhi: Quick Answers" subtitle="Rate per km, seats, Urbania, bags and booking." />
    </div>
  );
}
