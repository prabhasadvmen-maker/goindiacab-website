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
  title: "12 Seater Tempo Traveller on Rent in Delhi | Luxury & Affordable Travellers – Go India Cab",
  description:
    "Book a 12 Seater Tempo Traveller on Rent in Delhi for family tours, weddings, corporate travel, airport transfers and outstation trips. Standard, Luxury & Maharaja variants. Transparent pricing, GPS-enabled vehicles, 24×7 support.",
  alternates: {
    canonical: `${siteConfig.url}/12-seater-tempo-traveller-in-delhi/`,
  },
  robots: { index: true, follow: true },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Go India Cab",
  image: "https://www.goindiacab.com/wp-content/uploads/2025/07/Go-India-Logo.webp",
  "@id": `${siteConfig.url}/`,
  url: `${siteConfig.url}/12-seater-tempo-traveller-in-delhi`,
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
      name: "12 Seater Tempo Traveller on Rent in Delhi",
      description: "Luxury 12 seater tempo traveller on rent in Delhi for local travel, outstation trips, corporate tours, family outings and group travel.",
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
      name: "12 Seater Tempo Traveller in Delhi",
      item: `${siteConfig.url}/12-seater-tempo-traveller-in-delhi/`,
    },
  ],
};

const variants = [
  {
    title: "Standard 12 Seater Tempo Traveller",
    desc: "12+1 seating with pushback seats and a clean, maintained interior. AC and non-AC options may be available — confirm the configuration and whether the quoted fare differs by variant.",
  },
  {
    title: "Luxury 12 Seater Tempo Traveller",
    desc: "Described with 2×1 pushback seating, individual charging points, bottle holders and reading lights. Confirm the exact layout and amenities of the assigned vehicle before booking.",
  },
  {
    title: "Maharaja 12 Seater Tempo Traveller",
    desc: "Premium seats with additional legroom, plush interiors, music system and AC vents. Confirm actual seating layout, vehicle photographs and availability for your date.",
  },
];

const features = [
  "12 Passengers + 1 Driver",
  "Pushback / Reclining Seats",
  "Air Conditioning",
  "Music System / LCD",
  "Individual Charging Points",
  "Reading Lights",
  "Curtains",
  "Luggage Space",
  "Icebox",
  "First Aid Kit",
  "Professional Driver",
];

const useCases = [
  {
    title: "Delhi Local Sightseeing",
    body: "Organise group visits to India Gate, Qutub Minar, Red Fort, Lotus Temple and Akshardham, subject to pickup and parking arrangements at each site.",
  },
  {
    title: "Airport and Railway Station Transfers",
    body: "Plan group arrivals and departures at IGI Airport or New Delhi Railway Station. Share flight or train details, terminal, passenger count and luggage quantity to confirm suitability.",
  },
  {
    title: "Family Trips and Pilgrimages",
    body: "Arrange group travel to Mathura–Vrindavan, Haridwar, Rishikesh and other confirmed routes. Confirm route availability and vehicle suitability before booking.",
  },
  {
    title: "Corporate Travel and Events",
    body: "Coordinate team outings, conferences, exhibitions and office events across Delhi NCR. Provide the full itinerary and expected waiting time for an accurate quote.",
  },
  {
    title: "Wedding Guest Transportation",
    body: "Move guests between hotels, venues, railway stations and airports according to your event schedule. Share venue addresses, reporting times and number of trips for a quote.",
  },
];

const routes = [
  { from: "Delhi", to: "Manali", approxKm: "~540 km" },
  { from: "Delhi", to: "Shimla", approxKm: "~350 km" },
  { from: "Delhi", to: "Jaipur", approxKm: "~280 km" },
  { from: "Delhi", to: "Agra", approxKm: "~230 km" },
  { from: "Delhi", to: "Rishikesh", approxKm: "~250 km" },
  { from: "Delhi", to: "Haridwar", approxKm: "~220 km" },
  { from: "Delhi", to: "Mussoorie", approxKm: "~290 km" },
  { from: "Delhi", to: "Nainital", approxKm: "~310 km" },
  { from: "Delhi", to: "Amritsar", approxKm: "~450 km" },
  { from: "Delhi", to: "Chandigarh", approxKm: "~250 km" },
];

const comparison = [
  { label: "9 Seater", capacity: "9 + 1", suited: "Small groups, light luggage", link: "/9-seater-tempo-traveller-in-delhi" },
  { label: "12 Seater", capacity: "12 + 1", suited: "Small-medium groups, moderate luggage", link: "/12-seater-tempo-traveller-in-delhi" },
  { label: "16 Seater", capacity: "16 + 1", suited: "Medium groups", link: "/16-seater-tempo-traveller-in-delhi" },
  { label: "20 Seater", capacity: "20 + 1", suited: "Larger groups", link: "/20-seater-tempo-traveller-in-delhi" },
];

