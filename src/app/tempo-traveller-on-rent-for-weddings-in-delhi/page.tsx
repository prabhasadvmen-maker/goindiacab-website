import { Metadata } from "next";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { BookingForm } from "@/src/components/booking/BookingForm";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { JsonLd } from "@/src/components/seo/JsonLd";
import Link from "next/link";
import { Check, Phone, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Tempo Traveller on Rent for Weddings in Delhi – Travel Together, Celebrate Together | Go India Cab",
  description:
    "Book a Tempo Traveller on Rent for Weddings in Delhi with Go India Cab. Luxury 9 to 20 seater travellers & buses for baraat, guest transfers, airport pickups and outstation weddings. Transparent pricing, professional drivers, 24×7 support.",
  alternates: {
    canonical: `${siteConfig.url}/tempo-traveller-on-rent-for-weddings-in-delhi/`,
  },
  robots: { index: true, follow: true },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Go India Cab",
  image: "https://www.goindiacab.com/wp-content/uploads/2025/07/Go-India-Logo.webp",
  "@id": `${siteConfig.url}/`,
  url: `${siteConfig.url}/tempo-traveller-on-rent-for-weddings-in-delhi`,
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
      name: "Tempo Traveller on Rent for Weddings in Delhi",
      description: "Luxury tempo travellers and buses on rent in Delhi for wedding guest transfers, baraat, airport pickups and outstation wedding travel.",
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
      name: "Tempo Traveller for Weddings in Delhi",
      item: `${siteConfig.url}/tempo-traveller-on-rent-for-weddings-in-delhi/`,
    },
  ],
};

const pricing = [
  { vehicle: "Tempo Traveller 9-Seater", capacity: "9 Passengers", local: "₹4,500 – ₹5,000", outstation: "₹24 – ₹26/km", features: "AC, Music System, Push-back Seats" },
  { vehicle: "Tempo Traveller 12-Seater", capacity: "12 Passengers", local: "₹5,500 – ₹6,000", outstation: "₹25 – ₹27/km", features: "AC, LED TV, Charging Ports" },
  { vehicle: "Tempo Traveller 16-Seater", capacity: "16 Passengers", local: "₹6,500 – ₹7,000", outstation: "₹26 – ₹28/km", features: "Luxury Interiors, AC, Wi-Fi" },
  { vehicle: "Tempo Traveller 20-Seater", capacity: "20 Passengers", local: "₹7,500 – ₹8,500", outstation: "₹28 – ₹30/km", features: "AC, LED, Premium Seating" },
  { vehicle: "Mini Bus", capacity: "27–35 Passengers", local: "₹8,000 – ₹10,000", outstation: "₹30 – ₹35/km", features: "AC, Curtains, Reclining Seats" },
  { vehicle: "Full-Size Bus", capacity: "40–50 Passengers", local: "₹11,000 – ₹13,000", outstation: "₹35 – ₹40/km", features: "AC, TV, Luggage Space" },
];

const whyChoose = [
  { title: "Comprehensive Fleet of Vehicles", body: "From a tourist bus on rent to a tempo traveller in Delhi, we have multiple options to match the size of your wedding and the theme." },
  { title: "Always on Time", body: "Weddings require punctuality. Our team has enough experience to take care of every timely pick-up and drop-off of guests." },
  { title: "Luxury and Comfort", body: "Comfortable seats, air conditioning, sound systems, and luxurious interiors — fitting for a royal wedding experience." },
  { title: "Economical Rates", body: "Tempo Traveller on Rent in Delhi and Bus Rental in Delhi come with flexible packages that won't exceed your budget." },
  { title: "Experienced Drivers", body: "Courteous, well-trained, and covering all corners of Delhi — ensuring safety and smoothness throughout all your wedding events." },
  { title: "Support 24/7", body: "Our customer support team is available round the clock for inquiries, changes, or emergency bookings." },
];

const packages = [
  "Transfers for Guests from Airport",
  "Baraat Vehicle Arrangements",
  "Luxury Tempo Travellers for Family",
  "Transport for Outstation Weddings",
  "Sightseeing Tours for Guests",
];

const venues = [
  "Tivoli Garden Resort, Chattarpur",
  "ITC Maurya, Diplomatic Enclave",
  "Umrao, NH-8",
  "Roseate House, Aerocity",
  "Wedding destinations in Gurugram, Noida, Agra & Jaipur",
];

