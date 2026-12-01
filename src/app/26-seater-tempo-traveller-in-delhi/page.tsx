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
  title: "26 Seater Tempo Traveller in Delhi on Rent | Go India Cab",
  description:
    "Hire a 26 seater Tempo Traveller in Delhi for weddings, corporate events, school trips and outstation tours. Share your date, route and group details for a quote.",
  alternates: {
    canonical: `${siteConfig.url}/26-seater-tempo-traveller-in-delhi/`,
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: "How many passengers can travel in a 26 seater Tempo Traveller?",
    answer:
      "The vehicle is configured for 26 passengers plus a driver. Confirm the actual seating layout and luggage arrangement for the specific vehicle assigned to your booking.",
  },
  {
    question: "What is the price of a 26 seater Tempo Traveller in Delhi?",
    answer:
      "Fares depend on the trip type, route, date and vehicle variant. Contact Go India Cab for the current approved rate. Request a written quote that lists the local package, outstation rate per km, minimum daily running, extra-km/hour charges, driver allowance, toll, parking, state permits and GST.",
  },
  {
    question: "Is the 26 seater Tempo Traveller air-conditioned?",
    answer:
      "The vehicle is described as fully air-conditioned with personal AC vents. Confirm the AC setup in the vehicle assigned to your booking.",
  },
  {
    question: "Does it have pushback seats?",
    answer:
      "The vehicle is listed with 2×2 pushback seats. Confirm the exact seating layout and seat configuration before booking.",
  },
  {
    question: "Is luggage space available for 26 passengers?",
    answer:
      "Luggage space is available, but the exact capacity varies by vehicle variant. Share the number and size of bags with the booking team to confirm whether the vehicle can accommodate your group's luggage.",
  },
  {
    question: "Can I hire a 26 seater Tempo Traveller for wedding guest transportation?",
    answer:
      "Yes. Wedding guest transfers are a common use case. Share the venue addresses, reporting times, number of trips and guest schedule when requesting a quote.",
  },
  {
    question: "Can I book a 26 seater Tempo Traveller for outstation travel from Delhi?",
    answer:
      "Yes. Popular routes include Delhi to Jaipur, Agra, Rishikesh, Manali, Shimla and Nainital. Confirm date-specific availability, minimum daily running and any hill-route terms with the booking team.",
  },
  {
    question: "What is the minimum daily running for outstation trips?",
    answer:
      "A minimum daily running of 250 km applies to outstation bookings. Confirm whether this policy applies to your specific route and booking date.",
  },
  {
    question: "Are tolls, parking and state permits included in the fare?",
    answer:
      "Toll, parking and state permit charges are billed as per actuals and are not included in the base fare. Request an itemised written quote before confirming your booking.",
  },
  {
    question: "How early should I book a 26 seater Tempo Traveller?",
    answer:
      "Book at least 5–7 days in advance during peak seasons, wedding dates and long weekends. For fixed event schedules or large group itineraries, enquire as early as possible.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "26 Seater Tempo Traveller on Rent in Delhi",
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
    "Hire a 26 seater Tempo Traveller in Delhi for weddings, corporate events, school trips, religious tours and outstation journeys.",
  url: `${siteConfig.url}/26-seater-tempo-traveller-in-delhi/`,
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
      name: "26 Seater Tempo Traveller in Delhi",
      item: `${siteConfig.url}/26-seater-tempo-traveller-in-delhi/`,
    },
  ],
};

const features = [
  "26 Passengers + 1 Driver",
  "2×2 Pushback Seats",
  "Full Air Conditioning",
  "Personal AC Vents",
  "Individual Reading Lights",
  "Charging Points",
  "Six-Speaker Sound System",
  "LED TV (variant-dependent)",
  "Sliding Curtains",
  "Large Windows & High Roof",
  "Luggage Space",
  "Professional Driver",
];