const faqs = [
  {
    question: "How much does a 12 Seater Tempo Traveller in Delhi be charged?",
    answer: "It differs from ₹27/km for the outstation trip or ₹5,500–₹6,000 for the services of the vehicle in the city.",
  },
  {
    question: "How many people are there in a 12 seater traveller?",
    answer: "It can have 12 passengers and 1 driver together.",
  },
  {
    question: "Do you have luxury 12 seater tempo travelers in Delhi?",
    answer: "Yes, we provide 12 Seater Luxury Tempo Traveller Delhi with premium seats, AC, LED lights, music system & more.",
  },
  {
    question: "Can I book a 12 seater traveler for outstation trips?",
    answer: "Absolutely! 12 Seaters GPS-Tempo Travellers are available from Delhi to Shimla, Manali, Agra, Jaipur, Haridwar, Rishikesh, Amritsar and all other major outstations.",
  },
  {
    question: "Is there a km minimum for outstation itinerary?",
    answer: "Yes, minimum 250 km/day applies for outstation trips.",
  },
  {
    question: "Does the billing exclude the toll, parking & state tax?",
    answer: "Yes, toll, parking and state taxes are charged separately as per actuals.",
  },
  {
    question: "How long before I rent a 12 Seater Traveller in Delhi?",
    answer: "For 3 to 5 days in advance, usually happening on weekends, weddings, or festivals.",
  },
  {
    question: "Do you provide airport pick-up & drop?",
    answer: "Certainly! We have available comfortable airport transfer tempo traveller vehicles for groups with luggage.",
  },
];

