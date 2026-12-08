import { Metadata } from "next";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { BookingForm } from "@/src/components/booking/BookingForm";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { JsonLd } from "@/src/components/seo/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { Check, Phone, MessageCircle, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "20 Seater Tempo Traveller in Delhi on Rent | Go India Cab",
  description:
    "Hire a 20 seater AC Tempo Traveller in Delhi for weddings, corporate trips, airport transfers and outstation tours. Share your route and date for a confirmed quote.",
  alternates: {
    canonical: `${siteConfig.url}/20-seater-tempo-traveller-in-delhi/`,
  },
  robots: { index: true, follow: true },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "20 Seater Tempo Traveller on Rent in Delhi",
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
  areaServed: { "@type": "City", name: "Delhi" },
  description:
    "Hire a 20 seater Tempo Traveller in Delhi for local travel, wedding guest transfers, corporate outings, airport pickups and outstation tours.",
  url: `${siteConfig.url}/20-seater-tempo-traveller-in-delhi/`,
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Tempo Traveller on Rent in Delhi",
      item: `${siteConfig.url}/tempo-traveller-on-rent-in-delhi`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "20 Seater Tempo Traveller in Delhi",
      item: `${siteConfig.url}/20-seater-tempo-traveller-in-delhi/`,
    },
  ],
};

const features = [
  "20 Passengers + 1 Driver",
  "Push-Back Seats",
  "Full Air Conditioning",
  "Seat-Level AC Vents",
  "Individual Charging Points",
  "Reading Lights",
  "Six-Speaker Music System",
  "LED Cabin Lighting",
  "LED TV (variant-dependent)",
  "Sliding Curtains",
  "Ice Box & Water Bottles",
  "Luggage Storage",
];

const useCases = [
  {
    title: "Weddings and Guest Transfers",
    body: "A 20-seater vehicle can move guests between hotels, wedding venues and transport hubs according to your event schedule. Share venue addresses, reporting times, number of trips and guest count when requesting a quote.",
  },
  {
    title: "Corporate and Employee Group Travel",
    body: "Corporate teams can use this vehicle for off-site meetings, conferences, exhibitions and employee outings across Delhi NCR. Provide the full itinerary and expected waiting time for an accurate quote.",
  },
  {
    title: "School, College and Educational Trips",
    body: "Schools and colleges can enquire about planned group outings, educational tours and sports events. Confirm the route, passenger count and luggage requirements before booking.",
  },
  {
    title: "Family Tours and Pilgrimage",
    body: "Families and pilgrimage groups travelling to Haridwar, Rishikesh, Vrindavan, Amritsar or other destinations can use this vehicle. Confirm route suitability and minimum running terms for your itinerary.",
  },
  {
    title: "Airport Transfers",
    body: "Airport transfers are a listed use case. Share the terminal, flight arrival or departure time, passenger count and luggage details to confirm vehicle suitability for IGI Airport or other Delhi terminals.",
  },
];

const routes = [
  { from: "Delhi", to: "Jaipur", approxKm: "~280 km" },
  { from: "Delhi", to: "Agra", approxKm: "~230 km" },
  { from: "Delhi", to: "Manali", approxKm: "~540 km" },
  { from: "Delhi", to: "Shimla", approxKm: "~350 km" },
  { from: "Delhi", to: "Rishikesh", approxKm: "~250 km" },
  { from: "Delhi", to: "Haridwar", approxKm: "~220 km" },
  { from: "Delhi", to: "Amritsar", approxKm: "~450 km" },
  { from: "Delhi", to: "Chandigarh", approxKm: "~250 km" },
  { from: "Delhi", to: "Nainital", approxKm: "~310 km" },
  { from: "Delhi", to: "Mussoorie", approxKm: "~290 km" },
];

