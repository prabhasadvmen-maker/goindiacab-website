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
  title: "26 Seater Tempo Traveller in Delhi – Large Group Travel Made Easy",
  description:
    "Book a 26 Seater Tempo Traveller on Rent in Delhi for weddings, corporate events, school trips and outstation tours. Comfortable pushback seats, AC, GPS tracking and experienced drivers.",
  alternates: {
    canonical: `${siteConfig.url}/26-seater-tempo-traveller-in-delhi/`,
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: "How many people fit in the 26-seater tempo traveller?",
    answer: "The tempo traveller accommodates 26 persons and the driver comfortably.",
  },
  {
    question: "Is the luxury variant available in the 26-seater tempo traveller in Delhi?",
    answer: "Yes, the 26-seater tempo traveller in Delhi has a lavish touch with premium interiors.",
  },
  {
    question: "Can it survive long outstation trips?",
    answer: "Absolutely. It was first built with long-distance and multi-day itineraries in mind.",
  },
  {
    question: "Are tolls and state taxes included in fares?",
    answer: "These are not included in the fare and would be charged based on actual usage.",
  },
  {
    question: "How far in advance should I book?",
    answer: "At least 5-7 days in advance for peak seasons, weddings, long weekends.",
  },
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Go India Cab",
  image: "https://www.goindiacab.com/wp-content/uploads/2025/07/Go-India-Logo.webp",
  "@id": `${siteConfig.url}/`,
  url: `${siteConfig.url}/26-seater-tempo-traveller-in-delhi`,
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
      name: "26 Seater Tempo Traveller in Delhi",
      description: "Luxury 26 seater tempo traveller on rent in Delhi for local travel, outstation trips, corporate tours, weddings and group travel.",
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
      name: "26 Seater Tempo Traveller in Delhi",
      item: `${siteConfig.url}/26-seater-tempo-traveller-in-delhi/`,
    },
  ],
};

const features = [
  "26 Passengers + 1 Driver",
  "2×2 Pushback Seats",
  "Wide Centre Corridor",
  "Strong Air Conditioning",
  "Personal AC Vents",
  "Reading Lights & Charging Points",
  "Large Windows for Scenic Views",
  "High Roof Design",
  "Powerful Engine for Highways & Hills",
  "Smooth Suspension for Long Routes",
  "GPS Tracking",
  "Professional Driver",
];

const useCases = [
  {
    title: "Wedding Guest Transportation",
    body: "Get your guests efficiently to and from homes, hotels or venues. A 26-seater keeps everyone together and eliminates the coordination hassle of multiple cars.",
  },
  {
    title: "Corporate & MICE Travel",
    body: "Perfect for team outings, seminars, exhibitions and conferences. Professional, on-time service for corporate groups across Delhi NCR.",
  },
  {
    title: "School and College Trips",
    body: "Safe, spacious and dependable for educational tours. Confirm the route, passenger count and luggage requirements before booking.",
  },
  {
    title: "Religious & Spiritual Tours",
    body: "Ideal for yatras and temple visits for elders and families. Routes to Haridwar, Rishikesh, Vrindavan and other pilgrimage destinations.",
  },
  {
    title: "Tour Operators & Group Sightseeing",
    body: "One of the best vehicles for group sightseeing and package tours. Airport and railway station transfers also available.",
  },
];

const routes = [
  { from: "Delhi", to: "Jaipur", approxKm: "~280 km" },
  { from: "Delhi", to: "Agra & Mathura", approxKm: "~230 km" },
  { from: "Delhi", to: "Haridwar & Rishikesh", approxKm: "~250 km" },
  { from: "Delhi", to: "Shimla & Manali", approxKm: "~350–540 km" },
  { from: "Delhi", to: "Amritsar", approxKm: "~450 km" },
  { from: "Delhi", to: "Nainital & Mussoorie", approxKm: "~310 km" },
];