const useCases = [
  {
    title: "Wedding Guest Transfers and Events",
    body: "A 26-seater vehicle can move guests between hotels, wedding venues and transport hubs according to your event schedule. Share the venue addresses, reporting times, number of trips and guest count when requesting a quote.",
  },
  {
    title: "Corporate Events and Conferences",
    body: "Corporate teams use this vehicle for conferences, exhibitions, off-site meetings and employee outings across Delhi NCR. Provide the full itinerary and expected waiting time for an accurate quote.",
  },
  {
    title: "School and College Trips",
    body: "Schools and colleges can enquire about planned group outings, educational tours and sports events. Confirm the route, passenger count and luggage requirements before booking.",
  },
  {
    title: "Religious Tours and Pilgrimages",
    body: "Pilgrimage groups travelling to Haridwar, Rishikesh, Vrindavan or other religious destinations can use this vehicle. Confirm route suitability and minimum running terms for your itinerary.",
  },
  {
    title: "Tour Operators and Airport Transfers",
    body: "Tour operators can enquire about group itineraries. For airport or railway station transfers, share the flight or train details, passenger count and luggage to confirm vehicle suitability.",
  },
];

const routes = [
  { from: "Delhi", to: "Jaipur", approxKm: "~280 km" },
  { from: "Delhi", to: "Agra", approxKm: "~230 km" },
  { from: "Delhi", to: "Rishikesh", approxKm: "~250 km" },
  { from: "Delhi", to: "Manali", approxKm: "~540 km" },
  { from: "Delhi", to: "Shimla", approxKm: "~350 km" },
  { from: "Delhi", to: "Nainital", approxKm: "~310 km" },
];

