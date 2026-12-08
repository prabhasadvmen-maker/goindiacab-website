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
  title: "9 Seater Tempo Traveller in Delhi on Rent | Go India Cab",
  description:
    "Hire a 9 seater Tempo Traveller in Delhi for family trips, airport transfers, weddings and outstation travel. Check availability and get a clear trip quote.",
  alternates: {
    canonical: `${siteConfig.url}/9-seater-tempo-traveller-in-delhi/`,
  },
  robots: { index: true, follow: true },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "9 Seater Tempo Traveller on Rent in Delhi",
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
    "Hire a 9 seater Tempo Traveller in Delhi for family trips, airport transfers, weddings, corporate outings and outstation journeys.",
  url: `${siteConfig.url}/9-seater-tempo-traveller-in-delhi/`,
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
      name: "9 Seater Tempo Traveller in Delhi",
      item: `${siteConfig.url}/9-seater-tempo-traveller-in-delhi/`,
    },
  ],
};

const features = [
  "9 Passengers + 1 Driver",
  "Pushback / Reclining Seats",
  "Air Conditioning",
  "Individual AC Vents",
  "Charging Points",
  "Music System / LCD",
  "Reading Lights",
  "Curtains",
  "Luggage Space",
  "Icebox",
  "First Aid Kit",
  "Professional Driver",
];