export default function Seater26Page() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={localBusinessSchema} />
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
            <span className="text-primary">Delhi</span> – Large Group Travel Made Easy
          </h1>
          <p className="text-gray-text text-lg mt-4 max-w-2xl">
            Planning a trip for a large group? Go India Cab offers premium 26 Seater Tempo Traveller on Rent in Delhi, designed for big families, corporate teams, wedding guests, school trips and outstation tours. Comfort, safety and affordability — all in one vehicle.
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

            {/* Section: Who Should Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Who Should Book a 26 Seater Tempo Traveller?
              </h2>
              <p className="text-gray-text leading-relaxed mb-4">
                Hiring a 26-seater traveller in Delhi is the best solution for a large group that cannot fit in two separate cars but does not require a full-sized bus. It is perfect for:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Wedding guest transportation",
                  "Corporate events and conferences",
                  "School and college trips",
                  "Religious Yatras and pilgrimages",
                  "Groups and tour operators",
                  "Airport and railway station transfers",
                  "Outstation tours across northern India",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-dark font-medium">
                    <Check className="w-5 h-5 text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-gray-text leading-relaxed mt-4">
                Travelling as a group increases coordination, reduces costs and enhances the overall travel experience. For a smaller group, consider a{" "}
                <Link href="/22-seater-tempo-traveller-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">22 seater Tempo Traveller in Delhi</Link>.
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
                26 Seater Tempo Traveller on Rent Delhi – Pricing Overview
              </h2>

              <div className="flex gap-3 bg-primary-50 border border-primary-200 rounded-xl p-4 mb-6">
                <AlertCircle className="w-5 h-5 text-accent-ink shrink-0 mt-0.5" />
                <p className="text-accent-ink text-sm leading-relaxed">
                  We follow a transparent pricing policy with no hidden surprises. Contact Go India Cab for the current approved rate and always request a written fare breakup.
                </p>
              </div>

              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
                  <thead className="bg-gray-light">
                    <tr>
                      <th className="text-left px-4 py-3 font-semibold text-dark">Fare Component</th>
                      <th className="text-left px-4 py-3 font-semibold text-dark">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Outstation Charges", "Starting from ₹35.00 per km"],
                      ["Driver Allowance", "₹500 per day"],
                      ["Toll, Parking & State Permits", "As per actual (not included)"],
                      ["Minimum Running", "250 km/day"],
                    ].map(([label, value], i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-light/50"}>
                        <td className="px-4 py-3 text-dark font-medium">{label}</td>
                        <td className="px-4 py-3 text-gray-text">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-gray-text leading-relaxed">
                Contact us for the best quote for long-duration tours, corporate accounts, wedding bookings and school or institutional bookings.
              </p>
            </section>

            {/* Section: Use Cases */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                26 Seater Traveller Hire Delhi – Best for Special Occasions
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
                  "Contact Us — Call, WhatsApp, or submit an inquiry online.",
                  "Share Travel Details — Pickup point, travel dates, destination & group size.",
                  "Get Instant Quote — Clear pricing with no hidden charges.",
                  "Confirm Booking — Multiple payment options available.",
                  "Enjoy the Journey — Vehicle arrives on time with an experienced driver.",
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

            {/* Section: Safety */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Safety, Hygiene & Maintenance
              </h2>
              <ul className="space-y-3">
                {[
                  "All vehicles are serviced regularly.",
                  "Interior sanitisation after every trip.",
                  "Emergency kits and fire extinguishers on board.",
                  "Seat belts provided in luxury models.",
                  "GPS tracking fitted on all vehicles for better security.",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-text">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            {/* Section: Why Go India Cab */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Why Go India Cab for 26 Seater Tempo Traveller on Rent Delhi?
              </h2>
              <ul className="space-y-3">
                {[
                  "10+ years of industry experience.",
                  "Large, well-maintained fleet with luxury & standard options.",
                  "Competitive pricing with transparent fare quotes.",
                  "24×7 customer support.",
                  "Emergency replacement guarantee.",
                  "Trusted by corporates, families & tour operators.",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-text">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            {/* Mid-page CTA */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-dark mb-2">
                Book 26 Seater Tempo Traveller in Delhi Today
              </h2>
              <p className="text-gray-text text-sm mb-4">
                Travel Together. Travel Comfortably. Travel Economically. Share your route, travel date and group size to check availability and get an instant quote.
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