const faqs = [
  {
    question: "Which tempo traveller is best for wedding guest transportation?",
    answer: "It depends on your group size. For small families, a 9 or 12 seater works well. For medium groups, a 16 seater is ideal. For large groups, a 20 seater or mini bus is recommended.",
  },
  {
    question: "What is the price of a tempo traveller for weddings in Delhi?",
    answer: "Prices start from ₹4,500/day for a 9-seater and go up to ₹8,500/day for a 20-seater within Delhi. Outstation rates start from ₹24/km. Prices vary based on season, duration and route.",
  },
  {
    question: "Can I book a tempo traveller for a multi-day wedding?",
    answer: "Yes, we offer customizable packages for single-day, multi-day and multi-event wedding bookings. Share your full itinerary for a tailored quote.",
  },
  {
    question: "Do you provide buses for baraat in Delhi?",
    answer: "Yes, we provide mini buses and full-size buses for baraat arrangements, seating 27 to 50 passengers with AC, reclining seats and luggage space.",
  },
  {
    question: "Are tolls and parking included in the wedding package fare?",
    answer: "Toll, parking and state taxes are charged as per actuals and are not included in the base fare. Request a written itemised quote before confirming.",
  },
  {
    question: "Do you serve outstation wedding destinations?",
    answer: "Yes, we cover outstation wedding destinations including Agra, Jaipur, Gurugram, Noida and other North India locations.",
  },
];