const useCases = [
  {
    title: "Family Trips and Weekend Getaways",
    body: "Travel together for city outings, weekend holidays and family gatherings without splitting across multiple cars. Share the number of passengers, luggage count and destination when requesting a quote.",
  },
  {
    title: "Airport Transfers",
    body: "Arrange group pickup or drop-off at IGI Airport or other Delhi terminals. Share the terminal, flight time, passenger count and luggage details to confirm vehicle suitability before booking.",
  },
  {
    title: "Corporate Travel",
    body: "Coordinate small-team movement for meetings, conferences and off-site events across Delhi NCR. Provide the full itinerary and expected waiting time for an accurate quote.",
  },
  {
    title: "Weddings and Events",
    body: "Move guests between hotels, wedding venues and transport hubs according to your event schedule. Share venue addresses, reporting times and number of trips for a quote.",
  },
  {
    title: "Religious and Outstation Tours",
    body: "Plan group journeys to Haridwar, Mathura, Vrindavan and other confirmed destinations. Confirm route availability, vehicle suitability and minimum running terms before booking.",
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

const comparison = [
  { label: "9 Seater", capacity: "9 + 1", suited: "Small groups, light luggage", link: "/9-seater-tempo-traveller-in-delhi" },
  { label: "12 Seater", capacity: "12 + 1", suited: "Small-medium groups", link: "/12-seater-tempo-traveller-in-delhi" },
  { label: "16 Seater", capacity: "16 + 1", suited: "Medium groups", link: "/16-seater-tempo-traveller-in-delhi" },
];

const faqs = [
  {
    question: "How many passengers can travel in a 9 seater Tempo Traveller?",
    answer: "The vehicle is listed as 9 passengers plus 1 driver. Confirm the registered seating layout of the assigned vehicle before booking.",
  },
  {
    question: "What is the price of a 9 seater Tempo Traveller in Delhi?",
    answer: "Fares vary by trip type, route, date and vehicle. Contact Go India Cab for the current approved rate. Always request a written quote listing the local package, outstation rate per km, minimum daily running, extra-km/hour charges, driver allowance, toll, state taxes, parking and GST.",
  },
  {
    question: "Can I hire a 9 seater Tempo Traveller for local Delhi travel?",
    answer: "Yes. Local Delhi rentals are available. Confirm the package duration, included kilometres and extra-hour or extra-kilometre charges before paying.",
  },
  {
    question: "Is the 9 seater Tempo Traveller available for outstation trips from Delhi?",
    answer: "Yes. Outstation travel is available. Confirm route availability, minimum daily running, vehicle suitability and applicable charges with the booking team.",
  },
  {
    question: "Is the 9 seater Tempo Traveller air-conditioned?",
    answer: "The page describes AC vehicles. Confirm the AC configuration of the specific vehicle assigned to your booking.",
  },
  {
    question: "Does the fare include tolls, parking and state taxes?",
    answer: "Toll, parking and state taxes are charged as per actuals and are not included in the base fare. Request a written quote that clearly itemises all applicable charges.",
  },
  {
    question: "Can I book a 9 seater Tempo Traveller for airport transfers?",
    answer: "Airport transfers are a listed use case. Share the terminal, flight time, pickup details, passenger count and luggage quantity when requesting a quote.",
  },
  {
    question: "Can I book it for weddings or corporate travel?",
    answer: "Yes. These are listed use cases. Confirm vehicle availability, timings, waiting requirements and any event-specific charges before booking.",
  },
  {
    question: "Are luxury features available in every 9 seater Tempo Traveller?",
    answer: "Amenities can vary by vehicle. Request written confirmation of the exact features available in the assigned vehicle before booking.",
  },
  {
    question: "How do I book a 9 seater Tempo Traveller in Delhi?",
    answer: "Share your date, pickup point, destination, passenger count and luggage details. Confirm the vehicle, fare breakup, payment terms and cancellation policy before finalising.",
  },
];

export default function Seater9Page() {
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
              { label: "9 Seater" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold text-dark mt-4">
            9 Seater Tempo Traveller in <span className="text-primary">Delhi</span>
          </h1>
          <p className="text-gray-text text-lg mt-4 max-w-2xl">
            Planning a family holiday, airport transfer, wedding function or
            outstation trip with a small group? Hire a 9 seater Tempo Traveller
            in Delhi from Go India Cab and travel together in one vehicle.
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
              href="https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%209%20seater%20Tempo%20Traveller%20in%20Delhi"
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
                alt="9 seater AC Tempo Traveller available for rent in Delhi"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Hire for Group Travel */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Hire a 9 Seater Tempo Traveller in Delhi for Comfortable Group Travel
              </h2>
              <p className="text-gray-text leading-relaxed">
                A 9-seater Tempo Traveller can be a practical option when a
                regular sedan or SUV does not provide enough passenger space. It
                allows a group to travel together and coordinate one pickup and
                drop-off plan. Browse the full range on the{" "}
                <Link href="/tempo-traveller-on-rent-in-delhi" className="text-primary underline underline-offset-2 hover:text-primary/80">
                  Tempo Traveller on Rent in Delhi
                </Link>{" "}
                page. It can be considered for local travel within Delhi,
                airport transfers, family outings, corporate movement,
                wedding-related transport and selected outstation journeys.
              </p>
            </section>

            {/* Seating Capacity */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                9 Seater Tempo Traveller Seating Capacity and Vehicle Layout
              </h2>
              <p className="text-gray-text leading-relaxed">
                The vehicle is listed as 9 passengers plus 1 driver. Confirm
                the exact passenger capacity and seat configuration at the time
                of booking, because layouts and luggage capacity can vary by
                vehicle. If you are travelling with children, senior citizens or
                large suitcases, share those details before confirming the
                vehicle.
              </p>
            </section>

            {/* Features */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Features and Amenities of the 9 Seater Tempo Traveller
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
                Amenities depend on the specific vehicle assigned to your
                booking. Ask the team to confirm air conditioning, reclining
                seats, individual AC vents, charging points, music system,
                reading lights, curtains and luggage storage. Do not assume
                every listed feature is standard across all vehicles.
              </p>
            </section>

            {/* Pricing */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                9 Seater Tempo Traveller Price in Delhi
              </h2>
              <div className="flex gap-3 bg-primary-50 border border-primary-200 rounded-xl p-4 mb-6">
                <AlertCircle className="w-5 h-5 text-accent-ink shrink-0 mt-0.5" />
                <p className="text-accent-ink text-sm leading-relaxed">
                  Fares are subject to change. Contact Go India Cab for the
                  current approved rate before booking. Always request a written
                  itemised fare breakup.
                </p>
              </div>

              <h3 className="text-xl font-semibold text-dark mb-3">Local Delhi Rental Package</h3>
              <p className="text-gray-text leading-relaxed mb-5">
                For local bookings, confirm the included hours and kilometres,
                extra-kilometre rate, extra-hour rate, parking, entry fees and
                any late-night charges before paying.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">Outstation Rental Charges</h3>
              <p className="text-gray-text leading-relaxed mb-5">
                For outstation bookings, confirm whether a minimum daily
                kilometre requirement applies and how round-trip distance is
                calculated. Ask for driver allowance, tolls, state taxes,
                parking, night charges and route-specific fees in writing.
              </p>

              <h3 className="text-xl font-semibold text-dark mb-3">Fare Inclusions and Additional Charges</h3>
              <p className="text-gray-text leading-relaxed">
                Ask for a written total estimate before booking. Confirm whether
                GST, driver night allowance, hill-route surcharges and state
                permits are included in the quoted fare or billed as actuals.
              </p>
            </section>

            {/* Use Cases */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                When Should You Book a 9 Seater Tempo Traveller?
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
                Popular Trips from Delhi
              </h2>
              <p className="text-gray-text leading-relaxed mb-6">
                Confirm route availability, vehicle suitability, minimum running
                and hill-route terms for the actual travel date before booking.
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

            {/* How to Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
                How to Book a 9 Seater Tempo Traveller
              </h2>
              <ol className="space-y-4">
                {[
                  "Share your travel date and pickup location.",
                  "Provide destination, trip duration and passenger count.",
                  "Mention luggage quantity and any special seating needs.",
                  "Receive the vehicle option and written fare breakup.",
                  "Confirm availability, inclusions and payment terms.",
                  "Save the booking confirmation, driver contact and support number.",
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
                Verify all operational claims with the booking team before confirming.
              </p>
            </section>

            {/* Comparison table */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                Explore Other Tempo Traveller Seating Options
              </h2>
              <p className="text-gray-text leading-relaxed mb-6">
                If your group is larger, compare the options below. Choose based
                on actual passenger capacity, luggage space and total fare.
              </p>
              <div className="overflow-x-auto mb-4">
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
              <ul className="space-y-2 text-sm">
                {[
                  { href: "/tempo-traveller-on-rent-in-delhi", label: "Tempo Traveller on Rent in Delhi", note: "full fleet overview" },
                  { href: "/20-seater-tempo-traveller-in-delhi", label: "20 Seater Tempo Traveller in Delhi", note: "larger groups" },
                  { href: "/22-seater-tempo-traveller-in-delhi", label: "22 Seater Tempo Traveller in Delhi", note: "even larger groups" },
                  { href: "/26-seater-tempo-traveller-in-delhi", label: "26 Seater Tempo Traveller in Delhi", note: "largest Tempo Traveller option" },
                  { href: "/bus-rental-in-delhi", label: "Bus Rental in Delhi for larger groups", note: "full-size coach options" },
                ].map((l, i) => (
                  <li key={i}>
                    <Link href={l.href} className="text-primary underline underline-offset-2 hover:text-primary/80">
                      {l.label}
                    </Link>{" "}— {l.note}
                  </li>
                ))}
              </ul>
            </section>

            {/* Mid-page CTA */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-dark mb-2">
                Book Your 9 Seater Tempo Traveller in Delhi
              </h2>
              <p className="text-gray-text text-sm mb-4">
                Share your travel date, pickup point, destination, passenger
                count and luggage details to check availability and get a clear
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
                  href="https://wa.me/919792000555?text=Hi%2C%20I%20need%20a%209%20seater%20Tempo%20Traveller%20in%20Delhi"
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
        title="Frequently Asked Questions — 9 Seater Tempo Traveller in Delhi"
      />
    </div>
  );
}
