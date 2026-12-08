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
  title: "16 Seater Tempo Traveller on Rent in Delhi | Luxury & Comfortable Group Travel – Go India Cab",
  description:
    "Book a 16 Seater Tempo Traveller on Rent in Delhi for family tours, corporate outings, weddings and outstation trips. Standard, Luxury & Maharaja variants available. Transparent pricing, GPS-enabled vehicles.",
  alternates: {
    canonical: `${siteConfig.url}/16-seater-tempo-traveller-in-delhi/`,
  },
  robots: { index: true, follow: true },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Go India Cab",
  image: "https://www.goindiacab.com/wp-content/uploads/2025/07/Go-India-Logo.webp",
  "@id": `${siteConfig.url}/`,
  url: `${siteConfig.url}/16-seater-tempo-traveller-in-delhi`,
  telephone: "+919792000555",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "First Floor, WZ-69, Todapur Periphery Rd, Todapur",
    addressLocality: "New Delhi",
    addressRegion: "DL",
    postalCode: "110012",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "28.6139",
    longitude: "77.2090",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  sameAs: [
    "https://www.facebook.com/goindiacab/",
    "https://www.instagram.com/goindiacab",
    "https://x.com/goindiacab",
    "https://in.linkedin.com/company/goindiacab",
  ],
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: "16 Seater Tempo Traveller on Rent in Delhi",
      description: "Luxury 16 seater tempo traveller on rent in Delhi for local travel, outstation trips, corporate tours, family functions and group travel.",
    },
  },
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
      name: "16 Seater Tempo Traveller in Delhi",
      item: `${siteConfig.url}/16-seater-tempo-traveller-in-delhi/`,
    },
  ],
};

const features = [
  "16 Passengers + 1 Driver",
  "Premium Pushback Seats",
  "Full Air Conditioning",
  "Music System / LCD",
  "Luggage Space",
  "Icebox",
  "Professional Driver",
];

const useCases = [
  {
    title: "Family Trips and Group Holidays",
    body: "Keep an extended family or group together on a holiday without splitting across multiple cars. Share the number of passengers, luggage count and destination when requesting a quote.",
  },
  {
    title: "Corporate Outings and Events",
    body: "Coordinate employee travel for meetings, conferences, exhibitions and off-site events across Delhi NCR. Provide the full itinerary and expected waiting time for an accurate quote.",
  },
  {
    title: "Wedding Guest Transportation",
    body: "Transport guests between hotels, wedding venues, railway stations and airports according to your event schedule. Share venue addresses, reporting times and number of trips for a quote.",
  },
  {
    title: "Airport and Railway Station Transfers",
    body: "Organise group pickup and drop-off at IGI Airport or New Delhi Railway Station. Share the terminal, flight or train timing, passenger count and luggage details to confirm vehicle suitability.",
  },
  {
    title: "Religious and Outstation Tours",
    body: "Plan group journeys to pilgrimage destinations or outstation routes. Confirm route availability, vehicle suitability, minimum running and hill-route terms before booking.",
  },
];

const routes = [
  { from: "Delhi", to: "Agra", approxKm: "~230 km" },
  { from: "Delhi", to: "Jaipur", approxKm: "~280 km" },
  { from: "Delhi", to: "Haridwar", approxKm: "~220 km" },
  { from: "Delhi", to: "Rishikesh", approxKm: "~250 km" },
  { from: "Delhi", to: "Shimla", approxKm: "~350 km" },
  { from: "Delhi", to: "Manali", approxKm: "~540 km" },
];

const comparison = [
  {
    label: "12 Seater",
    capacity: "12 + 1 driver",
    suited: "Smaller groups, limited luggage",
    link: "/12-seater-tempo-traveller-in-delhi",
  },
  {
    label: "16 Seater",
    capacity: "16 + 1 driver",
    suited: "Medium groups, moderate luggage",
    link: "/16-seater-tempo-traveller-in-delhi",
  },
  {
    label: "20 Seater",
    capacity: "20 + 1 driver",
    suited: "Larger groups, more luggage space",
    link: "/20-seater-tempo-traveller-in-delhi",
  },
];

