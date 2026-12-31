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
import { TWENTYTWO, twentyTwoFaqs, twentyTwoQuick, twentyTwoSections, twentyTwoTicket } from "@/src/data/twentyTwoSeater";

const URL_ = `${siteConfig.url}/22-seater-tempo-traveller-in-delhi`;
const TITLE = "22 Seater Tempo Traveller in Delhi ₹32/km: Price & Bus Rent";
const DESCRIPTION =
  "22 seater Tempo Traveller price in Delhi: ₹32 per km with driver and fuel. Trip fares, photos, seats and 22 seater bus on rent options. Call 9792-000-555.";
const WA = "https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2022%20seater%20Tempo%20Traveller%20in%20Delhi";

const COVER: GuestPhoto = {
  src: "/tempo/white-urbania-group-van-parked-city-road.jpg", width: 1600, height: 1200,
  caption: "White group van on a city road",
  alt: "Long white group van with large windows parked on a city road, for 22 seater Tempo Traveller and bus hire in Delhi",
};

/** Photos by section heading, each beside the text it illustrates. */
const PHOTOS: Record<string, GuestPhoto> = {
  "Seats and comfort for twenty two people": {
    src: "/guest-photos/group-van-interior-tan-pushback-seats.jpg", width: 1200, height: 1600,
    caption: "Pushback seats with belts and cup holders",
    alt: "Orange tan pushback seats with seat belts and cup holders in a group van, back bench and rear windows behind",
  },
  "Airport pickup for groups of up to 22": {
    src: "/tempo/airport-arrival-welcome-bouquet-go-india-cab-sign.jpg", width: 1200, height: 1600,
    caption: "Airport welcome with Go India Cab board",
    alt: "Guest at an airport arrival hall holding a Go India Cab welcome board, beside a driver with a flower bouquet",
  },
  "Guests from abroad: a good first impression": {
    src: "/tempo/guest-with-bouquet-and-luggage-beside-white-coach.jpg", width: 960, height: 1280,
    caption: "Bouquet and luggage beside a white coach",
    alt: "Guest with a bouquet and two suitcases next to a company representative in front of a white tourist coach at night",
  },
  "Hill trips: Shimla, Manali, Nainital, Mussoorie": {
    src: "/guest-photos/friends-receiving-bouquet-beside-group-van-hill-town.jpg", width: 591, height: 1280,
    caption: "Friends beside their van in a hill town",
    alt: "Group of friends receiving a bouquet beside a dark group van with green hills behind",
  },
  "Friends and college groups": {
    src: "/tempo/young-friends-with-snacks-beside-grey-group-van.jpg", width: 1280, height: 960,
    caption: "Snack stop with friends",
    alt: "Six young friends with paper bags and drinks in front of a grey group van during a road trip",
  },
  "Family reunions and birthdays on the road": {
    src: "/tempo/family-group-four-children-marigold-garlands.jpg", width: 721, height: 900,
    caption: "Family group with four children in garlands",
    alt: "Four adults and four children in marigold garlands in front of a large palm before a family tour",
  },
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "22 seater tempo traveller in delhi",
    "22 seater tempo traveller price",
    "tempo traveller 22 seater",
    "tempo traveller 22 seater rent per km",
    "22 seater bus on rent",
    "22 seater bus rental",
    "22 seater traveller price",
    "22 seater van",
    "force traveller 22 seater price",
    "swaraj mazda 22 seater for rent",
  ],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_, siteName: siteConfig.fullName, locale: "en_IN", type: "website", images: [{ url: `${siteConfig.url}${COVER.src}`, alt: COVER.alt }] },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "22 Seater Tempo Traveller on Rent in Delhi",
  serviceType: "22 seater bus and van hire with driver",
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
    price: TWENTYTWO.perKm,
    priceSpecification: { "@type": "UnitPriceSpecification", price: TWENTYTWO.perKm, priceCurrency: "INR", unitCode: "KMT", unitText: "per km" },
    url: URL_,
  },
};

const anchor = (i: number) => `part-${i + 1}`;

