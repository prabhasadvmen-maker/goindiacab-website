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
  title: "22 Seater Tempo Traveller in Delhi on Rent | Go India Cab",
  description:
    "Hire a 22 seater Tempo Traveller in Delhi for group tours, weddings, corporate trips and outstation travel. Share your date, route and passenger details for a quote.",
  alternates: {
    canonical: `${siteConfig.url}/22-seater-tempo-traveller-in-delhi/`,
  },
  robots: { index: true, follow: true },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "22 Seater Tempo Traveller on Rent in Delhi",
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
    "Hire a 22 seater Tempo Traveller in Delhi for family tours, corporate outings, wedding guest transfers, school trips, religious journeys and outstation travel.",
  url: `${siteConfig.url}/22-seater-tempo-traveller-in-delhi/`,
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
      name: "22 Seater Tempo Traveller in Delhi",
      item: `${siteConfig.url}/22-seater-tempo-traveller-in-delhi/`,
    },
  ],
};

const features = [
  "22 Passengers + 1 Driver",
  "Pushback Seats",
  "Full Air Conditioning",
  "Seat-Level AC Vents",
  "Mobile Charging Points",
  "Individual Reading Lights",
  "Six-Speaker Music System",
  "LED Ambient Lighting",
  "LED TV (variant-dependent)",
  "Sliding Curtains",
  "Ice Box & Water Bottles",
  "Luggage Space",
];

const useCases = [
  {
    title: "Wedding and Event Guest Transfers",
    body: "A 22-seater vehicle can move guests between hotels, wedding venues and transport hubs according to your event schedule. Share venue addresses, reporting times, number of trips and guest movement details when requesting a quote.",
  },
  {
    title: "Corporate Group Travel",
    body: "Corporate teams can use this vehicle for conferences, exhibitions, off-site meetings and employee outings across Delhi NCR. Provide the full itinerary and expected waiting time for an accurate quote.",
  },
  {
    title: "School and College Trips",
    body: "Schools and colleges can enquire about planned group outings, educational tours and sports events. Confirm the route, passenger count and luggage requirements before booking.",
  },
  {
    title: "Family Tours and Religious Journeys",
    body: "Families and pilgrimage groups travelling to Haridwar, Rishikesh, Vrindavan or other destinations can use this vehicle. Confirm route suitability and minimum running terms for your itinerary.",
  },
  {
    title: "Airport Transfers",
    body: "Airport transfers are a listed use case. Share the terminal, flight arrival or departure time, passenger count and luggage details to confirm vehicle suitability for IGI Airport or other Delhi terminals.",
  },
];

const routes = [
  { from: "Delhi", to: "Agra", approxKm: "~230 km" },
  { from: "Delhi", to: "Jaipur", approxKm: "~280 km" },
  { from: "Delhi", to: "Haridwar", approxKm: "~220 km" },
  { from: "Delhi", to: "Manali", approxKm: "~540 km" },
  { from: "Delhi", to: "Shimla", approxKm: "~350 km" },
  { from: "Delhi", to: "Rishikesh", approxKm: "~250 km" },
];

const faqs = [
  {
    question: "How many passengers can travel in a 22 seater Tempo Traveller?",
    answer:
      "The vehicle is configured for 22 passengers plus a driver. Confirm the exact seat layout and luggage arrangement for the specific vehicle assigned to your booking.",
  },
  {
    question: "What is the price of a 22 seater Tempo Traveller in Delhi?",
    answer:
      "Fares depend on the trip type, route, date and vehicle variant. Contact Go India Cab for the current approved rate. Always request a written quote that lists the local package, outstation rate per km, minimum daily running, extra-km/hour charges, driver allowance, toll, parking, state taxes and GST.",
  },
  {
    question: "Is the 22 seater Tempo Traveller air-conditioned?",
    answer:
      "The vehicle is described as fully air-conditioned with seat-level AC vents. Confirm the AC setup in the vehicle assigned to your booking.",
  },
  {
    question: "Does it have pushback seats and charging points?",
    answer:
      "Pushback seats and mobile charging points are listed on the page. Confirm availability in the exact vehicle variant being assigned to your trip.",
  },
  {
    question: "Can I hire a 22 seater Tempo Traveller for a wedding?",
    answer:
      "Yes. Wedding and event guest transportation are listed use cases. Share venue locations, reporting times, number of trips and guest movement schedule for a quote.",
  },
  {
    question: "Can I book it for outstation travel from Delhi?",
    answer:
      "Yes. The page lists outstation routes including Agra, Jaipur, Haridwar, Manali and Shimla. Confirm route availability, minimum daily running and applicable charges with the booking team.",
  },
  {
    question: "Are tolls, parking and state taxes included in the fare?",
    answer:
      "Toll, parking and state taxes are charged as per actuals and are not included in the base fare. Ask the team to itemise all inclusions and exclusions in the written quotation.",
  },
  {
    question: "Is a driver included in the booking?",
    answer:
      "Yes, a professional driver is included. Confirm the driver allowance, night charges and any stay requirements for outstation trips when requesting a quote.",
  },
  {
    question: "Can the 22 seater Tempo Traveller be booked for airport transfers?",
    answer:
      "Airport transfers are a listed use case. Share the terminal, flight timing, number of passengers and luggage details to check vehicle suitability.",
  },
  {
    question: "How can I confirm luggage capacity before booking?",
    answer:
      "The page describes luggage space but does not specify a bag count or volume. Share the number and approximate size of bags with the booking team and request confirmation before paying.",
  },
];