export default function Seater26Page() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Hero / Search */}
      <div className="bg-gray-light py-12 md:py-16 border-b border-border">
        <Container>
          <Breadcrumb
            items={[
              { label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" },
              { label: "26 Seater" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold text-dark mt-4">
            26 Seater Tempo Traveller in{" "}
            <span className="text-primary">Delhi</span> on Rent
          </h1>
          <p className="text-gray-text text-lg mt-4 max-w-2xl">
            Planning transport for a large group in Delhi? Hire a 26 seater
            Tempo Traveller from Go India Cab for wedding guest transfers,
            corporate events, school outings, religious tours, airport transfers
            and outstation journeys.
          </p>
          {/* Above-the-fold CTAs */}
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={`tel:${siteConfig.phone.booking1}`}
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition"
            >
              <Phone className="w-4 h-4" />
              Call {siteConfig.phone.booking1}
            </a>
            <a
              href={`https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2026%20seater%20Tempo%20Traveller%20in%20Delhi`}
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
                alt="26 seater Tempo Traveller available for hire in Delhi — exterior view"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Section: Hire for Large Groups */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Hire a 26 Seater Tempo Traveller in Delhi for Large Groups
              </h2>
              <p className="text-gray-text leading-relaxed">
                A 26-seater vehicle may be suitable when your group needs more
                capacity than a smaller{" "}
                <Link
                  href="/tempo-traveller-on-rent-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  Tempo Traveller on rent in Delhi
                </Link>
                . It can be considered for conferences, employee outings,
                wedding functions, educational trips, pilgrimage groups and
                tour-operator itineraries. If your group has substantial luggage
                or is travelling on a hilly or narrow route, ask the booking
                team to confirm vehicle dimensions, luggage arrangement and
                route suitability before paying.
              </p>
            </section>

            {/* Section: Seating, Comfort and Luggage */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                26 Seater Tempo Traveller Seating, Comfort and Luggage
              </h2>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Passenger Capacity and Seating Layout
              </h3>
              <p className="text-gray-text leading-relaxed mb-6">
                The vehicle is configured for 26 passengers plus a driver, with
                a 2×2 pushback seat arrangement and a centre corridor. The
                actual seating layout and luggage space can vary by vehicle
                variant. Confirm the exact configuration of the vehicle assigned
                to your booking.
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

              <h3 className="text-xl font-semibold text-dark mb-3">
                Luggage Space and Group Suitability
              </h3>
              <p className="text-gray-text leading-relaxed">
                Luggage space is available but the exact capacity varies by
                variant. Share the number and size of bags with the booking team
                to confirm whether the vehicle can accommodate your group's
                luggage before confirming.
              </p>
            </section>

            {/* Section: Pricing */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                26 Seater Tempo Traveller Price in Delhi
              </h2>

              {/* Fare transparency notice */}
              <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-amber-800 text-sm leading-relaxed">
                  Fares are subject to change. Contact Go India Cab for the
                  current approved rate before booking. Always request a written
                  fare breakup.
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
                Outstation Fare and Minimum Running
              </h3>
              <p className="text-gray-text leading-relaxed mb-5">
                Outstation trips are charged per kilometre with a minimum daily
                running of 250 km. The per-km rate and minimum running policy
                must be confirmed with the booking team for your specific route
                and date.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Driver Allowance, Toll, Parking and State Permit Charges
              </h3>
              <p className="text-gray-text leading-relaxed">
                A driver allowance of ₹500/day applies on outstation trips.
                Toll, parking and state permit charges are billed as per actuals
                and are not included in the base fare. Ask for a written quote
                that itemises all these charges, night/stay charges and GST
                before confirming.
              </p>
            </section>

            {/* Section: Use Cases */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                Where Can You Use a 26 Seater Tempo Traveller?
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

            {/* Section: Popular Routes */}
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

            {/* Section: Comparison */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                26 Seater Tempo Traveller vs Mini Bus or Full-Size Bus
              </h2>
              <p className="text-gray-text leading-relaxed mb-4">
                A 26-seater Tempo Traveller may suit a group that needs a
                mid-to-large passenger capacity. If your group is larger, has
                bulky luggage, or needs a different seating arrangement, ask Go
                India Cab whether a{" "}
                <Link
                  href="/bus-rental-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  bus rental in Delhi
                </Link>{" "}
                is more suitable. Compare the actual passenger seats, luggage
                space, route access, total fare and trip duration rather than
                choosing by vehicle label alone.
              </p>
              <p className="text-gray-text leading-relaxed">
                For a slightly smaller group, consider a{" "}
                <Link
                  href="/22-seater-tempo-traveller-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  22 seater Tempo Traveller in Delhi
                </Link>{" "}
                or a{" "}
                <Link
                  href="/20-seater-tempo-traveller-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  20 seater Tempo Traveller in Delhi
                </Link>
                .
              </p>
            </section>

            {/* Section: How to Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                How to Book a 26 Seater Tempo Traveller
              </h2>
              <ol className="space-y-4">
                {[
                  "Contact Go India Cab by phone, WhatsApp or the enquiry form on this page.",
                  "Share the travel date, pickup point, destination, passenger count and luggage requirements.",
                  "Confirm the actual seating layout, vehicle amenities, route suitability and luggage arrangement.",
                  "Request a written fare breakup including minimum running, extra-km/hour charges, driver allowance, toll, parking, state permits and GST.",
                  "Confirm payment terms, cancellation policy, pickup time and driver contact details before travel.",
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

            {/* Section: Why Go India Cab */}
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
                Request a Quote for a 26 Seater Tempo Traveller
              </h2>
              <p className="text-gray-text text-sm mb-4">
                Share your route, travel date, group size and trip plan with Go
                India Cab to check vehicle availability and receive a written
                quote.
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
                  href={`https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2026%20seater%20Tempo%20Traveller%20in%20Delhi`}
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
                  — slightly smaller capacity option
                </li>
                <li>
                  <Link
                    href="/20-seater-tempo-traveller-in-delhi"
                    className="text-primary underline underline-offset-2 hover:text-primary/80"
                  >
                    20 seater Tempo Traveller in Delhi
                  </Link>{" "}
                  — for medium-sized groups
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
                    Tempo Traveller for weddings in Delhi
                  </Link>{" "}
                  — wedding guest transportation options
                </li>
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />

              {/* Quick contact card */}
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

      {/* FAQ Section with schema */}
      <FAQSection
        faqs={faqs}
        title="Frequently Asked Questions — 26 Seater Tempo Traveller in Delhi"
      />
    </div>
  );
}