export default function Seater22Page() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={serviceSchema} />
      <CabSearchWidget heading="22 Seater Tempo Traveller & Bus on Rent in Delhi" />

      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" }, { label: "22 Seater" }]} />
          <div className="mt-6 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h1 className="text-2xl md:text-3xl xl:text-4xl font-semibold text-dark leading-tight">
                22 Seater Tempo Traveller in <span className="text-primary">Delhi</span>: Price and Bus on Rent
              </h1>
              <p className="text-gray-text text-lg mt-4">
                One vehicle for 18 to 22 people, with driver and fuel. Find the fare for your trip, the right vehicle type and honest advice on seats and luggage.
              </p>
              <dl className="grid grid-cols-2 gap-3 mt-6">
                {twentyTwoTicket.map((x) => (
                  <div key={x.k} className="rounded-xl bg-white border border-border p-4">
                    <dt className="text-sm text-gray-text">{x.k}</dt>
                    <dd className="text-xl font-bold text-primary mt-0.5">{x.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call {siteConfig.phone.booking1}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Us
                </a>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image src={COVER.src} alt={COVER.alt} title={COVER.caption} fill sizes="(max-width: 1024px) 100vw, 740px" className="object-cover" priority />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12 text-gray-text leading-relaxed min-w-0">
            <section>
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">22 seater price: the short answer</h2>
              <p className="text-lg rounded-r-2xl border-l-4 border-primary bg-gray-light p-5">{inline(twentyTwoQuick, "quick")}</p>
            </section>

            <section id="vehicles" className="scroll-mt-24">
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-5">See all Tempo Travellers and their fares</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tempoFleet.map((v) => {
                  const own = v.seats === TWENTYTWO.seats;
                  return (
                    <li key={v.seats} className={`relative group transition hover:border-primary hover:shadow-md rounded-2xl overflow-hidden border ${own ? "border-primary bg-primary-50" : "border-border bg-white"}`}>
                      <div className="relative aspect-[4/3]">
                        <Image src={v.seats === 26 ? "/tempo/grey-group-van-rear-side-view-roadside.jpg" : v.photo} alt={v.seats === 26 ? "Grey group van parked at the roadside, for a 26 seater Tempo Traveller booking" : v.alt} title={`${v.seats} Seater Tempo Traveller`} fill sizes="(max-width: 768px) 100vw, 400px" className={`object-cover ${v.top ? "object-[50%_62%]" : ""}`} />
                      </div>
                      <div className="p-4 text-sm min-w-0">
                        <h3 className="text-base font-semibold text-dark leading-snug">
                          {own ? "22 Seater Tempo Traveller" : <Link href={v.href} className="group-hover:text-primary after:absolute after:inset-0 after:z-10">{v.seats} Seater Tempo Traveller</Link>}
                        </h3>
                        <p className="text-xl font-bold text-primary mt-1">₹{v.perKm} <span className="text-sm font-medium">per km</span></p>
                        <dl className="mt-3 space-y-1.5">
                          <div className="flex justify-between gap-3"><dt>Comfortable for</dt><dd className="font-semibold text-dark text-right">{v.group}</dd></div>
                          <div className="flex justify-between gap-3"><dt>Popular with</dt><dd className="font-semibold text-dark text-right">{v.use}</dd></div>
                          <div className="flex justify-between gap-3"><dt>250 km day</dt><dd className="font-semibold text-dark text-right">{v.day}</dd></div>
                          <div className="flex justify-between gap-3"><dt>Local day</dt><dd className="font-semibold text-dark text-right">{v.local === "On quote" ? "On request" : v.local}</dd></div>
                        </dl>
                        <p className="mt-2 text-sm font-bold text-primary group-hover:underline">{own ? "You are viewing this page" : "View details →"}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="text-sm mt-3">Standard AC rates; a local day is 8 hours and 80 km. Driver allowance, toll, parking, state tax and GST are extra where they apply. Photos are samples; ask for pictures of the actual vehicle before you book.</p>
            </section>

            <nav aria-label="Contents of this guide" className="rounded-2xl border border-border p-6">
              <h2 className="text-lg font-semibold text-dark">Contents of this guide</h2>
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4 text-sm">
                {twentyTwoSections.map((s, i) => (
                  <li key={s.heading} className="flex gap-2"><span className="font-bold text-primary">{i + 1}.</span><ScrollLink to={anchor(i)} className="text-dark hover:text-primary">{s.heading}</ScrollLink></li>
                ))}
              </ol>
            </nav>

            {twentyTwoSections.map((s, i) => (
              <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
                <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">{s.heading}</h2>
                {PHOTOS[s.heading] && <GuestPhotoFigure photo={PHOTOS[s.heading]} />}
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`v${i}b${bi}`} />)}
              </section>
            ))}

            <TempoNetwork current="/22-seater-tempo-traveller-in-delhi" />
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

      <FAQSection faqs={twentyTwoFaqs} title="22 Seater Tempo Traveller: Frequently Asked" subtitle="Price, bus options, seats and booking in Delhi." />
    </div>
  );
}