const faqs = [
  {
    question: "How many passengers can travel in a 20 seater Tempo Traveller?",
    answer:
      "The vehicle is configured for 20 passengers plus a driver. Confirm the exact seating layout and luggage arrangement for the specific vehicle assigned to your booking.",
  },
  {
    question: "Can I hire a 20 seater Tempo Traveller in Delhi for an outstation trip?",
    answer:
      "Yes. The page lists outstation routes including Jaipur, Agra, Manali, Shimla, Haridwar and Chandigarh. Confirm date-specific availability, minimum daily running and route-specific terms with the booking team.",
  },
  {
    question: "What is the price of a 20 seater Tempo Traveller in Delhi?",
    answer:
      "Fares depend on the trip type, route, date and vehicle variant. Contact Go India Cab for the current approved rate. Always request a written quote that lists the local package, outstation rate per km, minimum daily running, extra-km/hour charges, driver allowance, toll, state taxes, parking and GST.",
  },
  {
    question: "Is the 20 seater Tempo Traveller air-conditioned?",
    answer:
      "The vehicle is described as fully air-conditioned with seat-level AC vents. Confirm the AC setup in the vehicle assigned to your booking.",
  },
  {
    question: "Does the vehicle have push-back seats and charging points?",
    answer:
      "Push-back seats and individual charging points are listed on the page. Availability can vary by vehicle variant. Ask the team to confirm these amenities for your assigned vehicle.",
  },
  {
    question: "Can I book a 20 seater Tempo Traveller for wedding guest transportation?",
    answer:
      "Yes. Wedding guest transfers are a listed use case. Share the event venues, timings, number of trips and guest movement schedule for a quote.",
  },
  {
    question: "Are tolls, state taxes and parking included in the fare?",
    answer:
      "Toll, state taxes and parking are charged as per actuals and are not included in the base fare. Ask the team to itemise all inclusions and exclusions in the written quotation.",
  },
  {
    question: "Is a driver included in the booking?",
    answer:
      "Yes, a professional driver is included. Confirm the driver allowance, night charges and any stay requirements for outstation trips when requesting a quote.",
  },
  {
    question: "How early should I book a 20 seater Tempo Traveller?",
    answer:
      "Book at least 3–7 days in advance, especially during wedding seasons and peak travel periods. For fixed event schedules or multi-day outstation trips, enquire as early as possible.",
  },
  {
    question: "Can the 20 seater Tempo Traveller be used for airport transfers?",
    answer:
      "Airport transfers are a listed use case. Share the terminal, flight timing, number of passengers and luggage details to check vehicle suitability.",
  },
];