export default function WeddingTempoTravellerPage() {
  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <div className="bg-gray-light py-12 md:py-16 border-b border-border">
        <Container>
          <Breadcrumb
            items={[
              { label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" },
              { label: "For Weddings" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold text-dark mt-4">
            Tempo Traveller on Rent for Weddings in{" "}
            <span className="text-primary">Delhi</span> – Travel Together, Celebrate Together
          </h1>
          <p className="text-gray-text text-lg mt-4 max-w-2xl">
            Go India Cab provides reliable and comfortable Tempo Travellers on Rent for Weddings in Delhi so that your guests can travel together and celebrate together without any hassle. From airport pickups to baraat arrangements and outstation wedding travel — we have you covered.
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
              href="https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%20Tempo%20Traveller%20for%20Wedding%20in%20Delhi"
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

            {/* Why Tempo Traveller for Weddings */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Why Choose a Tempo Traveller for Wedding Transportation?
              </h2>
              <p className="text-gray-text leading-relaxed mb-6">
                Indian weddings involve movements from the bride's house to the groom's house, hotels, banquet halls, and often outstation. Hiring a Tempo Traveller on Rent in Delhi ensures your guests are comfortable and on time, free from the chaos of multiple cab arrangements.
              </p>
              <ul className="space-y-3">
                {[
                  "Comfort and Space: Seating options from 9-seater to 20-seater with ample legroom and luggage space.",
                  "Luxury Interiors: Recliner seats, air conditioning, LED screen and music system.",
                  "Professional Drivers: Skilled, polite drivers who know all Delhi routes.",
                  "Pocket Friendly: One large vehicle is cheaper than booking several small cars.",
                  "Togetherness: Nothing enhances bonding more than travelling together in one vehicle.",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-text">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            {/* Vehicle Types */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                Types of Tempo Travellers Available for Weddings
              </h2>
              <div className="space-y-5">
                {[
                  {
                    title: "9-Seater & 12-Seater Tempo Traveller",
                    body: "Best for close family or small groups. These vehicles offer compact comfort with luxurious facilities.",
                    links: [
                      { href: "/9-seater-tempo-traveller-in-delhi", label: "9 Seater Tempo Traveller" },
                      { href: "/12-seater-tempo-traveller-in-delhi", label: "12 Seater Tempo Traveller" },
                    ],
                  },
                  {
                    title: "16-Seater Tempo Traveller",
                    body: "Best for medium-sized groups — relatives or friends who'd like to stick together over wedding events.",
                    links: [{ href: "/16-seater-tempo-traveller-in-delhi", label: "16 Seater Tempo Traveller" }],
                  },
                  {
                    title: "20-Seater Tempo Traveller",
                    body: "For accommodating a large group. Spacious interiors, reclining seats and best-in-class air conditioning make it ideal for wedding functions.",
                    links: [{ href: "/20-seater-tempo-traveller-in-delhi", label: "20 Seater Tempo Traveller" }],
                  },
                ].map((v, i) => (
                  <div key={i} className="border border-border rounded-xl p-5">
                    <h3 className="text-lg font-semibold text-dark mb-2">{v.title}</h3>
                    <p className="text-gray-text text-sm leading-relaxed mb-3">{v.body}</p>
                    <div className="flex flex-wrap gap-3">
                      {v.links.map((l, j) => (
                        <Link key={j} href={l.href} className="text-primary text-sm underline underline-offset-2 hover:text-primary/80">
                          {l.label} →
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Bus Rental */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Looking for Bigger Options? Choose Our Bus Rental Services!
              </h2>
              <p className="text-gray-text leading-relaxed mb-4">
                For weddings with larger gatherings,{" "}
                <Link href="/bus-rental-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                  Bus Rental in Delhi
                </Link>{" "}
                from Go India Cab is the better option. Clean, air-conditioned and well-maintained buses for groups of 25 to 50 passengers — perfect for:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Baraats", "Transportation between wedding venues", "Airport and Railway Station Transfers", "Outstation Wedding Tours"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-dark font-medium">
                    <Check className="w-5 h-5 text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Pricing Table */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Pricing – Affordable Wedding Travel Packages
              </h2>
              <p className="text-gray-text leading-relaxed mb-6">
                Indicative rate card — prices may vary based on season, duration, route and customization.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
                  <thead className="bg-primary text-white">
                    <tr>
                      <th className="text-left px-4 py-3 font-semibold">Vehicle Type</th>
                      <th className="text-left px-4 py-3 font-semibold">Capacity</th>
                      <th className="text-left px-4 py-3 font-semibold">Per Day (Delhi)</th>
                      <th className="text-left px-4 py-3 font-semibold">Outstation</th>
                      <th className="text-left px-4 py-3 font-semibold">Features</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pricing.map((row, i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-light/50"}>
                        <td className="px-4 py-3 text-dark font-medium">{row.vehicle}</td>
                        <td className="px-4 py-3 text-gray-text">{row.capacity}</td>
                        <td className="px-4 py-3 text-gray-text">{row.local}</td>
                        <td className="px-4 py-3 text-gray-text">{row.outstation}</td>
                        <td className="px-4 py-3 text-gray-text">{row.features}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-gray-text text-sm mt-3">
                Note: Prices differ according to customization, hours of usage and festive surcharges. Toll, parking and state taxes charged as per actuals.
              </p>
            </section>

            {/* Wedding Packages */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Wedding Transportation Packages
              </h2>
              <ul className="space-y-3">
                {packages.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-dark font-medium">
                    <Check className="w-5 h-5 text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Why Go India Cab */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                Why Choose Go India Cab for Your Wedding Travel Needs?
              </h2>
              <div className="space-y-5">
                {whyChoose.map((item, i) => (
                  <div key={i}>
                    <h3 className="text-lg font-semibold text-dark mb-1">{i + 1}. {item.title}</h3>
                    <p className="text-gray-text leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* How to Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                How to Book Your Wedding Tempo Traveller or Bus?
              </h2>
              <ol className="space-y-4">
                {[
                  "Visit our site or call the booking helpline.",
                  "Select your vehicle: Tempo Traveller, Mini Bus or Luxury Bus.",
                  "Select the required wedding dates with the travel plan.",
                  "Confirm booking by paying a small advance amount.",
                  "Our team will coordinate all transport details for a smooth experience.",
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

            {/* Venues */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Popular Wedding Venues We Serve in Delhi
              </h2>
              <ul className="space-y-3">
                {venues.map((venue, i) => (
                  <li key={i} className="flex items-center gap-3 text-dark font-medium">
                    <Check className="w-5 h-5 text-accent shrink-0" />
                    {venue}
                  </li>
                ))}
              </ul>
            </section>

            {/* CTA */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-dark mb-2">
                Book Tempo Traveller for Wedding in Delhi Today
              </h2>
              <p className="text-gray-text text-sm mb-4">
                Travel Together, Celebrate Together — with Go India Cab. Share your wedding dates, venues, group size and travel plan to get an instant quote.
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
                  href="https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%20Tempo%20Traveller%20for%20Wedding%20in%20Delhi"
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

            {/* Internal Links */}
            <section>
              <h2 className="text-xl font-bold text-dark mb-4">
                Explore Our Tempo Traveller Fleet
              </h2>
              <ul className="space-y-2 text-sm">
                {[
                  { href: "/tempo-traveller-on-rent-in-delhi", label: "Tempo Traveller on Rent in Delhi", note: "full fleet overview" },
                  { href: "/9-seater-tempo-traveller-in-delhi", label: "9 Seater Tempo Traveller in Delhi", note: "for small groups" },
                  { href: "/12-seater-tempo-traveller-in-delhi", label: "12 Seater Tempo Traveller in Delhi", note: "for small-medium groups" },
                  { href: "/16-seater-tempo-traveller-in-delhi", label: "16 Seater Tempo Traveller in Delhi", note: "for medium groups" },
                  { href: "/20-seater-tempo-traveller-in-delhi", label: "20 Seater Tempo Traveller in Delhi", note: "for large groups" },
                  { href: "/26-seater-tempo-traveller-in-delhi", label: "26 Seater Tempo Traveller in Delhi", note: "largest option" },
                  { href: "/bus-rental-in-delhi", label: "Bus Rental in Delhi", note: "for 25–50 passengers" },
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
        title="Frequently Asked Questions — Tempo Traveller for Weddings in Delhi"
      />
    </div>
  );
}
