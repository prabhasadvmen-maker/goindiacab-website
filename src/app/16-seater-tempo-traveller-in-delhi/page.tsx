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
  title: "16 Seater Tempo Traveller in Delhi on Rent | Go India Cab",
  description:
    "Hire a 16 seater Tempo Traveller in Delhi for family tours, corporate outings, weddings and outstation trips. Check availability and get a clear fare quote.",
  alternates: {
    canonical: `${siteConfig.url}/16-seater-tempo-traveller-in-delhi/`,
  },
  robots: { index: true, follow: true },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "16 Seater Tempo Traveller on Rent in Delhi",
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
    "Hire a 16 seater Tempo Traveller in Delhi for family tours, corporate outings, wedding guest transfers, airport transfers and outstation journeys.",
  url: `${siteConfig.url}/16-seater-tempo-traveller-in-delhi/`,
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
    question: "How many passengers can travel in a 16 seater Tempo Traveller?",
    answer:
      "The vehicle is listed as 16+1 capacity: 16 passengers plus a driver. Confirm the actual registered seating configuration of the assigned vehicle before booking.",
  },
  {
    question: "What is the price of a 16 seater Tempo Traveller in Delhi?",
    answer:
      "Fares vary by trip type, route, date and vehicle variant. Contact Go India Cab for the current approved rate. Always request a written quote listing the local package, outstation rate per km, minimum daily running, extra-km/hour charges, driver allowance, toll, state taxes, parking and GST.",
  },
  {
    question: "Is the 16 seater Tempo Traveller air-conditioned?",
    answer:
      "The page describes fully air-conditioned interiors. Confirm the AC configuration in the specific vehicle assigned to your booking.",
  },
  {
    question: "Does the vehicle have pushback seats and an LCD or music system?",
    answer:
      "These features are listed on the page. Confirm the exact amenities available in the vehicle assigned to your booking before paying.",
  },
  {
    question: "Is there enough luggage space for 16 passengers?",
    answer:
      "The page describes ample luggage space, but usable capacity depends on the vehicle layout and bag sizes. Share your luggage count and approximate dimensions when requesting a quote.",
  },
  {
    question: "Can I hire a 16 seater Tempo Traveller for outstation travel from Delhi?",
    answer:
      "Yes. The page is positioned for group and outstation travel. Confirm route availability, vehicle suitability and the minimum daily kilometre requirement with the booking team.",
  },
  {
    question: "Are tolls, parking and state taxes included in the fare?",
    answer:
      "Do not assume they are included. Request a written fare breakup that clearly identifies tolls, parking, state taxes, permits and driver charges.",
  },
  {
    question: "Can I book a 16 seater Tempo Traveller for weddings or corporate outings?",
    answer:
      "Yes. These are listed use cases. Confirm vehicle availability, schedule, waiting time, pickup points and any event-specific charges when requesting a quote.",
  },
  {
    question: "How do I choose between a 12 seater and a 16 seater Tempo Traveller?",
    answer:
      "Compare passenger count, luggage space, seating layout and total fare. A 12-seater may suit a smaller group; a 16-seater can be considered for a medium-sized group. Confirm the legal passenger capacity of the specific vehicle before booking.",
  },
  {
    question: "How do I book a 16 seater Tempo Traveller in Delhi?",
    answer:
      "Share your travel date, pickup point, destination, passenger count and luggage details. Confirm vehicle availability, amenities, complete fare breakup and payment terms before finalising.",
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

              <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-amber-800 text-sm leading-relaxed">
                  Fares are subject to change. Contact Go India Cab for the
                  current approved rate before booking. Always request a written
                  itemised fare breakup.
                </p>
              </div>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Local Delhi Rental Package
              </h3>
              <p className="text-gray-text leading-relaxed mb-5">
                A local package covers a fixed number of kilometres and hours
                within Delhi. Contact the team for the current local package
                rate, included kilometres and hours, extra-kilometre and
                extra-hour charges, waiting rules, parking and any late-night or
                event-related charges.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Outstation Rental Charges
              </h3>
              <p className="text-gray-text leading-relaxed mb-5">
                Outstation trips are charged per kilometre with a minimum daily
                running. Confirm the applicable per-km rate, minimum daily
                kilometres, round-trip distance calculation and driver
                allowance. Tolls, state taxes, parking, permits and night
                charges should be confirmed as included or payable extra.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">
                Fare Inclusions and Additional Charges
              </h3>
              <p className="text-gray-text leading-relaxed">
                Ask for a written total estimate before booking. Confirm
                whether GST, driver night allowance, hill-route surcharges and
                state permits are included in the quoted fare or billed as
                actuals.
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