export default function Seater20Page() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <div className="bg-gray-light py-12 md:py-16 border-b border-border">
        <Container>
          <Breadcrumb
            items={[
              { label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" },
              { label: "20 Seater" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold text-dark mt-4">
            20 Seater Tempo Traveller in{" "}
            <span className="text-primary">Delhi</span> on Rent
          </h1>
          <p className="text-gray-text text-lg mt-4 max-w-2xl">
            Planning a journey with a large group? Hire a 20 seater Tempo
            Traveller in Delhi from Go India Cab for local travel, wedding guest
            transfers, corporate outings, airport pickups and outstation tours.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={`tel:${siteConfig.phone.booking1}`}
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition"
            >
              <Phone className="w-4 h-4" />
              Call {siteConfig.phone.booking1}
            </a>
            <a
              href={`https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2020%20seater%20Tempo%20Traveller%20in%20Delhi`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-14">

            {/* Vehicle Image */}
            <div className="relative h-[250px] md:h-[400px] w-full rounded-2xl overflow-hidden border border-border">
              <Image
                src="https://www.goindiacab.com/wp-content/uploads/2024/12/delhi.jpg.webp"
                alt="20 seater Tempo Traveller available for group travel in Delhi — exterior view"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Hire for Group Travel */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Hire a 20 Seater Tempo Traveller in Delhi for Group Travel
              </h2>
              <p className="text-gray-text leading-relaxed">
                A 20-seater Tempo Traveller can be a practical option when your
                group is larger than a typical family cab but does not require a
                full-size coach. It may suit wedding functions, office outings,
                school and college trips, family holidays and pilgrimage
                journeys. Browse the full range on the{" "}
                <Link
                  href="/tempo-traveller-on-rent-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  Tempo Traveller on rent in Delhi
                </Link>{" "}
                page. Before confirming, ask the team to verify the exact
                seating layout, luggage space, vehicle variant and route
                suitability for your group.
              </p>
            </section>

            {/* Seating, Comfort and Luggage */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                20 Seater Tempo Traveller – Seating, Comfort and Luggage
              </h2>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Seating Capacity and Layout
              </h3>
              <p className="text-gray-text leading-relaxed mb-6">
                The vehicle is configured for 20 passengers plus a driver. The
                page describes push-back seating with wide legroom and a
                spacious aisle. The actual seating layout can vary by vehicle
                variant. Confirm the exact configuration of the vehicle assigned
                to your booking.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">
                AC, Seating Comfort and Available Amenities
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {features.map((item, i) => (
                  <li key={i} className="flex items-center text-dark font-medium">
                    <Check className="w-5 h-5 text-accent mr-3 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-gray-text text-sm leading-relaxed mb-6">
                Features may differ by vehicle variant. Confirm which amenities
                are available in the specific vehicle assigned to your trip.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Luggage Space and Group Suitability
              </h3>
              <p className="text-gray-text leading-relaxed">
                Luggage storage is available but the exact capacity varies by
                variant. Share the number and approximate size of bags with the
                booking team and request confirmation before paying. For groups
                with bulky luggage or equipment, ask whether a larger vehicle or
                an additional luggage vehicle is needed.
              </p>
            </section>

            {/* Pricing */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                20 Seater Tempo Traveller Rental Price in Delhi
              </h2>

              <div className="flex gap-3 bg-primary-50 border border-primary-200 rounded-xl p-4 mb-6">
                <AlertCircle className="w-5 h-5 text-accent-ink shrink-0 mt-0.5" />
                <p className="text-accent-ink text-sm leading-relaxed">
                  Fares are subject to change. Contact Go India Cab for the
                  current approved rate before booking. Always request a written
                  itemised fare breakup.
                </p>
              </div>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Local Delhi Packages
              </h3>
              <p className="text-gray-text leading-relaxed mb-5">
                A local package covers a fixed number of kilometres and hours
                within Delhi. Contact the team for the current local package
                rate, included kilometres and hours, and extra-km/hour charges.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Outstation Per-Kilometre Rates
              </h3>
              <p className="text-gray-text leading-relaxed mb-5">
                Outstation trips are charged per kilometre with a minimum daily
                running. The per-km rate and minimum running policy must be
                confirmed with the booking team for your specific route and
                date.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">
                What Is Included and What Is Charged Extra?
              </h3>
              <p className="text-gray-text leading-relaxed">
                A driver allowance of ₹500/day applies on outstation trips.
                Toll, state tax and parking charges are billed as per actuals
                and are not included in the base fare. Ask for a written quote
                that itemises all these charges, night/stay charges and GST
                before confirming.
              </p>
            </section>

            {/* Use Cases */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                Where Can You Use a 20 Seater Traveller?
              </h2>
              <div className="space-y-6">
                {useCases.map((uc, i) => (
                  <div key={i}>
                    <h3 className="text-xl font-semibold text-dark mb-2">
                      {uc.title}
                    </h3>
                    <p className="text-gray-text leading-relaxed">{uc.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Popular Routes */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Popular Outstation Routes from Delhi
              </h2>
              <p className="text-gray-text leading-relaxed mb-6">
                Route availability and vehicle suitability depend on the date,
                road conditions and group configuration. Confirm the applicable
                minimum running and hill-route terms with the booking team.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {routes.map((r, i) => (
                  <div
                    key={i}
                    className="border border-border rounded-xl p-4 text-center"
                  >
                    <p className="font-semibold text-dark text-sm">
                      {r.from} → {r.to}
                    </p>
                    <p className="text-gray-text text-xs mt-1">{r.approxKm}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Comparison */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                20 Seater Tempo Traveller vs Multiple Cars or a Mini Bus
              </h2>
              <p className="text-gray-text leading-relaxed mb-4">
                A 20-seater vehicle can simplify coordination compared with
                booking multiple separate cars. If your group needs more
                capacity, consider a{" "}
                <Link
                  href="/22-seater-tempo-traveller-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  22 seater Tempo Traveller in Delhi
                </Link>{" "}
                or a{" "}
                <Link
                  href="/26-seater-tempo-traveller-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  26 seater Tempo Traveller in Delhi
                </Link>
                . For groups larger than 26 passengers or with bulky luggage,
                ask Go India Cab whether a{" "}
                <Link
                  href="/bus-rental-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  bus rental in Delhi
                </Link>{" "}
                is more appropriate. Compare actual passenger seats, luggage
                space, route access and total fare before deciding.
              </p>
            </section>

            {/* How to Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                How to Book a 20 Seater Tempo Traveller
              </h2>
              <ol className="space-y-4">
                {[
                  "Contact the booking team by phone, WhatsApp or the enquiry form on this page.",
                  "Share the travel date, pickup point, destination, passenger count and luggage requirements.",
                  "Confirm the vehicle configuration, amenities, total fare and all extra charges in writing.",
                  "Complete the booking and payment process as advised by the team.",
                  "Confirm the pickup time, driver contact details and reporting location before the journey.",
                ].map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm">
                      {i + 1}
                    </span>
                    <p className="text-gray-text leading-relaxed pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Why Go India Cab */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Why Book with Go India Cab?
              </h2>
              <ul className="space-y-3">
                {[
                  "Transparent fare quotes with itemised charges on request.",
                  "GPS-tracked vehicles and verified, trained drivers.",
                  "Regularly serviced and sanitised fleet.",
                  "Emergency replacement support for confirmed bookings.",
                  "Serving Delhi, NCR, IGI Airport, New Delhi Railway Station and outstation routes.",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-text">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="text-gray-text text-sm mt-4">
                Verify all operational claims — GPS, driver vetting, servicing
                schedule, sanitisation and emergency support — with the booking
                team before confirming.
              </p>
            </section>

            {/* Mid-page CTA */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-dark mb-2">
                Book a 20 Seater Tempo Traveller in Delhi
              </h2>
              <p className="text-gray-text text-sm mb-4">
                Tell us where your group is travelling, when you need the
                vehicle and how many passengers will be travelling. Go India Cab
                can check the suitable vehicle and share a quote based on your
                route and trip plan.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${siteConfig.phone.booking1}`}
                  className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-primary/90 transition text-sm"
                >
                  <Phone className="w-4 h-4" />
                  {siteConfig.phone.booking1}
                </a>
                <a
                  href={`https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2020%20seater%20Tempo%20Traveller%20in%20Delhi`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-green-700 transition text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 border border-primary text-primary font-semibold px-5 py-2.5 rounded-lg hover:bg-primary/5 transition text-sm"
                >
                  Enquiry Form
                </Link>
              </div>
            </div>

            {/* Internal Links Block */}
            <section>
              <h2 className="text-xl font-bold text-dark mb-4">
                Explore Other Vehicle Options
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/tempo-traveller-on-rent-in-delhi"
                    className="text-primary underline underline-offset-2 hover:text-primary/80"
                  >
                    Tempo Traveller on rent in Delhi
                  </Link>{" "}
                  — full fleet overview and all seater options
                </li>
                <li>
                  <Link
                    href="/22-seater-tempo-traveller-in-delhi"
                    className="text-primary underline underline-offset-2 hover:text-primary/80"
                  >
                    22 seater Tempo Traveller in Delhi
                  </Link>{" "}
                  — slightly larger capacity option
                </li>
                <li>
                  <Link
                    href="/26-seater-tempo-traveller-in-delhi"
                    className="text-primary underline underline-offset-2 hover:text-primary/80"
                  >
                    26 seater Tempo Traveller in Delhi
                  </Link>{" "}
                  — largest Tempo Traveller option
                </li>
                <li>
                  <Link
                    href="/bus-rental-in-delhi"
                    className="text-primary underline underline-offset-2 hover:text-primary/80"
                  >
                    Bus rental in Delhi
                  </Link>{" "}
                  — for larger passenger groups
                </li>
                <li>
                  <Link
                    href="/tempo-traveller-on-rent-for-weddings-in-delhi"
                    className="text-primary underline underline-offset-2 hover:text-primary/80"
                  >
                    Wedding Tempo Traveller rental in Delhi
                  </Link>{" "}
                  — wedding-specific options and packages
                </li>
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="border border-border rounded-2xl p-5 space-y-3">
                <p className="font-semibold text-dark text-sm">
                  Need a quick answer?
                </p>
                <a
                  href={`tel:${siteConfig.phone.booking1}`}
                  className="flex items-center gap-2 text-primary font-medium text-sm hover:underline"
                >
                  <Phone className="w-4 h-4" />
                  {siteConfig.phone.booking1}
                </a>
                <a
                  href={`tel:${siteConfig.phone.booking2}`}
                  className="flex items-center gap-2 text-primary font-medium text-sm hover:underline"
                >
                  <Phone className="w-4 h-4" />
                  {siteConfig.phone.booking2}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-primary font-medium text-sm hover:underline"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* FAQ with FAQPage schema */}
      <FAQSection
        faqs={faqs}
        title="Frequently Asked Questions — 20 Seater Tempo Traveller in Delhi"
      />
    </div>
  );
}