export default function Seater22Page() {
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
              { label: "22 Seater" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold text-dark mt-4">
            22 Seater Tempo Traveller in{" "}
            <span className="text-primary">Delhi</span> on Rent
          </h1>
          <p className="text-gray-text text-lg mt-4 max-w-2xl">
            Need to arrange comfortable transport for a large group? Hire a 22
            seater Tempo Traveller in Delhi from Go India Cab for family tours,
            corporate outings, wedding guest transfers, school trips, religious
            journeys and outstation travel.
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
              href={`https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2022%20seater%20Tempo%20Traveller%20in%20Delhi`}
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
            <div className="relative h-[250px] md:h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-border">
              <Image
                src="https://www.goindiacab.com/wp-content/uploads/2024/12/delhi.jpg.webp"
                alt="22 seater Tempo Traveller available for hire in Delhi — exterior view"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Hire for Large Groups */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Hire a 22 Seater Tempo Traveller in Delhi for Large Groups
              </h2>
              <p className="text-gray-text leading-relaxed">
                A 22-seater vehicle may suit groups that need more passenger
                capacity than a standard family cab. It can be considered for
                local sightseeing, office outings, wedding functions, educational
                trips and multi-day tours. Browse the full range on the{" "}
                <Link
                  href="/tempo-traveller-on-rent-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  Tempo Traveller on rent in Delhi
                </Link>{" "}
                page. Before confirming, ask the team to verify the exact seating
                arrangement, usable luggage space, vehicle dimensions and
                suitability for your route.
              </p>
            </section>

            {/* Seating, Comfort and Luggage */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                22 Seater Tempo Traveller Seating, Comfort and Luggage
              </h2>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Passenger Capacity and Seating Layout
              </h3>
              <p className="text-gray-text leading-relaxed mb-6">
                The vehicle is configured for 22 passengers plus a driver. The
                page describes pushback seats, a spacious aisle and legroom
                space. The actual seating layout can vary by vehicle variant.
                Confirm the exact configuration of the vehicle assigned to your
                booking.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">
                AC, Pushback Seats and Available Amenities
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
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
                Luggage Space – What to Confirm Before Booking
              </h3>
              <p className="text-gray-text leading-relaxed">
                Luggage space is available but the exact capacity varies by
                variant. Share the number and approximate size of bags with the
                booking team and request confirmation before paying. Luggage
                should not be treated as unlimited.
              </p>
            </section>

            {/* Pricing */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                22 Seater Tempo Traveller Price in Delhi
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
                Local Delhi Package
              </h3>
              <p className="text-gray-text leading-relaxed mb-5">
                A local package covers a fixed number of kilometres and hours
                within Delhi. Contact the team for the current local package
                rate, included kilometres and hours, and extra-km/hour charges.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Outstation Per-Kilometre Fare
              </h3>
              <p className="text-gray-text leading-relaxed mb-5">
                Outstation trips are charged per kilometre with a minimum daily
                running. The per-km rate and minimum running policy must be
                confirmed with the booking team for your specific route and date.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Driver Allowance, Tolls, Parking and Other Charges
              </h3>
              <p className="text-gray-text leading-relaxed">
                A driver allowance applies on outstation trips. Toll, parking
                and state tax charges are billed as per actuals and are not
                included in the base fare. Ask for a written quote that itemises
                all these charges, night/stay charges and GST before confirming.
              </p>
            </section>

            {/* Use Cases */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                Where Can You Use a 22 Seater Tempo Traveller?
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
                22 Seater Tempo Traveller vs 26 Seater Vehicle or Bus
              </h2>
              <p className="text-gray-text leading-relaxed mb-4">
                If your group is slightly smaller, a{" "}
                <Link
                  href="/20-seater-tempo-traveller-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  20 seater Tempo Traveller in Delhi
                </Link>{" "}
                may be more suitable. For a larger group, consider a{" "}
                <Link
                  href="/26-seater-tempo-traveller-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  26 seater Tempo Traveller in Delhi
                </Link>
                . If your group exceeds Tempo Traveller capacity or has bulky
                luggage, ask Go India Cab whether a{" "}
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
                How to Book a 22 Seater Tempo Traveller
              </h2>
              <ol className="space-y-4">
                {[
                  "Contact Go India Cab by phone, WhatsApp or the enquiry form on this page.",
                  "Share your travel date, pickup point, destination, passenger count and luggage requirements.",
                  "Confirm the exact vehicle capacity, seating layout, amenities and route suitability.",
                  "Request a written fare breakup including all extra charges, driver allowance and cancellation terms.",
                  "Confirm the pickup time, reporting point and driver contact details before travel.",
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
                Why Consider Go India Cab?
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
                Request a Quote for a 22 Seater Tempo Traveller
              </h2>
              <p className="text-gray-text text-sm mb-4">
                Share your route, travel date, passenger count and trip plan
                with Go India Cab to check vehicle availability and receive a
                written quote.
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
                  href={`https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2022%20seater%20Tempo%20Traveller%20in%20Delhi`}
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
                    href="/20-seater-tempo-traveller-in-delhi"
                    className="text-primary underline underline-offset-2 hover:text-primary/80"
                  >
                    20 seater Tempo Traveller in Delhi
                  </Link>{" "}
                  — slightly smaller capacity option
                </li>
                <li>
                  <Link
                    href="/26-seater-tempo-traveller-in-delhi"
                    className="text-primary underline underline-offset-2 hover:text-primary/80"
                  >
                    26 seater Tempo Traveller in Delhi
                  </Link>{" "}
                  — larger capacity option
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
                    Tempo Traveller for wedding guest transportation
                  </Link>{" "}
                  — wedding-specific options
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
        title="Frequently Asked Questions — 22 Seater Tempo Traveller in Delhi"
      />
    </div>
  );
}