export default function Seater12Page() {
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
              { label: "12 Seater" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold text-dark mt-4">
            12 Seater Tempo Traveller in <span className="text-primary">Delhi</span>
          </h1>
          <p className="text-gray-text text-lg mt-4 max-w-2xl">
            Planning a family holiday, corporate outing, wedding function or
            outstation journey with a group? Hire a 12 seater Tempo Traveller
            in Delhi from Go India Cab and keep your group together in one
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
              href="https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2012%20seater%20Tempo%20Traveller%20in%20Delhi"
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

            <div className="relative h-[250px] md:h-[400px] w-full rounded-2xl overflow-hidden border border-border">
              <Image
                src="https://www.goindiacab.com/wp-content/uploads/2024/12/delhi.jpg.webp"
                alt="12 seater Tempo Traveller available for rent in Delhi"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Hire for Group Travel */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Hire a 12 Seater Tempo Traveller in Delhi for Group Travel
              </h2>
              <p className="text-gray-text leading-relaxed">
                A 12-seater Tempo Traveller is designed for group journeys where
                a regular car may not provide enough seats. It can be suitable
                for family tours, airport transfers, corporate outings, wedding
                guest movement, sightseeing and selected outstation trips.
                Browse the full range on the{" "}
                <Link href="/tempo-traveller-on-rent-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                  Tempo Traveller on Rent in Delhi
                </Link>{" "}
                page. Choose the vehicle based on the number of passengers,
                luggage volume, journey duration and comfort preferences.
              </p>
            </section>

            {/* Seating Capacity */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                12 Seater Tempo Traveller Seating Capacity and Layout
              </h2>
              <p className="text-gray-text leading-relaxed">
                Go India Cab lists the vehicle as 12 passengers plus 1 driver.
                Confirm the exact registered seating configuration of the
                vehicle assigned to your booking. Seating layout and luggage
                capacity may vary by model and interior configuration. If your
                group includes children, senior citizens or passengers who need
                easier access, mention this while requesting a quote.
              </p>
            </section>

            {/* Variants */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                Types of 12 Seater Tempo Travellers Available
              </h2>
              <p className="text-gray-text leading-relaxed mb-6">
                The page lists three options. Availability and specifications
                should be confirmed before booking. Ask for photographs of the
                actual vehicle and a written list of included features.
              </p>
              <div className="space-y-5">
                {variants.map((v, i) => (
                  <div key={i} className="border border-border rounded-xl p-5">
                    <h3 className="text-lg font-semibold text-dark mb-2">{v.title}</h3>
                    <p className="text-gray-text text-sm leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Features */}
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
                Amenities vary by vehicle and variant. Confirm air conditioning,
                seat-wise AC vents, reclining seats, charging points, reading
                lights, curtains, music system, LED screen, luggage space and
                safety equipment with the booking team. Do not assume every
                feature is standard on every 12-seater.
              </p>
            </section>

            {/* Pricing */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                12 Seater Tempo Traveller Price in Delhi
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
                      <th className="text-left px-4 py-3 font-semibold text-dark">Pricing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Per Km Charges (Outstation)", "₹27/km – ₹33/km (vehicle type dependent)"],
                      ["Local Delhi (8 hours / 80 km)", "Starting @ ₹5,500 – ₹6,000"],
                      ["Driver Night Charge", "₹500/day"],
                      ["Extra Charges", "Toll, State Tax, Parking (Actuals)"],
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
                Minimum 250 km/day for outstation trips. AC may not operate in steep hilly areas. Parking & toll charged as per actuals. Call us for the best quote.
              </p>
            </section>

            {/* Use Cases */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                Where Can You Use a 12 Seater Tempo Traveller?
              </h2>
              <div className="space-y-6">
                {useCases.map((uc, i) => (
                  <div key={i}>
                    <h3 className="text-xl font-semibold text-dark mb-2">{uc.title}</h3>
                    <p className="text-gray-text leading-relaxed">{uc.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Popular Routes */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Popular Outstation Trips from Delhi
              </h2>
              <p className="text-gray-text leading-relaxed mb-6">
                Confirm route availability, vehicle suitability, minimum running
                and hill-route terms for the actual travel date. For hill routes,
                confirm seasonal road conditions, permits and any local transport
                restrictions.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {routes.map((r, i) => (
                  <div key={i} className="border border-border rounded-xl p-4 text-center">
                    <p className="font-semibold text-dark text-sm">{r.from} → {r.to}</p>
                    <p className="text-gray-text text-xs mt-1">{r.approxKm}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Comparison table */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Compare Other Tempo Traveller Seating Options
              </h2>
              <p className="text-gray-text leading-relaxed mb-6">
                Compare actual registered passenger capacity, luggage space,
                vehicle layout and total fare before selecting.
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
                          <Link href={row.link} className="text-primary underline underline-offset-2 hover:text-primary/80">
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
                For larger groups also consider a{" "}
                <Link href="/22-seater-tempo-traveller-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">22 seater Tempo Traveller in Delhi</Link>,{" "}
                <Link href="/26-seater-tempo-traveller-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">26 seater Tempo Traveller in Delhi</Link>{" "}
                or a{" "}
                <Link href="/bus-rental-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">bus rental in Delhi</Link>.
              </p>
            </section>

            {/* How to Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                How to Book a 12 Seater Tempo Traveller
              </h2>
              <ol className="space-y-4">
                {[
                  "Share your travel date and pickup location.",
                  "Provide destination, trip duration and passenger count.",
                  "Mention luggage quantity and preferred variant (Standard, Luxury or Maharaja).",
                  "Request vehicle photos, amenities list and a complete fare breakup.",
                  "Confirm availability, inclusions, cancellation terms and payment method.",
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
                Why Choose Go India Cab?
              </h2>
              <ul className="space-y-3">
                {[
                  "Multiple variants — Standard, Luxury and Maharaja — subject to availability.",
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
                Verify all operational claims with the booking team before confirming.
              </p>
            </section>

            {/* Mid-page CTA */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-dark mb-2">
                Book a 12 Seater Tempo Traveller in Delhi
              </h2>
              <p className="text-gray-text text-sm mb-4">
                Share your date, pickup location, destination, passenger count
                and luggage details to check availability and receive a clear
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
                  href="https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%2012%20seater%20Tempo%20Traveller%20in%20Delhi"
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
                {[
                  { href: "/tempo-traveller-on-rent-in-delhi", label: "Tempo Traveller on Rent in Delhi", note: "full fleet overview" },
                  { href: "/9-seater-tempo-traveller-in-delhi", label: "9 Seater Tempo Traveller in Delhi", note: "for smaller groups" },
                  { href: "/16-seater-tempo-traveller-in-delhi", label: "16 Seater Tempo Traveller in Delhi", note: "medium groups" },
                  { href: "/20-seater-tempo-traveller-in-delhi", label: "20 Seater Tempo Traveller in Delhi", note: "larger groups" },
                  { href: "/22-seater-tempo-traveller-in-delhi", label: "22 Seater Tempo Traveller in Delhi", note: "even larger groups" },
                  { href: "/26-seater-tempo-traveller-in-delhi", label: "26 Seater Tempo Traveller in Delhi", note: "largest Tempo Traveller option" },
                  { href: "/bus-rental-in-delhi", label: "Bus Rental in Delhi for larger groups", note: "full-size coach options" },
                  { href: "/tempo-traveller-on-rent-for-weddings-in-delhi", label: "Tempo Traveller for Wedding in Delhi", note: "wedding-specific options" },
                ].map((l, i) => (
                  <li key={i}>
                    <Link href={l.href} className="text-primary underline underline-offset-2 hover:text-primary/80">
                      {l.label}
                    </Link>{" "}— {l.note}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="border border-border rounded-2xl p-5 space-y-3">
                <p className="font-semibold text-dark text-sm">Need a quick answer?</p>
                <a href={`tel:${siteConfig.phone.booking1}`} className="flex items-center gap-2 text-primary font-medium text-sm hover:underline">
                  <Phone className="w-4 h-4" />{siteConfig.phone.booking1}
                </a>
                <a href={`tel:${siteConfig.phone.booking2}`} className="flex items-center gap-2 text-primary font-medium text-sm hover:underline">
                  <Phone className="w-4 h-4" />{siteConfig.phone.booking2}
                </a>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-primary font-medium text-sm hover:underline">
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <FAQSection
        faqs={faqs}
        title="Frequently Asked Questions — 12 Seater Tempo Traveller in Delhi"
      />
    </div>
  );
}