const faqs = [
  {
    question: "What is the cost of a 16 seater tempo traveller in Delhi?",
    answer: "Fare starts from ₹30 per km for outstation travelling and ₹6,500–₹7,000 for localities in Delhi.",
  },
  {
    question: "How many people can travel in a 16 seater tempo traveller?",
    answer: "The traveller can accommodate 16 people along with the driver.",
  },
  {
    question: "Is luxury 16 seater tempo traveller available in Delhi?",
    answer: "Yes, we have 16 Seater Luxury Tempo Traveller Delhi with premium seating and modern amenities.",
  },
  {
    question: "Can I book a 16 seater tempo traveller for outstation trips?",
    answer: "Yes, we cover all major destinations across North India.",
  },
  {
    question: "Are tolls and parking included in the fare?",
    answer: "Tolls, parking, and state taxes will be charged on the actual expenses.",
  },
  {
    question: "How early should I book a 16 seater traveller in Delhi?",
    answer: "We suggest booking a week ago in summer and festival season.",
  },
];

export default function Seater16Page() {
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
              { label: "16 Seater" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold text-dark mt-4">
            16 Seater Tempo Traveller in{" "}
            <span className="text-primary">Delhi</span>
          </h1>
          <p className="text-gray-text text-lg mt-4 max-w-2xl">
            Planning a family holiday, corporate outing, wedding function or
            outstation journey with a group? Hire a 16 seater Tempo Traveller
            in Delhi from Go India Cab and coordinate your journey in one
            vehicle.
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
              href={`https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2016%20seater%20Tempo%20Traveller%20in%20Delhi`}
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
                alt="16 seater air-conditioned Tempo Traveller available for rent in Delhi"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Hire for Group Travel */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Hire a 16 Seater Tempo Traveller in Delhi for Group Travel
              </h2>
              <p className="text-gray-text leading-relaxed">
                A 16-seater Tempo Traveller can suit medium-sized groups who
                want to travel together for local sightseeing, family holidays,
                corporate outings, wedding events, airport transfers or selected
                outstation journeys. Browse the full range on the{" "}
                <Link
                  href="/tempo-traveller-on-rent-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  Tempo Traveller on Rent in Delhi
                </Link>{" "}
                page. Before choosing the vehicle, consider the number of
                passengers, luggage volume, trip duration and whether the route
                requires any special vehicle arrangements.
              </p>
            </section>

            {/* Seating Capacity and Layout */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                16 Seater Tempo Traveller Seating Capacity and Layout
              </h2>
              <p className="text-gray-text leading-relaxed">
                The page lists a 16+1 seating capacity: 16 passengers plus a
                driver. Confirm the registered seating layout and exact
                passenger capacity of the assigned vehicle before booking.
                Luggage space can vary depending on the vehicle body and how
                many passengers are travelling. Share the number and
                approximate size of bags when requesting a quote.
              </p>
            </section>

            {/* Features and Amenities */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Features and Amenities
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {features.map((item, i) => (
                  <li key={i} className="flex items-center text-dark font-medium">
                    <Check className="w-5 h-5 text-accent mr-3 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-gray-text text-sm leading-relaxed">
                Confirm which amenities are available in the specific vehicle
                assigned to your trip. If you require seat-wise AC vents,
                charging points, reading lights, curtains or additional luggage
                storage, request written confirmation rather than assuming they
                are standard.
              </p>
            </section>

            {/* Pricing */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                16 Seater Tempo Traveller Price in Delhi
              </h2>

              <div className="flex gap-3 bg-primary-50 border border-primary-200 rounded-xl p-4 mb-6">
                <AlertCircle className="w-5 h-5 text-accent-ink shrink-0 mt-0.5" />
                <p className="text-accent-ink text-sm leading-relaxed">
                  Fares are subject to change. Contact Go India Cab for the
                  current approved rate before booking. Always request a written
                  itemised fare breakup.
                </p>
              </div>

              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
                  <thead className="bg-gray-light">
                    <tr>
                      <th className="text-left px-4 py-3 font-semibold text-dark">Trip Type</th>
                      <th className="text-left px-4 py-3 font-semibold text-dark">Fare</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Outstation Travel", "₹30/km – ₹35/km"],
                      ["Local Delhi (8 hrs / 80 km)", "Starting @ ₹6,500 – ₹7,000"],
                      ["Driver Night Charge", "₹500 per day"],
                      ["Extra Charges", "Toll, Parking, State Tax (Actuals)"],
                    ].map(([label, value], i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-light/50"}>
                        <td className="px-4 py-3 text-dark font-medium">{label}</td>
                        <td className="px-4 py-3 text-gray-text">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-gray-text text-sm leading-relaxed">
                Minimum 250 km/day for outstation trips. AC may not operate in steep hilly areas. Call us for exact pricing based on your route and travel plan.
              </p>
            </section>

            {/* Use Cases */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                When Should You Choose a 16 Seater Tempo Traveller?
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
                Popular Trips from Delhi
              </h2>
              <p className="text-gray-text leading-relaxed mb-6">
                Route availability, vehicle suitability, minimum running and
                hill-route terms should be confirmed for the actual travel date.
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
                12 Seater vs 16 Seater vs 20 Seater
              </h2>
              <p className="text-gray-text leading-relaxed mb-6">
                Compare the actual registered passenger capacity, luggage space,
                vehicle layout and total fare before selecting. Do not choose by
                seat count alone if the group has substantial luggage.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
                  <thead>
                    <tr className="bg-primary text-white">
                      <th className="text-left px-4 py-3 font-semibold">Option</th>
                      <th className="text-left px-4 py-3 font-semibold">Capacity</th>
                      <th className="text-left px-4 py-3 font-semibold">Best suited for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((row, i) => (
                      <tr key={i} className={i % 2 === 1 ? "bg-gray-light" : "bg-white"}>
                        <td className="px-4 py-3 font-medium">
                          <Link
                            href={row.link}
                            className="text-primary underline underline-offset-2 hover:text-primary/80"
                          >
                            {row.label} Tempo Traveller
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-gray-text">{row.capacity}</td>
                        <td className="px-4 py-3 text-gray-text">{row.suited}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-gray-text text-sm mt-4">
                For groups larger than 20 passengers, consider a{" "}
                <Link
                  href="/22-seater-tempo-traveller-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  22 seater Tempo Traveller in Delhi
                </Link>
                ,{" "}
                <Link
                  href="/26-seater-tempo-traveller-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  26 seater Tempo Traveller in Delhi
                </Link>{" "}
                or a{" "}
                <Link
                  href="/bus-rental-in-delhi"
                  className="text-primary underline underline-offset-2 hover:text-primary/80"
                >
                  bus rental in Delhi
                </Link>
                .
              </p>
            </section>

            {/* How to Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                How to Book a 16 Seater Tempo Traveller
              </h2>
              <ol className="space-y-4">
                {[
                  "Share your travel date and pickup location.",
                  "Provide destination, trip duration and passenger count.",
                  "Mention luggage quantity and any preferred amenities.",
                  "Request a complete fare breakup covering all inclusions and extra charges.",
                  "Confirm availability, cancellation terms and payment method.",
                  "Save your booking confirmation, driver contact and support number.",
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
                Why Book Through Go India Cab?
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
                Book a 16 Seater Tempo Traveller in Delhi
              </h2>
              <p className="text-gray-text text-sm mb-4">
                Share your travel date, pickup point, destination, passenger
                count and luggage details to check availability and receive a
                clear quote.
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
                  href={`https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2016%20seater%20Tempo%20Traveller%20in%20Delhi`}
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
                Explore Other Tempo Traveller Seating Options
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/tempo-traveller-on-rent-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                    Tempo Traveller on Rent in Delhi
                  </Link>{" "}— full fleet overview and all seater options
                </li>
                <li>
                  <Link href="/9-seater-tempo-traveller-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                    9 Seater Tempo Traveller in Delhi
                  </Link>{" "}— for smaller groups
                </li>
                <li>
                  <Link href="/12-seater-tempo-traveller-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                    12 Seater Tempo Traveller in Delhi
                  </Link>{" "}— slightly smaller capacity option
                </li>
                <li>
                  <Link href="/20-seater-tempo-traveller-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                    20 Seater Tempo Traveller in Delhi
                  </Link>{" "}— larger capacity option
                </li>
                <li>
                  <Link href="/22-seater-tempo-traveller-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                    22 Seater Tempo Traveller in Delhi
                  </Link>{" "}— for larger groups
                </li>
                <li>
                  <Link href="/26-seater-tempo-traveller-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                    26 Seater Tempo Traveller in Delhi
                  </Link>{" "}— largest Tempo Traveller option
                </li>
                <li>
                  <Link href="/bus-rental-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                    Bus Rental in Delhi
                  </Link>{" "}— for larger passenger groups
                </li>
                <li>
                  <Link href="/tempo-traveller-on-rent-for-weddings-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                    Tempo Traveller for Wedding in Delhi
                  </Link>{" "}— wedding-specific options
                </li>
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="border border-border rounded-2xl p-5 space-y-3">
                <p className="font-semibold text-dark text-sm">Need a quick answer?</p>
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
        title="Frequently Asked Questions — 16 Seater Tempo Traveller in Delhi"
      />
    </div>
  );
}
