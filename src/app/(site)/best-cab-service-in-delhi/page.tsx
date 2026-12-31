import type { Metadata } from "next";
import { fetchGoogleRating, formatCount } from "@/src/lib/googleRating";
import Link from "next/link";
import {
  Phone,
  Star,
  ShieldCheck,
  Headphones,
  CheckCircle2,
  XCircle,
  MapPin,
  Plane,
  Train,
  Car,
  Briefcase,
  Users,
  Route,
  Clock,
  IndianRupee,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";
import { cabServiceLocalities, taxiServiceLocalities } from "@/src/data/localities";
import { canonicalPath } from "@/src/lib/localityPages";
import { destinationLink, type DestinationLink } from "@/src/lib/routePages";

const PATH = "/best-cab-service-in-delhi";
const URL = `${siteConfig.url}${PATH}`;
const TITLE = "Best Cab Service in Delhi | Local, Airport & Outstation Taxi from ₹11/km";
const DESCRIPTION =
  "Looking for the best cab service in Delhi? Go India Cab offers local taxi packages from ₹1,600, airport transfers and outstation cabs from ₹11/km with verified drivers and 24x7 support.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "best cab service in delhi",
    "best taxi service in delhi",
    "cab booking in delhi",
    "delhi taxi fare per km",
    "local taxi in delhi 8 hours 80 km",
    "outstation cab from delhi",
    "delhi airport taxi",
    "one way cab from delhi",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: siteConfig.fullName,
    type: "website",
    locale: "en_IN",
    images: [{ url: `${siteConfig.url}/hero_white_sedan.webp`, alt: "Best cab service in Delhi – Go India Cab sedan" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

/* ───────────────────────────── Price data ───────────────────────────── */

// Local packages: same rates as the Delhi locality pages.
const localPackages = [
  { car: "Wagon-R / Santro", seats: "3+1", p80: "₹1,600", p100: "₹2,000", extra: "₹10/km" },
  { car: "Dzire / Etios (Sedan)", seats: "4+1", p80: "₹2,000", p100: "₹2,400", extra: "₹12/km" },
  { car: "Maruti Ertiga (SUV)", seats: "6+1", p80: "₹2,500", p100: "₹3,000", extra: "₹15/km" },
  { car: "Toyota Innova", seats: "6+1", p80: "₹3,000", p100: "₹3,500", extra: "₹18/km" },
  { car: "Innova Crysta", seats: "6+1", p80: "₹3,500", p100: "₹4,000", extra: "₹20/km" },
  { car: "Innova Hycross", seats: "6+1", p80: "₹3,800", p100: "₹4,300", extra: "₹22/km" },
  { car: "Tempo Traveller", seats: "12", p80: "₹5,500", p100: "₹6,000", extra: "₹25/km" },
  { car: "Tempo Traveller", seats: "16", p80: "₹6,000", p100: "₹6,800", extra: "₹28/km" },
  { car: "Tempo Traveller", seats: "20", p80: "₹7,800", p100: "₹8,500", extra: "₹40/km" },
];

// Outstation per-km rates: same as the published fleet rates.
const outstationRates = [
  { car: "Sedan (Dzire / Etios)", seats: "4", bags: "2", rate: "₹11/km", best: "Solo travellers, couples, business trips" },
  { car: "SUV (Ertiga / Carens)", seats: "6", bags: "4", rate: "₹14/km", best: "Families and hill-station drives" },
  { car: "Toyota Innova Crysta", seats: "7", bags: "5", rate: "₹16/km", best: "Long highways, senior citizens, corporate guests" },
  { car: "9-Seater Tempo Traveller", seats: "9", bags: "8", rate: "₹20/km", best: "Small groups and pilgrimages" },
  { car: "12-Seater Tempo Traveller", seats: "12", bags: "10", rate: "₹22/km", best: "Group tours and office outings" },
  { car: "16-Seater Tempo Traveller", seats: "16", bags: "12", rate: "₹25/km", best: "Large families, school and college trips" },
];

const POPULAR_ROUTE_SLUGS = [
  "agra-cab-service",
  "jaipur-cab",
  "mathura-cab-service",
  "haridwar-cab-service",
  "rishikesh-cab",
  "dehradun-cab-service",
  "chandigarh-cab",
  "shimla-cab",
  "nainital-cab-service",
  "khatu-shyam-cab-service",
  "manali-cab",
  "amritsar-cab-service",
  "katra-cab-service",
  "udaipur-cab-service",
];

const DELHI_AREAS = [
  "connaught-place",
  "aerocity",
  "karol-bagh",
  "saket",
  "hauz-khas",
  "vasant-kunj",
  "greater-kailash",
  "lajpat-nagar",
  "south-extension",
  "defence-colony",
  "nehru-place",
  "chanakyapuri",
  "dwarka-sector-12",
  "dwarka-sector-21",
  "janakpuri",
  "rajouri-garden",
  "punjabi-bagh",
  "rohini",
  "pitampura",
  "model-town",
];
const DELHI_TAXI_AREAS = ["chandni-chowk", "daryaganj", "nizamuddin", "mehrauli", "friends-colony"];

/* ───────────────────────────── FAQs ───────────────────────────── */

const faqs = [
  {
    question: "Which is the best cab service in Delhi for outstation trips?",
    answer:
      "For outstation travel the best cab service is one that gives a written fare before the trip, sends a driver who knows the highway and offers a vehicle matched to your group. Go India Cab quotes one-way and round-trip fares from ₹11/km in a sedan, tells you upfront which tolls and state taxes apply, and keeps a 24x7 support line open for the whole journey.",
  },
  {
    question: "What is the taxi fare per km in Delhi?",
    answer:
      "Outstation fares from Delhi start at about ₹11/km for a sedan, ₹14/km for an Ertiga-class SUV and ₹16/km for an Innova Crysta. Inside the city, local packages are priced per block of hours and kilometres instead, for example ₹2,000 for 8 hours / 80 km in a Dzire, with extra kilometres charged at ₹12/km.",
  },
  {
    question: "How much does a full-day cab cost in Delhi?",
    answer:
      "A full-day local cab in Delhi costs ₹1,600 for a Wagon-R, ₹2,000 for a Dzire, ₹2,500 for an Ertiga and ₹3,000 for a Toyota Innova on the 8 hours / 80 km package. If you need the car longer, the 10 hours / 100 km package starts at ₹2,000. Parking and toll charges are paid as per actuals.",
  },
  {
    question: "Is a one-way cab available from Delhi?",
    answer:
      "Yes. One-way drops are available from Delhi to cities such as Agra, Jaipur, Chandigarh, Haridwar, Rishikesh and Dehradun, so you do not pay for the empty return. Share the exact drop address while booking because one-way pricing depends on the destination.",
  },
  {
    question: "Can I book a cab from Delhi Airport at night?",
    answer:
      "Yes. Pickups from Indira Gandhi International Airport Terminals 1, 2 and 3 run 24 hours. Share your flight number so the driver can track delays and wait at the arrival gate. A night charge may apply between 10 PM and 6 AM, and it is mentioned in the quote.",
  },
  {
    question: "Are toll tax and parking included in the cab fare?",
    answer:
      "The base fare includes the car, fuel and the driver. Toll tax, parking and state entry tax depend on the exact route, so they are either added to your written quote or paid as per actual receipts. Ask for the fare breakup before confirming and you will know exactly what you are paying for.",
  },
  {
    question: "Which car should I choose for a family of six?",
    answer:
      "For six people with normal luggage an Ertiga or Kia Carens is enough for short trips. For hill stations, long highways or heavy luggage, an Innova Crysta is more comfortable because of its captain seats and bigger boot. Groups of eight or more should book a Tempo Traveller.",
  },
  {
    question: "How do I book the best cab in Delhi with Go India Cab?",
    answer: `Enter your pickup, destination, date and time in the booking form on this page, or call ${siteConfig.phone.booking1}. Choose the vehicle, review the fare breakup, and confirm. You receive the driver name, mobile number and car number before pickup.`,
  },
  {
    question: "Do drivers speak English and know Delhi routes?",
    answer:
      "Drivers are experienced on Delhi NCR roads and on the main highways out of the city. Most speak Hindi and basic English. If you need a driver who speaks fluent English for foreign guests, mention it at booking and the team will try to assign one.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "Cancellation terms depend on how close to pickup time you cancel and on the vehicle booked. The exact terms are shared with your booking confirmation, so read them before you pay any advance.",
  },
];

/* ───────────────────────────── Page ───────────────────────────── */

function routeRows(): DestinationLink[] {
  return POPULAR_ROUTE_SLUGS.map(destinationLink).filter((r): r is DestinationLink => Boolean(r && r.fare));
}

export default async function BestCabServiceInDelhiPage() {
  const google = await fetchGoogleRating();
  const routes = routeRows();
  const cabAreas = cabServiceLocalities.filter((l) => DELHI_AREAS.includes(l.slug));
  const taxiAreas = taxiServiceLocalities.filter((l) => DELHI_TAXI_AREAS.includes(l.slug));
  const areas = [
    ...cabAreas.map((l) => ({ name: l.area, href: canonicalPath(l.slug, "cab") })),
    ...taxiAreas.map((l) => ({ name: l.area, href: canonicalPath(l.slug, "taxi") })),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: "en-IN",
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["#quick-answer", "#price-summary"] },
      },
      {
        "@type": "TaxiService",
        "@id": `${URL}#service`,
        name: "Best Cab Service in Delhi – Go India Cab",
        serviceType: "Taxi and cab hire",
        url: URL,
        areaServed: [
          { "@type": "City", name: "Delhi" },
          { "@type": "AdministrativeArea", name: "Delhi NCR" },
        ],
        provider: {
          "@type": "LocalBusiness",
          "@id": `${siteConfig.url}#business`,
          name: siteConfig.fullName,
          url: siteConfig.url,
          telephone: siteConfig.phone.booking1,
          email: siteConfig.email,
          priceRange: "₹₹",
          address: {
            "@type": "PostalAddress",
            streetAddress: "WZ-69, First Floor, Todapur Periphery Road, Todapur",
            addressLocality: "New Delhi",
            addressRegion: "Delhi",
            postalCode: "110012",
            addressCountry: "IN",
          },
          openingHours: "Mo-Su 00:00-23:59",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Delhi cab fares",
          itemListElement: [
            ...localPackages.slice(0, 6).map((p) => ({
              "@type": "Offer",
              name: `${p.car} – local 8 hours / 80 km`,
              priceCurrency: "INR",
              price: p.p80.replace(/[^\d]/g, ""),
            })),
            ...outstationRates.slice(0, 3).map((r) => ({
              "@type": "Offer",
              name: `${r.car} – outstation per km`,
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                priceCurrency: "INR",
                price: r.rate.replace(/[^\d]/g, ""),
                unitText: "km",
              },
            })),
          ],
        },
      },
    ],
  };

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CabSearchWidget />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="bg-primary-50 border-b border-primary-100 py-10 md:py-14">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Best Cab Service in Delhi" }]} />
          <div className="mt-6 max-w-4xl space-y-5">
            <span className="inline-flex items-center gap-2 bg-white border border-primary-100 text-primary text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
              <Car className="w-4 h-4" /> Delhi · Local · Airport · Outstation
            </span>
            <h1 className="text-2xl sm:text-4xl font-semibold text-gray-900 leading-tight">
              Best Cab Service in Delhi – <span className="text-primary">Honest Fares, Verified Drivers</span>
            </h1>
            <p className="text-gray-600 text-base sm:text-base leading-relaxed">
              Whether you need a car for a day of meetings in Connaught Place, a 4 AM drop at IGI Terminal 3 or a
              weekend drive to Rishikesh, Go India Cab gives you a clean AC vehicle, a driver who knows the road and a
              written fare before you confirm. Local packages start at ₹1,600 and outstation cabs at ₹11/km.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Star, text: `${google.rating}/5 on Google (${formatCount(google.count)} reviews)` },
                { icon: ShieldCheck, text: "Fare breakup before booking" },
                { icon: Headphones, text: "24x7 support" },
                { icon: Clock, text: `${siteConfig.stats.yearsOfExperience} years on the road` },
              ].map(({ icon: Icon, text }) => (
                <span key={text} className="inline-flex items-center gap-2 bg-white border border-primary-100 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-800">
                  <Icon className="w-4 h-4 text-primary" /> {text}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">
                <Phone className="w-4 h-4" /> Call {siteConfig.phone.booking1}
              </a>
              <a href="#price-list" className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                <IndianRupee className="w-4 h-4" /> See Delhi Cab Price List
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <article className="lg:col-span-2 space-y-14 text-gray-700 leading-relaxed">
            {/* ── Quick answer (AEO) ── */}
            <section id="quick-answer" className="rounded-2xl border-l-4 border-primary bg-primary-50 p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Quick answer: what makes a cab service the best in Delhi?</h2>
              <p>
                The best cab service in Delhi is the one that shows the full fare before you book, sends a
                well-maintained AC car on time, and is reachable by phone at any hour. Go India Cab covers all three:
                local hire from ₹1,600 for 8 hours / 80 km, outstation trips from ₹11/km, airport pickups round the
                clock, and a written fare breakup that lists tolls, parking and driver allowance before you pay.
              </p>
            </section>

            {/* ── At a glance (GEO) ── */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Go India Cab in Delhi at a glance</h2>
              <div className="overflow-x-auto rounded-2xl border border-gray-200">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-gray-100">
                    {[
                      ["Service area", "All of Delhi plus Noida, Gurugram, Ghaziabad and Faridabad pickups"],
                      ["Trip types", "Local hourly packages, airport and railway transfers, one-way and round-trip outstation, multi-day tours"],
                      ["Fleet", "Wagon-R, Dzire, Etios, Ertiga, Carens, Innova, Innova Crysta, Hycross, 9–26 seater Tempo Traveller, buses"],
                      ["Starting fares", "₹1,600 local (8 hrs / 80 km) · ₹11/km outstation sedan"],
                      ["Availability", "24 hours, 7 days a week, including airport pickups at night"],
                      ["Booking", `Online form or phone: ${siteConfig.phone.booking1}, ${siteConfig.phone.booking2}`],
                      ["Head office", siteConfig.address],
                    ].map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row" className="bg-gray-50 text-left font-semibold text-gray-900 px-4 py-3 w-40 align-top">{k}</th>
                        <td className="px-4 py-3">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ── Why ── */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Why travellers call Go India Cab the best cab service in Delhi</h2>
              <p className="mb-6">
                Delhi has no shortage of taxis. What is hard to find is a taxi you can plan around: one that turns up
                when promised, charges what was quoted and does not leave you stranded halfway to the hills. These are
                the things our regular customers point to when they recommend us.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    t: "Written fare before the trip",
                    d: "You get base fare, per-km rate, driver allowance, tolls and parking in writing. No meter surprises and no last-minute surge because it started raining.",
                  },
                  {
                    t: "Drivers who know the highways",
                    d: "Our outstation drivers regularly drive NH-48 to Jaipur, the Yamuna Expressway to Agra and the ghat roads to Shimla and Mussoorie, so they plan fuel, food and rest stops sensibly.",
                  },
                  {
                    t: "The right car, not just any car",
                    d: "A couple going to Agra does not need an Innova, and six people with suitcases should not be squeezed into a Dzire. We suggest the vehicle that suits your group and luggage.",
                  },
                  {
                    t: "Clean, AC and checked",
                    d: "Cars are cleaned before each booking and checked for tyres, brakes and AC before long trips. If a car is not right, tell support and it will be addressed.",
                  },
                  {
                    t: "Real people on the phone",
                    d: "Support works 24x7. If a flight lands late or you want to add a stop, you speak to a person who can change the plan, not a chatbot.",
                  },
                  {
                    t: "One booking for the whole trip",
                    d: "Book the airport pickup, local sightseeing and the onward drive to Haridwar together, with one driver and one bill if you prefer.",
                  },
                ].map((p) => (
                  <div key={p.t} className="rounded-2xl border border-gray-200 p-5">
                    <h3 className="font-semibold text-gray-900 flex items-start gap-2 mb-1.5">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> {p.t}
                    </h3>
                    <p className="text-sm text-gray-600">{p.d}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── Price list ── */}
            <section id="price-list" className="scroll-mt-24 space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Delhi cab price list</h2>
                <p id="price-summary">
                  In short: a local cab in Delhi costs ₹1,600 to ₹4,300 for a full day depending on the car, an outstation
                  sedan costs about ₹11 per km, and popular one-way drops such as Delhi to Agra start near ₹2,500. The
                  tables below give the details. All prices are indicative and confirmed in writing at booking.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">1. Local taxi packages inside Delhi</h3>
                <p className="mb-4 text-sm">
                  Use these for shopping, office visits, hospital trips, weddings or sightseeing within Delhi NCR. The car
                  and driver stay with you for the whole package.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-gray-200">
                  <table className="w-full text-sm">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Vehicle</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Seats</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">8 Hrs / 80 Km</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">10 Hrs / 100 Km</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Extra Km</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {localPackages.map((p) => (
                        <tr key={p.car + p.seats} className="even:bg-gray-50">
                          <td className="px-4 py-3 font-semibold text-gray-900">{p.car}</td>
                          <td className="px-4 py-3">{p.seats}</td>
                          <td className="px-4 py-3 font-semibold text-primary">{p.p80}</td>
                          <td className="px-4 py-3 font-semibold text-primary">{p.p100}</td>
                          <td className="px-4 py-3">{p.extra}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">2. Outstation cab rates per km from Delhi</h3>
                <p className="mb-4 text-sm">
                  Round trips are billed on kilometres driven with a minimum daily distance and driver allowance,
                  both stated in your quote; one-way drops are quoted as a fixed fare for the destination.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-gray-200">
                  <table className="w-full text-sm">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Vehicle</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Seats</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Bags</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Rate</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Best for</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {outstationRates.map((r) => (
                        <tr key={r.car} className="even:bg-gray-50">
                          <td className="px-4 py-3 font-semibold text-gray-900">{r.car}</td>
                          <td className="px-4 py-3">{r.seats}</td>
                          <td className="px-4 py-3">{r.bags}</td>
                          <td className="px-4 py-3 font-semibold text-primary">{r.rate}</td>
                          <td className="px-4 py-3 text-gray-600">{r.best}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {routes.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">3. Popular one-way fares from Delhi</h3>
                  <p className="mb-4 text-sm">Starting fares for the routes Delhi travellers book most. Tap a route for vehicle-wise prices.</p>
                  <div className="overflow-x-auto rounded-2xl border border-gray-200">
                    <table className="w-full text-sm">
                      <thead className="bg-primary text-white">
                        <tr>
                          <th scope="col" className="px-4 py-3 text-left font-semibold">Route</th>
                          <th scope="col" className="px-4 py-3 text-left font-semibold">Distance</th>
                          <th scope="col" className="px-4 py-3 text-left font-semibold">Drive time</th>
                          <th scope="col" className="px-4 py-3 text-left font-semibold">Fare from</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {routes.map((r) => (
                          <tr key={r.slug} className="even:bg-gray-50">
                            <td className="px-4 py-3">
                              <Link href={r.href} className="font-semibold text-primary hover:underline underline-offset-2">
                                Delhi to {r.name}
                              </Link>
                            </td>
                            <td className="px-4 py-3">{r.distance || "—"}</td>
                            <td className="px-4 py-3">{r.duration || "—"}</td>
                            <td className="px-4 py-3 font-semibold text-gray-900">{r.fare}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-gray-200 p-5">
                  <h3 className="font-semibold text-gray-900 mb-3">Included in the fare</h3>
                  <ul className="space-y-2 text-sm">
                    {["AC vehicle and fuel", "Professional driver", "Kilometres and hours of the package", "Pickup from your address in Delhi"].map((x) => (
                      <li key={x} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />{x}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-gray-200 p-5">
                  <h3 className="font-semibold text-gray-900 mb-3">Charged as per actuals or quoted separately</h3>
                  <ul className="space-y-2 text-sm">
                    {["Toll tax and parking", "State entry tax (Himachal, Uttarakhand, J&K, Rajasthan)", "Driver night allowance on multi-day trips", "Night charge for 10 PM – 6 AM driving, if applicable", "GST as applicable"].map((x) => (
                      <li key={x} className="flex gap-2"><XCircle className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* ── Services ── */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Cab services we run in Delhi</h2>
              <div className="space-y-5">
                {[
                  {
                    icon: Clock,
                    t: "Local hourly rental",
                    d: "Keep a car and driver for 8 or 10 hours. Popular for back-to-back meetings in Nehru Place and Gurugram, wedding shopping in Chandni Chowk and Karol Bagh, or a full day covering India Gate, Humayun's Tomb, Qutub Minar and Lotus Temple.",
                  },
                  {
                    icon: Plane,
                    t: "Delhi Airport pickup and drop",
                    d: "Transfers to and from IGI Airport Terminals 1, 2 and 3 at any hour. The driver tracks your flight, waits at the arrival pillar you are told, and helps with luggage. Fares are point to point and depend on your pickup address.",
                  },
                  {
                    icon: Train,
                    t: "Railway station transfers",
                    d: "Pickups and drops at New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar Terminal. Share your train number and coach so the driver can meet you near the right exit.",
                  },
                  {
                    icon: Route,
                    t: "One-way and round-trip outstation",
                    d: "Drive to Agra, Jaipur, Haridwar, Rishikesh, Chandigarh, Shimla, Manali and hundreds of other places. Pay only one way when you are not returning, or keep the car for a multi-day round trip.",
                  },
                  {
                    icon: Briefcase,
                    t: "Corporate and event travel",
                    d: "Monthly billing, multiple cars for conferences, guest pickups for hotels and employee transport. A single coordinator handles the schedule for the whole group.",
                  },
                  {
                    icon: Users,
                    t: "Group travel and weddings",
                    d: "Tempo Travellers from 9 to 26 seats and full-size buses for baraat movements, family functions, school trips and pilgrimages.",
                  },
                ].map(({ icon: Icon, t, d }) => (
                  <div key={t} className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{t}</h3>
                      <p className="text-sm text-gray-600 mt-1">{d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm">
                Group of nine or more? See the{" "}
                <Link href="/tempo-traveller-on-rent-in-delhi" className="text-primary font-semibold hover:underline">Tempo Traveller on rent in Delhi</Link>{" "}
                and{" "}
                <Link href="/bus-rental-in-delhi" className="text-primary font-semibold hover:underline">bus rental in Delhi</Link>{" "}
                pages. Visiting from abroad? Read about our{" "}
                <Link href="/international-cab-service" className="text-primary font-semibold hover:underline">service for international travellers</Link>.
              </p>
            </section>

            {/* ── How to choose ── */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">How to choose the best cab in Delhi: a 7-point checklist</h2>
              <p className="mb-4">
                Whichever company you book with, these checks will save you money and stress. We follow every one of
                them, and you should expect the same from any operator.
              </p>
              <ol className="space-y-3">
                {[
                  ["Ask for the total, not just the per-km rate.", "A low per-km rate can hide a high minimum distance, driver allowance or night charge. Compare the final amount."],
                  ["Confirm who pays tolls and parking.", "On the Delhi–Agra Yamuna Expressway or the Delhi–Jaipur route, tolls add a noticeable amount. Know beforehand."],
                  ["Match the car to your luggage.", "A Dzire boot fits two large suitcases. Four people with four suitcases need an Ertiga or bigger."],
                  ["Check the cab is commercially registered.", "Taxis in India carry yellow number plates and an all-India or state tourist permit for outstation travel."],
                  ["Get driver details before pickup.", "Name, mobile number and vehicle number should reach you in advance, especially for early-morning airport drops."],
                  ["Plan around Delhi traffic.", "Allow extra time between 8–11 AM and 5–9 PM, and leave for IGI Airport at least three hours before an international flight."],
                  ["Read the cancellation terms.", "Know what happens if your plans change before you pay any advance."],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-3">
                    <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                    <p><strong className="text-gray-900">{t}</strong> {d}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* ── How to book ── */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">How to book a cab in Delhi in four steps</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  ["Share your trip", "Enter pickup, destination, date, time and number of passengers in the form at the top of this page."],
                  ["Pick a vehicle", "Choose from hatchback, sedan, SUV, Innova or Tempo Traveller based on group size and luggage."],
                  ["Review the fare", "Check the written breakup with base fare, tolls, parking and driver allowance."],
                  ["Confirm and ride", "Receive driver and car details before pickup, and call support any time during the trip."],
                ].map(([t, d], i) => (
                  <div key={t} className="rounded-2xl border border-gray-200 p-5">
                    <div className="text-primary text-sm font-bold mb-1">Step {i + 1}</div>
                    <h3 className="font-semibold text-gray-900">{t}</h3>
                    <p className="text-sm text-gray-600 mt-1">{d}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── Areas ── */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Delhi areas we pick up from</h2>
              <p className="mb-4">
                Pickups are available across all 11 districts of Delhi, from Rohini and Pitampura in the north to
                Vasant Kunj and Chhatarpur in the south, and from Dwarka in the west to Shahdara in the east. These
                neighbourhood pages list local fares and nearby landmarks:
              </p>
              <div className="flex flex-wrap gap-2">
                {areas.map((a) => (
                  <Link key={a.href} href={a.href} className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3.5 py-1.5 text-sm text-gray-700 hover:border-primary hover:text-primary transition">
                    <MapPin className="w-3.5 h-3.5 text-primary" /> {a.name}
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-sm">
                For a full overview of city services, visit the main{" "}
                <Link href="/cab-service-in-delhi" className="text-primary font-semibold hover:underline">cab service in Delhi</Link> page.
              </p>
            </section>

            {/* ── Local tips ── */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Local tips for a smoother cab ride in Delhi</h2>
              <ul className="space-y-3">
                {[
                  "Terminal 1 handles domestic flights of several low-cost airlines, while Terminal 3 handles most international and many domestic flights. Check your ticket and tell the driver the exact terminal.",
                  "During winter (December to January) fog can slow highway travel early in the morning. For trips to Agra, Jaipur or Chandigarh, starting after 8 AM is usually safer.",
                  "Hill routes to Shimla, Mussoorie and Nainital get crowded on long weekends. Leaving Delhi before 6 AM avoids most of the traffic at the city exits.",
                  "When air quality is poor, Delhi may restrict certain older diesel vehicles. Our team checks current rules and assigns a vehicle that is allowed to run.",
                  "Carry a printed or digital ID for every traveller; hotels and some state check-posts ask for it.",
                ].map((x) => (
                  <li key={x} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-1 shrink-0" /><span>{x}</span></li>
                ))}
              </ul>
            </section>
          </article>

          {/* ── Sidebar ── */}
          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div className="rounded-2xl border border-primary-100 bg-primary-50 p-6">
              <h2 className="text-lg font-semibold text-gray-900">Book your Delhi cab</h2>
              <p className="text-sm text-gray-600 mt-1">Talk to a booking executive for an instant written quote.</p>
              <div className="mt-4 space-y-2">
                {[siteConfig.phone.booking1, siteConfig.phone.booking2].map((p) => (
                  <a key={p} href={`tel:${p}`} className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition">
                    <Phone className="w-4 h-4" /> {p}
                  </a>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-3">Support: {siteConfig.phone.support} · {siteConfig.email}</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Taxi from Delhi by state</h2>
              <ul className="space-y-2 text-sm">
                {[
                  ["Rajasthan", "/taxi/rajasthan-taxi-service-from-delhi"],
                  ["Uttarakhand", "/taxi/uttarakhand-taxi-service-from-delhi"],
                  ["Himachal", "/taxi/delhi-to-himachal-taxi-service"],
                  ["Uttar Pradesh", "/taxi/uttar-pradesh-taxi-service-from-delhi"],
                  ["Punjab", "/taxi/punjab-taxi-service-from-delhi"],
                  ["Jammu & Kashmir", "/taxi/jammu-kashmir-taxi-service-from-delhi"],
                ].map(([s, href]) => (
                  <li key={href}>
                    <Link href={href} className="flex items-center justify-between text-gray-700 hover:text-primary">
                      Delhi to {s} taxi <ArrowRight className="w-4 h-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Container>

      <FAQSection faqs={faqs} title="Best Cab Service in Delhi – Frequently Asked Questions" />
    </div>
  );
}
