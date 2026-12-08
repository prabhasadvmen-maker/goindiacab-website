import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { BookingForm } from "@/src/components/booking/BookingForm";
import { Button } from "@/src/components/common/Button";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { cabServiceLocalities } from "@/src/data/localities";
import { Check, MapPin, ShieldCheck, CarFront, Plane, Clock, Users, ArrowRight, Camera } from "lucide-react";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";

export function generateStaticParams() {
  return cabServiceLocalities.map((locality) => ({
    slug: locality.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locality = cabServiceLocalities.find((l) => l.slug === slug);

  if (!locality) {
    return { title: "Not Found" };
  }

  return {
    title: locality.metaTitle,
    description: locality.metaDescription,
    alternates: { canonical: `${siteConfig.url}/cab-service-in-${locality.slug}/` },
  };
}

// Agra-specific rich content page
function AgraCabServicePage({ locality }: { locality: (typeof cabServiceLocalities)[0] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": `${siteConfig.url}/cab-service-in-agra/#service`,
        "name": "Go India Cab – Cab Service in Agra",
        "url": `${siteConfig.url}/cab-service-in-agra/`,
        "telephone": siteConfig.phone.booking1,
        "email": siteConfig.email,
        "areaServed": { "@type": "City", "name": "Agra" },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Agra",
          "addressRegion": "Uttar Pradesh",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.url },
          { "@type": "ListItem", "position": 2, "name": "Cab Service in Agra", "item": `${siteConfig.url}/cab-service-in-agra/` }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": locality.faqs?.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  };

  const attractions = [
    { name: "Taj Mahal", note: "Plan the visit around current entry rules and opening hours." },
    { name: "Agra Fort", note: "Historic fort complex; can be paired with a Taj Mahal visit." },
    { name: "Itimad-ud-Daulah", note: "Often called the Baby Taj; a useful additional heritage stop." },
    { name: "Fatehpur Sikri", note: "A separate excursion outside central Agra; allow extra travel time." },
    { name: "Akbar's Tomb, Sikandra", note: "Can be included in a longer city itinerary." },
    { name: "Mehtab Bagh", note: "Garden viewpoint across the Yamuna; check access and timing." },
    { name: "Sadar Bazaar", note: "Shopping and local-market stop, depending on your itinerary." },
  ];

  const outstationRoutes = [
    { title: "Delhi to Agra Cab Service", href: "/delhi-to-agra-cab-service", note: "Route-specific details and booking" },
    { title: "Outstation Taxi Services", href: "/taxi", note: "Broader route discovery from Delhi" },
    { title: "Cab Service in Delhi", href: "/cab-service-in-delhi", note: "If Delhi is your origin or destination" },
  ];

  return (
    <div className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: "Cab Service in Agra" }]} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Cab Service in Agra for Local Travel, Sightseeing &amp; Outstation Trips
          </h1>
          <p className="text-gray-600 mt-4 max-w-3xl text-lg leading-relaxed">
            Looking for a cab service in Agra for city travel, a Taj Mahal visit or an outstation journey? Go India Cab helps you request a taxi for local transfers, sightseeing, full-day travel and selected routes beyond Agra. Share your pickup location, destination, travel date and passenger count to check available vehicle options and receive a fare quote.
          </p>
          <p className="text-gray-500 mt-3 max-w-3xl text-base leading-relaxed">
            Before confirming, review the vehicle details, fare inclusions, additional charges and cancellation terms.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={`tel:${siteConfig.phone.booking1}`}
              className="inline-flex items-center gap-2 bg-[#0B4A9C] hover:bg-[#083875] text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Call {siteConfig.phone.booking1}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-6 py-3 rounded-xl hover:border-[#0B4A9C] hover:text-[#0B4A9C] transition-all"
            >
              {siteConfig.email}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-14">

            {/* Section 1: Overview */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Book a Taxi in Agra for a Comfortable City Journey
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Agra is known for its historic monuments, markets and cultural attractions. A pre-booked taxi can make it easier to travel between your hotel, railway station, airport and sightseeing stops without arranging separate transport for every leg. Go India Cab lists local, sightseeing, full-day and outstation cab options for travellers visiting Agra.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Share your planned stops and expected travel duration when requesting a quote. This helps the team suggest a suitable booking type and clarify the applicable package, waiting time and fare conditions.
              </p>
            </section>

            {/* Section 2: Services */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Cab Services Available in Agra
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    title: "Local Cab Service in Agra",
                    body: "Use a local cab for hotel transfers, railway station pickups, shopping, business appointments, family visits and travel between attractions. If you need multiple stops or a cab for a fixed number of hours, request the relevant local package. Confirm the included hours and kilometres, extra-hour rate, extra-kilometre rate and waiting charges before booking."
                  },
                  {
                    icon: Camera,
                    title: "Agra Sightseeing Taxi",
                    body: "Explore Agra's best-known heritage sites with a sightseeing taxi that follows your schedule. A typical visit may include the Taj Mahal, Agra Fort and Itimad-ud-Daulah, depending on opening hours, entry rules and the time available. For a longer itinerary, you may also plan Fatehpur Sikri or Akbar's Tomb at Sikandra. Confirm the route, stops, total duration and any parking or waiting charges before the trip."
                  },
                  {
                    icon: Clock,
                    title: "Full-Day Taxi in Agra",
                    body: "A full-day cab is useful when you want to visit several attractions, markets or meeting locations in one booking. Share the places you plan to visit and the time you need the vehicle. Ask the team to confirm the package duration, kilometre limit, extra-hour charges and whether the vehicle remains assigned to you between stops."
                  },
                  {
                    icon: CarFront,
                    title: "Outstation Cab Service from Agra",
                    body: "Planning to travel beyond Agra? Request an outstation cab for destinations such as Delhi, Jaipur, Mathura, Vrindavan, Bharatpur or Gwalior, subject to route availability. Choose a one-way drop or a round trip where available. Share your exact destination, travel date, return plan and any stops so the fare can be calculated for the complete itinerary."
                  },
                  {
                    icon: ArrowRight,
                    title: "One-Way Cab from Agra",
                    body: "A one-way taxi is suitable when you need a drop from Agra to another city without booking a return ride. Availability and pricing depend on the destination, vehicle category, date and operator terms. Confirm whether driver return, tolls, permits or other route-related charges apply."
                  },
                  {
                    icon: Plane,
                    title: "Agra Airport Taxi Service",
                    body: "Request an airport transfer to or from Agra's Kheria Airport, subject to current service availability. Share your flight number, terminal, arrival or departure time and pickup address. Confirm the pickup meeting point, waiting-time allowance, parking charges and flight-delay procedure before confirming the booking."
                  },
                  {
                    icon: Users,
                    title: "Round-Trip and Multi-Day Cab Booking",
                    body: "For a return journey or a multi-day itinerary, provide all travel dates, destinations and planned stops. Confirm whether the cab and driver remain assigned for the full duration, along with daily kilometre limits, driver allowance, overnight charges and any additional costs."
                  },
                ].map((s) => (
                  <div key={s.title} className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <s.icon className="w-5 h-5 text-[#0B4A9C] shrink-0" />
                      {s.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{s.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Sightseeing */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Agra Sightseeing Taxi – Places You Can Explore
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Plan your sightseeing route around the time available, monument opening hours and your interests. Confirm current visitor access, ticketing and opening information before travelling. Monument entry tickets, guide fees, meals and personal expenses are separate unless explicitly included in a written package quote.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#0B4A9C] text-white">
                      <th className="text-left p-3 font-bold rounded-tl-lg">Attraction</th>
                      <th className="text-left p-3 font-bold rounded-tr-lg">Visitor Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attractions.map((a, i) => (
                      <tr key={a.name} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="p-3 font-semibold text-gray-900 border-b border-gray-100">{a.name}</td>
                        <td className="p-3 text-gray-600 border-b border-gray-100">{a.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                For a short visit, prioritise the attractions that matter most to you rather than trying to cover every location in one day.
              </p>
            </section>

            {/* Section 4: Outstation Routes */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Outstation Taxi from Agra to Nearby Cities
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Go India Cab lists outstation travel from Agra to selected destinations including Delhi, Jaipur, Mathura, Vrindavan, Bharatpur and Gwalior. Route availability, vehicle choice and journey time depend on the exact pickup and drop addresses, road conditions and travel date. Request a quote for your route and confirm whether the booking is one-way or round trip.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                For travel between Delhi and Agra, use the dedicated route page for route-specific details and booking information.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {outstationRoutes.map((r) => (
                  <Link
                    key={r.href}
                    href={r.href}
                    className="flex flex-col p-4 rounded-xl border border-gray-200 bg-white hover:border-[#0B4A9C] hover:shadow-sm transition-all group"
                  >
                    <span className="text-sm font-bold text-gray-800 group-hover:text-[#0B4A9C] mb-1">{r.title}</span>
                    <span className="text-xs text-gray-500">{r.note}</span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Section 5: Vehicle */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Choose the Right Cab for Your Group
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Choose a vehicle based on the number of passengers, luggage, trip duration and route. The exact model, seating layout and availability should be confirmed in the booking quote.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { name: "Sedan", desc: "May suit couples, small families or business travellers with standard luggage. Confirm the model and passenger capacity.", seats: "Up to 4 passengers" },
                  { name: "SUV", desc: "May be a better fit for families or travellers carrying more luggage. Confirm the actual seating and luggage capacity.", seats: "Up to 6 passengers" },
                  { name: "Tempo Traveller", desc: "For larger groups, ask about available seating configurations and luggage space. Confirm route suitability and availability before booking.", seats: "9 to 26 seater options", link: "/tempo-traveller-on-rent-in-delhi", linkLabel: "Tempo Traveller on Rent in Delhi" },
                ].map((v) => (
                  <div key={v.name} className="p-5 rounded-xl border border-gray-200 bg-gray-50 flex flex-col gap-2">
                    <h3 className="font-bold text-gray-900">{v.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1">{v.desc}</p>
                    <span className="text-xs font-semibold text-[#0B4A9C] bg-blue-50 px-3 py-1 rounded-full w-fit">{v.seats}</span>
                    {"link" in v && v.link && (
                      <Link href={v.link} className="text-sm font-semibold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]">
                        {v.linkLabel}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: Fare */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Taxi Fare in Agra – What Affects the Price?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Taxi fares may depend on vehicle category, trip distance, duration, local package, outstation route, travel date and booking type. Before confirming, request a fare breakup and check what is included. Depending on the trip and the operator&apos;s terms, additional charges may apply for tolls, parking, state permits or taxes, waiting time, extra kilometres, night travel, driver allowance, overnight stays or route changes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-gray-200 bg-white">
                  <h3 className="font-bold text-gray-900 mb-2">Local &amp; Full-Day Bookings</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">Confirm the included hours and kilometres and the extra-hour or extra-kilometre rate. Ask whether waiting time between stops is charged separately.</p>
                </div>
                <div className="p-5 rounded-xl border border-gray-200 bg-white">
                  <h3 className="font-bold text-gray-900 mb-2">Outstation Trips</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">Confirm the minimum kilometre rule, one-way or round-trip calculation, driver allowance and overnight charges. Do not assume fares are all-inclusive unless confirmed in writing.</p>
                </div>
              </div>
            </section>

            {/* Section 7: Why Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Why Book with Go India Cab?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                When choosing a taxi in Agra, compare the vehicle, route coverage, booking support and fare conditions — not just the starting price. Go India Cab provides booking enquiries for local, sightseeing and outstation travel in Agra.
              </p>
              <ul className="space-y-3">
                {[
                  "Multiple booking types listed for Agra, including local, sightseeing and outstation travel.",
                  "One-way, round-trip and multi-day enquiries, subject to route and vehicle availability.",
                  "Vehicle suggestions based on passenger count and luggage needs.",
                  "Fare details and trip conditions can be checked before confirming.",
                  "Booking support through the published phone number and email.",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm">{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 8: How to Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                How to Book a Taxi in Agra
              </h2>
              <ol className="space-y-3">
                {[
                  "Enter your pickup and drop locations.",
                  "Select local, sightseeing, airport or outstation travel.",
                  "Choose the date, pickup time, passenger count and preferred vehicle category.",
                  "Share flight details, sightseeing stops or return dates where relevant.",
                  "Review the fare breakup, inclusions, exclusions and cancellation terms.",
                  "Confirm the booking and save the booking reference and driver details provided by the team.",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <span className="w-7 h-7 rounded-full bg-[#0B4A9C] text-white text-sm font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                    <span className="pt-0.5 text-sm">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* FAQs */}
            {locality.faqs && locality.faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={locality.faqs} title="Frequently Asked Questions About Cab Service in Agra" />
              </div>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-[#0B4A9C] text-white text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-3">Book Your Agra Cab</h2>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Need a local taxi, sightseeing ride or outstation cab from Agra? Share your travel details and request an available vehicle and fare quote. Review the booking terms before confirming.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={`tel:${siteConfig.phone.booking1}`}
                  className="inline-flex items-center gap-2 bg-white text-[#0B4A9C] font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all"
                >
                  Call {siteConfig.phone.booking1}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  {siteConfig.email}
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-sm text-gray-500 mb-2">Need a cab right now?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Call our team</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg">{siteConfig.phone.booking1}</Button>
                </a>
              </div>
              {/* Delhi to Agra contextual link */}
              <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                <p className="text-sm font-bold text-[#0B4A9C] mb-2">Travelling from Delhi?</p>
                <p className="text-xs text-gray-600 mb-3">Visit the dedicated route page for Delhi to Agra cab details and booking options.</p>
                <Link
                  href="/delhi-to-agra-cab-service"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]"
                >
                  Delhi to Agra Cab Service →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}

// Jaipur-specific rich content page
function JaipurCabServicePage({ locality }: { locality: (typeof cabServiceLocalities)[0] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": `${siteConfig.url}/cab-service-in-jaipur/#service`,
        "name": "Go India Cab – Cab Service in Jaipur",
        "url": `${siteConfig.url}/cab-service-in-jaipur/`,
        "telephone": siteConfig.phone.booking1,
        "email": siteConfig.email,
        "areaServed": { "@type": "City", "name": "Jaipur" },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Jaipur",
          "addressRegion": "Rajasthan",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.url },
          { "@type": "ListItem", "position": 2, "name": "Cab Service in Jaipur", "item": `${siteConfig.url}/cab-service-in-jaipur/` }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": locality.faqs?.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  };

  const attractions = [
    { name: "Amber Fort", note: "Major hilltop fort; allow time for the visit and approach road." },
    { name: "Hawa Mahal", note: "Landmark facade in the old city; can be combined with nearby markets." },
    { name: "City Palace", note: "Historic palace complex in the Pink City." },
    { name: "Jantar Mantar", note: "Historic astronomical observatory near City Palace." },
    { name: "Jal Mahal", note: "Lakeside palace viewpoint; check visitor access restrictions." },
    { name: "Nahargarh Fort", note: "Hilltop fort and city views; allow for the uphill drive." },
    { name: "Jaigarh Fort", note: "Fort complex that can be paired with Amber Fort depending on time." },
    { name: "Albert Hall Museum", note: "Museum stop near Ram Niwas Garden." },
    { name: "Patrika Gate and Jawahar Circle", note: "Popular photo stop in the city." },
    { name: "Galtaji Temple", note: "Temple complex on the outskirts of central Jaipur." },
    { name: "Johari Bazaar and Bapu Bazaar", note: "Traditional shopping areas; plan around traffic and parking." },
  ];

  const outstationRoutes = [
    { title: "Cab Service in Agra", href: "/cab-service-in-agra", note: "Contextual link for Agra travel" },
    { title: "Cab Service in Delhi", href: "/cab-service-in-delhi", note: "If Delhi is your origin or destination" },
    { title: "Outstation Taxi Services", href: "/taxi", note: "Broader route discovery" },
  ];

  return (
    <div className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: "Cab Service in Jaipur" }]} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Cab Service in Jaipur for Local Travel, Sightseeing &amp; Outstation Trips
          </h1>
          <p className="text-gray-600 mt-4 max-w-3xl text-lg leading-relaxed">
            Looking for a cab service in Jaipur for city travel, sightseeing or an outstation journey? Go India Cab helps you enquire about local taxi bookings, airport transfers, sightseeing trips and travel to destinations beyond the Pink City. Share your pickup location, destination, travel date and passenger count to check available vehicle options and request a fare quote.
          </p>
          <p className="text-gray-500 mt-3 max-w-3xl text-base leading-relaxed">
            Before confirming, review the vehicle details, fare inclusions, additional charges and cancellation conditions.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={`tel:${siteConfig.phone.booking1}`}
              className="inline-flex items-center gap-2 bg-[#0B4A9C] hover:bg-[#083875] text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Call {siteConfig.phone.booking1}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-6 py-3 rounded-xl hover:border-[#0B4A9C] hover:text-[#0B4A9C] transition-all"
            >
              {siteConfig.email}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-14">

            {/* Section 1: Overview */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Book a Taxi in Jaipur for City Travel and Sightseeing
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Jaipur is known for its historic forts, palaces, markets and cultural attractions. A pre-booked taxi can help you travel between your hotel, Jaipur International Airport, railway station, business location and sightseeing stops. Go India Cab lists local, airport, one-way and outstation taxi options for travellers who need transport in and around Jaipur.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Share your planned stops and expected travel duration when requesting a quote. This helps the team confirm the suitable booking type, vehicle availability, package duration and applicable fare conditions.
              </p>
            </section>

            {/* Section 2: Services */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Cab Services Available in Jaipur
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    title: "Local Cab Service in Jaipur",
                    body: "Book a local cab for hotel transfers, railway station pickups, shopping, business appointments, family visits and travel between Jaipur attractions. If you need multiple stops or a cab for a fixed number of hours, ask about the available local package. Confirm included hours and kilometres, extra-hour charges, extra-kilometre rates and waiting conditions before booking."
                  },
                  {
                    icon: Camera,
                    title: "Jaipur Sightseeing Taxi",
                    body: "Explore Jaipur at your own pace with a sightseeing taxi. Depending on your schedule, you can plan visits to Amber Fort, Hawa Mahal, City Palace, Jantar Mantar, Jal Mahal and other attractions. Share your preferred stops in advance so the route and booking duration can be planned realistically. Monument entry tickets, guide fees, parking and personal expenses should be treated as separate unless explicitly included in the written quote."
                  },
                  {
                    icon: Plane,
                    title: "Jaipur Airport Taxi Service",
                    body: "Request a taxi for pickup or drop-off at Jaipur International Airport. Share your flight number, arrival or departure time, terminal and destination address. Before confirming, check the pickup meeting point, waiting-time allowance, parking charges and procedure for delayed flights. Airport transfers are subject to vehicle and service availability."
                  },
                  {
                    icon: CarFront,
                    title: "Outstation Taxi from Jaipur",
                    body: "Planning to travel beyond Jaipur? Request an outstation cab for destinations such as Ajmer, Pushkar, Udaipur, Jodhpur, Delhi, Agra or other locations, subject to route availability. Choose a one-way drop or round trip where offered. Share your exact pickup and drop addresses, travel date, return plan and any stops so the team can prepare an accurate quote."
                  },
                  {
                    icon: ArrowRight,
                    title: "One-Way Taxi Service in Jaipur",
                    body: "A one-way taxi is suitable when you need a drop from Jaipur to another city without booking a return ride. Availability and pricing depend on the destination, vehicle category, date and operator terms. Confirm whether driver return, tolls, permits or other route-related charges apply."
                  },
                  {
                    icon: Users,
                    title: "Corporate Cab Service in Jaipur",
                    body: "For business travel, request a cab for airport transfers, office visits, meetings and corporate events. Share the passenger count, pickup schedule, number of stops and billing requirements. Confirm whether recurring bookings, monthly billing or dedicated vehicle arrangements are available before describing them as standard services."
                  },
                  {
                    icon: ShieldCheck,
                    title: "Wedding and Event Taxi Service in Jaipur",
                    body: "For weddings, family functions and group events, enquire about vehicles for guest transfers and scheduled pickups. Share the event venue, dates, number of passengers and movement schedule. Confirm vehicle count, seating capacity, waiting time and any decoration or special-use requirements in advance."
                  },
                ].map((s) => (
                  <div key={s.title} className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <s.icon className="w-5 h-5 text-[#0B4A9C] shrink-0" />
                      {s.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{s.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Sightseeing */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Jaipur Sightseeing Taxi – Places to Visit
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Build your Jaipur sightseeing plan around the time available and the attractions you want to explore. Check current visitor timings, entry rules and access information before travelling. Monument entry tickets, guide fees, parking and personal expenses are separate unless explicitly included in a written package quote.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#0B4A9C] text-white">
                      <th className="text-left p-3 font-bold rounded-tl-lg">Attraction</th>
                      <th className="text-left p-3 font-bold rounded-tr-lg">Itinerary Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attractions.map((a, i) => (
                      <tr key={a.name} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="p-3 font-semibold text-gray-900 border-b border-gray-100">{a.name}</td>
                        <td className="p-3 text-gray-600 border-b border-gray-100">{a.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                For a short visit, prioritise a few attractions rather than trying to cover every location in one trip. Ask the team to confirm the planned route, total booking duration and any waiting or parking charges.
              </p>
            </section>

            {/* Section 4: Outstation Routes */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Outstation Taxi from Jaipur to Nearby Destinations
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Jaipur can be a starting point for trips across Rajasthan and neighbouring states. Popular enquiry destinations include Ajmer, Pushkar, Udaipur, Jodhpur, Delhi and Agra. Route availability, journey time and fare depend on the exact pickup and drop addresses, vehicle type, travel date and road conditions. Request a route-specific quote and confirm whether the booking is one-way or round trip.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                For Delhi-origin travel to Jaipur, use the dedicated Delhi-to-Jaipur route page if available. Keep route-specific fare and itinerary details on that page rather than duplicating them here.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {outstationRoutes.map((r) => (
                  <Link
                    key={r.href}
                    href={r.href}
                    className="flex flex-col p-4 rounded-xl border border-gray-200 bg-white hover:border-[#0B4A9C] hover:shadow-sm transition-all group"
                  >
                    <span className="text-sm font-bold text-gray-800 group-hover:text-[#0B4A9C] mb-1">{r.title}</span>
                    <span className="text-xs text-gray-500">{r.note}</span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Section 5: Vehicle */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Choose the Right Cab for Your Journey
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Select a vehicle based on passenger count, luggage, trip duration and route. The actual model, seating layout and availability should be confirmed in the booking quote.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: "Hatchback", desc: "May suit solo travellers or small groups with limited luggage for short city trips. Confirm the available model and seating capacity.", seats: "Up to 4 passengers" },
                  { name: "Sedan", desc: "May be suitable for couples, small families and business travellers with standard luggage. Confirm passenger and luggage capacity.", seats: "Up to 4 passengers" },
                  { name: "SUV", desc: "May offer additional space for families or travellers carrying more luggage. Confirm the actual seating configuration.", seats: "Up to 6 passengers" },
                  { name: "Tempo Traveller", desc: "For larger groups, enquire about available seating configurations and luggage space. Confirm vehicle availability and route suitability.", seats: "9 to 26 seater options", link: "/tempo-traveller-on-rent-in-delhi", linkLabel: "Tempo Traveller on Rent" },
                ].map((v) => (
                  <div key={v.name} className="p-5 rounded-xl border border-gray-200 bg-gray-50 flex flex-col gap-2">
                    <h3 className="font-bold text-gray-900">{v.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1">{v.desc}</p>
                    <span className="text-xs font-semibold text-[#0B4A9C] bg-blue-50 px-3 py-1 rounded-full w-fit">{v.seats}</span>
                    {"link" in v && v.link && (
                      <Link href={v.link} className="text-sm font-semibold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]">
                        {v.linkLabel}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: Fare */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Jaipur Taxi Fare – What Affects the Price?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Taxi fares may depend on vehicle category, trip distance, duration, local package, outstation route, travel date and booking type. Before confirming, request a fare breakup and check what is included. Depending on the package and operator terms, additional charges may apply for tolls, parking, state permits or taxes, waiting time, extra kilometres, night travel, driver allowance, overnight stays or route changes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-gray-200 bg-white">
                  <h3 className="font-bold text-gray-900 mb-2">Local Bookings</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">Confirm the included hours and kilometres and the extra-hour or extra-kilometre rate. Ask whether waiting time between stops is charged separately.</p>
                </div>
                <div className="p-5 rounded-xl border border-gray-200 bg-white">
                  <h3 className="font-bold text-gray-900 mb-2">Outstation Trips</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">Confirm the minimum kilometre rule, one-way or round-trip calculation, driver allowance and overnight charges. Do not assume fares are all-inclusive unless confirmed in writing.</p>
                </div>
              </div>
            </section>

            {/* Section 7: Why Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Why Book with Go India Cab?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                When choosing a taxi service in Jaipur, compare the vehicle, route coverage, booking support and fare conditions — not just the starting price. Go India Cab provides booking enquiries for local, sightseeing and outstation travel in Jaipur. Share your itinerary in advance so the team can confirm the available trip option and suitable vehicle.
              </p>
              <ul className="space-y-3">
                {[
                  "Multiple booking types listed for Jaipur, including local, airport and outstation travel.",
                  "One-way and round-trip enquiries, subject to route and vehicle availability.",
                  "Vehicle suggestions based on passenger count and luggage needs.",
                  "Fare details and trip conditions can be checked before confirming.",
                  "Booking support through the phone numbers and email published on the website.",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm">{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 8: How to Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                How to Book a Taxi in Jaipur
              </h2>
              <ol className="space-y-3">
                {[
                  "Enter your pickup and drop locations.",
                  "Select local, sightseeing, airport or outstation travel.",
                  "Choose the date, pickup time, passenger count and preferred vehicle category.",
                  "Share flight details, sightseeing stops or return dates where relevant.",
                  "Review the fare breakup, inclusions, exclusions and cancellation terms.",
                  "Confirm the booking and save the booking reference and driver details provided by the team.",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <span className="w-7 h-7 rounded-full bg-[#0B4A9C] text-white text-sm font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                    <span className="pt-0.5 text-sm">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* FAQs */}
            {locality.faqs && locality.faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={locality.faqs} title="Frequently Asked Questions About Taxi Service in Jaipur" />
              </div>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-[#0B4A9C] text-white text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-3">Book Your Jaipur Cab</h2>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Need a local taxi, sightseeing ride, airport transfer or outstation cab from Jaipur? Share your travel details with Go India Cab and request an available vehicle and fare quote. Review the booking terms before confirming.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={`tel:${siteConfig.phone.booking1}`}
                  className="inline-flex items-center gap-2 bg-white text-[#0B4A9C] font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all"
                >
                  Call {siteConfig.phone.booking1}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  {siteConfig.email}
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-sm text-gray-500 mb-2">Need a cab right now?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Call our team</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg">{siteConfig.phone.booking1}</Button>
                </a>
              </div>
              {/* Agra contextual link */}
              <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                <p className="text-sm font-bold text-[#0B4A9C] mb-2">Travelling to Agra?</p>
                <p className="text-xs text-gray-600 mb-3">Visit the dedicated page for Agra cab details and booking options.</p>
                <Link
                  href="/cab-service-in-agra"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]"
                >
                  Cab Service in Agra →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}

// Delhi-specific rich content page
function DelhiCabServicePage({ locality }: { locality: (typeof cabServiceLocalities)[0] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": `${siteConfig.url}/cab-service-in-delhi/#service`,
        "name": "Go India Cab – Cab Service in Delhi",
        "url": `${siteConfig.url}/cab-service-in-delhi/`,
        "telephone": siteConfig.phone.booking1,
        "email": siteConfig.email,
        "areaServed": { "@type": "City", "name": "Delhi" },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "New Delhi",
          "addressRegion": "Delhi",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": locality.faqs?.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  };

  const routes = [
    { title: "Delhi to Agra Cab", href: "/delhi-to-agra-cab-service" },
    { title: "Delhi to Uttarakhand Taxi Service", href: "/taxi/uttarakhand-taxi-service-from-delhi" },
    { title: "Delhi to Himachal Taxi Service", href: "/taxi/delhi-to-himachal-taxi-service" },
    { title: "Delhi to Rajasthan Taxi Service", href: "/taxi/rajasthan-taxi-service-from-delhi" },
    { title: "Delhi to Uttar Pradesh Taxi Service", href: "/taxi/uttar-pradesh-taxi-service-from-delhi" },
    { title: "Delhi to Punjab Taxi Service", href: "/taxi/punjab-taxi-service-from-delhi" },
    { title: "Delhi to Jammu & Kashmir Taxi Service", href: "/taxi/jammu-kashmir-taxi-service-from-delhi" },
  ];

  return (
    <div className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: "Cab Service in Delhi" }]} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Cab Service in Delhi for Local, Airport &amp; Outstation Travel
          </h1>
          <p className="text-gray-600 mt-4 max-w-3xl text-lg leading-relaxed">
            Need a dependable cab service in Delhi for a city ride, airport transfer or an outstation journey? Go India Cab helps you request a taxi for different travel needs. Share your pickup point, destination and travel date to check available cab options and review the fare before confirming.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={`tel:${siteConfig.phone.booking1}`}
              className="inline-flex items-center gap-2 bg-[#0B4A9C] hover:bg-[#083875] text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Call {siteConfig.phone.booking1}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-14">

            {/* Section 1: Reliable Taxi */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Reliable Taxi Service in Delhi for Every Journey
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Delhi travel needs can vary from a quick local transfer to a full-day booking or an intercity road trip. Go India Cab offers booking options for local cab requirements, airport transfers, outstation travel and corporate journeys, subject to service availability. Share your itinerary before booking so the team can help identify the suitable trip type and vehicle.
              </p>
              <p className="text-gray-600 leading-relaxed">
                For a smoother booking experience, keep your pickup address, destination, date, time, passenger count and luggage requirements ready. Before confirming, check the final fare, trip inclusions, cancellation terms and any additional charges that may apply.
              </p>
            </section>

            {/* Section 2: Services */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Cab Services Available in Delhi
              </h2>

              <div className="space-y-6">
                <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#0B4A9C]" /> Local Cab Service in Delhi
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Book a local taxi in Delhi for appointments, shopping, business meetings, hotel transfers, family visits and city travel. If you need the cab for multiple stops or a fixed duration, share the expected itinerary and booking hours in advance. Confirm the package duration, included kilometres, extra-hour charges and any waiting fees before the trip.
                  </p>
                </div>

                <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Plane className="w-5 h-5 text-[#0B4A9C]" /> Delhi Airport Taxi Service
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Arrange a taxi for pickup from or drop-off at Indira Gandhi International Airport (IGI), subject to availability. For an airport pickup, provide your flight number, arrival date, terminal and expected landing time. For a drop, share your pickup address and flight departure time. Confirm the meeting point, waiting-time allowance, parking charges and any applicable airport fees before confirming the booking.
                  </p>
                </div>

                <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <CarFront className="w-5 h-5 text-[#0B4A9C]" /> Outstation Cab Service from Delhi
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Planning a trip outside the capital? Request an outstation cab from Delhi for a family visit, holiday, pilgrimage or business journey. Depending on the route, you may be able to choose a one-way drop or a round trip. Share all planned stops and return details when requesting the quote so the fare reflects the complete itinerary.
                  </p>
                </div>

                <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#0B4A9C]" /> Corporate Cab Service in Delhi
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    For business travel, client visits, employee movement or scheduled transfers, contact the Go India Cab team with your pickup locations, travel schedule, passenger count and billing requirements. Corporate availability, invoicing and recurring booking arrangements must be confirmed directly with the team.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3: Best Outstation */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Best Cab Service in Delhi for Outstation Travel
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you are comparing options for the best cab service in Delhi for outstation travel, look beyond the starting fare. Check the vehicle category, route coverage, driver allowance, tolls, state taxes, parking, night charges, waiting time and cancellation terms. Ask for a written fare breakup before confirming the trip.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Go India Cab can help you request a one-way or round-trip taxi for supported destinations from Delhi. Confirm whether sightseeing stops, route changes or additional halts are included or charged separately.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-gray-200 bg-white">
                  <h3 className="font-bold text-gray-900 mb-2">One-Way Cab from Delhi</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Need a drop in another city without booking a return journey? Request a one-way cab for your route. Confirm any driver return, toll, permit or other applicable charges in the quote.
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-gray-200 bg-white">
                  <h3 className="font-bold text-gray-900 mb-2">Round-Trip Taxi from Delhi</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    For a return journey, share both travel dates, pickup and drop points, approximate kilometres and planned halts. Confirm the included kilometres, driver allowance, overnight charges and extra-kilometre rate before booking.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4: Popular Routes */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Popular Routes from Delhi
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Explore popular intercity routes from Delhi. Select a route to view the dedicated service information and request a cab quote. Route availability, travel time and fare depend on exact addresses, traffic, vehicle type and trip conditions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {routes.map((route) => (
                  <Link
                    key={route.href}
                    href={route.href}
                    className="flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-white hover:border-[#0B4A9C] hover:shadow-sm transition-all group"
                  >
                    <span className="text-sm font-semibold text-gray-800 group-hover:text-[#0B4A9C]">{route.title}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#0B4A9C]" />
                  </Link>
                ))}
              </div>
            </section>

            {/* Section 5: Vehicle */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Choose the Right Cab for Your Trip
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                The right vehicle depends on the number of passengers, luggage, journey distance and route conditions. Ask the team to confirm the exact model, seating configuration and luggage capacity before the booking is finalised.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { name: "Sedan", desc: "Suits small families, couples and business travellers with standard luggage. Confirm the available model and seating capacity.", seats: "Up to 4 passengers" },
                  { name: "SUV", desc: "Suitable for a larger group or additional luggage. Confirm actual passenger and luggage capacity for long-distance or hill journeys.", seats: "Up to 6 passengers" },
                  { name: "Tempo Traveller", desc: "For group travel, family functions or tours. Check seating layout, luggage space and route suitability before confirming.", seats: "9 to 26 seater options", link: "/tempo-traveller-on-rent-in-delhi", linkLabel: "Tempo Traveller on Rent in Delhi" },
                ].map((v) => (
                  <div key={v.name} className="p-5 rounded-xl border border-gray-200 bg-gray-50 flex flex-col gap-2">
                    <h3 className="font-bold text-gray-900">{v.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1">{v.desc}</p>
                    <span className="text-xs font-semibold text-[#0B4A9C] bg-blue-50 px-3 py-1 rounded-full w-fit">{v.seats}</span>
                    {"link" in v && v.link && (
                      <Link href={v.link} className="text-sm font-semibold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]">
                        {v.linkLabel}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: Areas */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Areas Served Across Delhi NCR
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Go India Cab serves pickup and drop requests across Delhi NCR. Contact the team to confirm availability for your exact pickup address before booking.
              </p>
              <div className="flex flex-wrap gap-2">
                {locality.nearbyAreas.map((area) => (
                  <span key={area} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 border border-gray-200">
                    {area}
                  </span>
                ))}
              </div>
            </section>

            {/* Section 7: Why Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Why Book with Go India Cab?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                A useful cab booking experience starts with clear trip details and an understandable fare. When choosing Go India Cab, customers can review the vehicle option, pickup information, route and fare conditions before confirming.
              </p>
              <ul className="space-y-3">
                {[
                  "Booking assistance for local, airport and outstation enquiries.",
                  "Vehicle suggestions based on passenger count and luggage requirements.",
                  "Fare details shared for review before booking confirmation.",
                  "Published phone contact for booking support.",
                  "Route and trip requirements can be discussed before confirmation.",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 8: How to Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                How to Book a Taxi in Delhi
              </h2>
              <ol className="space-y-3">
                {[
                  "Enter your pickup and drop locations.",
                  "Choose local, airport or outstation service and select one-way or round trip where applicable.",
                  "Select the date, pickup time and passenger count.",
                  "Share flight details, stops or luggage requirements if relevant.",
                  "Review the vehicle, final fare, inclusions, exclusions and cancellation terms.",
                  "Confirm the booking and retain the booking reference and driver details shared by the team.",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <span className="w-7 h-7 rounded-full bg-[#0B4A9C] text-white text-sm font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Section 9: Fare */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Taxi Fare in Delhi – What Should You Check?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Taxi fares can vary by vehicle category, trip distance, duration, route, travel date and booking type. Before confirming a cab, request a clear fare breakup and check which items are included. Depending on the trip and the operator&apos;s policy, additional costs may include tolls, parking, state taxes or permits, driver allowance, waiting time, extra kilometres, night charges and route changes.
              </p>
              <p className="text-gray-600 leading-relaxed">
                For local packages, confirm included hours and kilometres and the extra-hour or extra-kilometre rate. For outstation journeys, confirm the one-way or round-trip basis, minimum kilometre rules, driver allowance and overnight charges. The final fare should be shared and accepted before the booking is confirmed.
              </p>
            </section>

            {/* FAQs */}
            {locality.faqs && locality.faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={locality.faqs} title="Frequently Asked Questions About Cab Service in Delhi" />
              </div>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-[#0B4A9C] text-white text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-3">Book Your Delhi Cab Today</h2>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Planning a local ride, airport transfer or outstation journey? Share your travel details and request an available cab option. Review the fare and booking conditions before confirming.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={`tel:${siteConfig.phone.booking1}`}
                  className="inline-flex items-center gap-2 bg-white text-[#0B4A9C] font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all"
                >
                  Call {siteConfig.phone.booking1}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  {siteConfig.email}
                </a>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-sm text-gray-500 mb-2">Need a cab right now?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Call our team</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg">{siteConfig.phone.booking1}</Button>
                </a>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}

// Panchsheel Enclave-specific rich content page
function PanchsheelEnclaveCabServicePage({ locality }: { locality: (typeof cabServiceLocalities)[0] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": `${siteConfig.url}/cab-service-in-panchsheel-enclave/#service`,
        "name": "Go India Cab – Cab Service in Panchsheel Enclave",
        "url": `${siteConfig.url}/cab-service-in-panchsheel-enclave/`,
        "telephone": siteConfig.phone.booking1,
        "email": siteConfig.email,
        "areaServed": {
          "@type": "Place",
          "name": "Panchsheel Enclave, New Delhi",
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "28.5355",
            "longitude": "77.2090"
          }
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Panchsheel Enclave",
          "addressRegion": "Delhi",
          "postalCode": "110017",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.url },
          { "@type": "ListItem", "position": 2, "name": "Cab Service in Delhi", "item": `${siteConfig.url}/cab-service-in-delhi/` },
          { "@type": "ListItem", "position": 3, "name": "Cab Service in Panchsheel Enclave", "item": `${siteConfig.url}/cab-service-in-panchsheel-enclave/` }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": locality.faqs?.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  };

  const nearbyLocalityLinks = [
    { label: "Cab Service in Hauz Khas", href: "/cab-service-in-hauz-khas" },
    { label: "Cab Service in Green Park", href: "/cab-service-in-green-park" },
    { label: "Cab Service in Malviya Nagar", href: "/cab-service-in-malviya-nagar" },
    { label: "Cab Service in Saket", href: "/cab-service-in-saket" },
    { label: "Cab Service in South Extension", href: "/cab-service-in-south-extension" },
    { label: "Cab Service in Safdarjung Enclave", href: "/cab-service-in-safdarjung-enclave" },
    { label: "Cab Service in Anand Niketan", href: "/cab-service-in-anand-niketan" },
    { label: "Cab Service in Shanti Niketan", href: "/cab-service-in-shanti-niketan" },
  ];

  const outstationRouteLinks = [
    { label: "Delhi to Agra Cab Service", href: "/delhi-to-agra-cab-service", note: "~200 km · Taj Mahal & Agra Fort" },
    { label: "Cab Service in Jaipur", href: "/cab-service-in-jaipur", note: "~270 km · Pink City" },
    { label: "Uttarakhand Taxi from Delhi", href: "/taxi/uttarakhand-taxi-service-from-delhi", note: "Haridwar, Rishikesh, Dehradun" },
    { label: "Himachal Taxi from Delhi", href: "/taxi/delhi-to-himachal-taxi-service", note: "Shimla, Manali, Dharamshala" },
    { label: "Rajasthan Taxi from Delhi", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "Jaipur, Udaipur, Jodhpur" },
    { label: "All Outstation Routes", href: "/taxi", note: "Browse all routes from Delhi" },
  ];

  const fareTable = [
    { vehicle: "Wagon-R / Santro (3+1 Pax)", pkg8h: "₹1,600", pkg10h: "₹2,000", extraKm: "₹10 / KM" },
    { vehicle: "Dzire / Etios (4+1 Pax)", pkg8h: "₹2,000", pkg10h: "₹2,400", extraKm: "₹12 / KM" },
    { vehicle: "Maruti Ertiga (6+1 Pax)", pkg8h: "₹2,500", pkg10h: "₹3,000", extraKm: "₹15 / KM" },
    { vehicle: "Toyota Innova (6+1 Pax)", pkg8h: "₹3,000", pkg10h: "₹3,500", extraKm: "₹18 / KM" },
    { vehicle: "Innova Crysta (6+1 Pax)", pkg8h: "₹3,500", pkg10h: "₹4,000", extraKm: "₹20 / KM" },
    { vehicle: "Innova Hycross (6+1 Pax)", pkg8h: "₹3,800", pkg10h: "₹4,300", extraKm: "₹22 / KM" },
    { vehicle: "Tempo Traveller (12 Seater)", pkg8h: "₹5,500", pkg10h: "₹6,000", extraKm: "₹25 / KM" },
    { vehicle: "Tempo Traveller (16 Seater)", pkg8h: "₹6,000", pkg10h: "₹6,800", extraKm: "₹28 / KM" },
    { vehicle: "Urbania (12 Seater)", pkg8h: "₹6,500", pkg10h: "₹7,200", extraKm: "₹30 / KM" },
    { vehicle: "Urbania (16 Seater)", pkg8h: "₹7,200", pkg10h: "₹7,800", extraKm: "₹32 / KM" },
    { vehicle: "Tempo Traveller (20 Seater)", pkg8h: "₹7,800", pkg10h: "₹8,500", extraKm: "₹40 / KM" },
    { vehicle: "Urbania (20 Seater)", pkg8h: "₹8,500", pkg10h: "₹9,200", extraKm: "₹40 / KM" },
  ];

  const commonUses = [
    "Commute In and Out of the Office Daily",
    "Pick-Up and Drop Off at Airports",
    "Shopping and Local Errands",
    "Hotel Transfer and Conference Transfers",
    "Sightseeing Within Delhi",
    "Transport for Weddings and Events",
  ];

  return (
    <div className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[
            { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
            { label: "Cab Service in Panchsheel Enclave" }
          ]} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Cab Service in Panchsheel Enclave | Local Taxi Service in Panchsheel Enclave
          </h1>
          <p className="text-gray-600 mt-4 max-w-3xl text-lg leading-relaxed">
            Finding a reliable and economical cab service in Panchsheel Enclave was never easier. Go India Cab is your one-stop shop for all travel needs — local taxi rides, airport transfers, and outstation trips. We offer 24/7 service, professional drivers, and transparent local taxi rates in Panchsheel Enclave.
          </p>
          <p className="text-gray-500 mt-2 max-w-3xl text-sm">
            Panchsheel Enclave is a premium residential locality in South Delhi (PIN: 110017), close to Hauz Khas, Green Park, and Malviya Nagar. IGI Airport is approximately 18 km away.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={`tel:${siteConfig.phone.booking1}`}
              className="inline-flex items-center gap-2 bg-[#0B4A9C] hover:bg-[#083875] text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Call {siteConfig.phone.booking1}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-6 py-3 rounded-xl hover:border-[#0B4A9C] hover:text-[#0B4A9C] transition-all"
            >
              {siteConfig.email}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-14">

            {/* Section 1: Best Cab Service */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Best Cab Service in Panchsheel Enclave
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Go India Cab is synonymous with Cab Services in Panchsheel Enclave. We have a fleet of well-maintained vehicles, expertly trained and professional chauffeur services, and plenty of bargain local or outstation travel packages. Travelling on business, shopping, or sightseeing — go with ease and carefree with our Taxi Service in Panchsheel Enclave, as we make for you a seamless travel experience.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We take pride in offering an extensive fleet that includes hatchbacks, sedans, SUVs, and tempo travellers for group travel. Whatever the size of your group or your budget, Go India Cab caters with the vehicle that matches exactly.
              </p>
            </section>

            {/* Section 2: Services */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Cab Services Available in Panchsheel Enclave
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    title: "Local Taxi Service in Panchsheel Enclave – For All Your Travel Needs",
                    body: "Our Local Taxi Service in Panchsheel Enclave suits your day-to-day use. Whether it's to go for meetings, shopping, or visit nearby places, we have flexible hourly packages to fit those travel requirements. Plan as per your convenience by selecting between 80 KM / 8 Hours or 100 KM / 10 Hours. This service provides Car Hire in Panchsheel Enclave to both individuals and corporates. Our transparent pricing system means you only pay for what you have used — no hidden charges or surge pricing."
                  },
                  {
                    icon: Clock,
                    title: "24 Hours Taxi Service in Panchsheel Enclave – At Any Time",
                    body: "Go India Cab provides a 24 Hours Taxi Service in Panchsheel Enclave. That means you may book a ride at any hour of any day. For an early morning airport drop or a late-night pickup, our cabs are available anytime, all day long. We have a 24-hour customer service number to make bookings fast and service prompt. The company values time and comfort, which is why our 24 Hours Taxi Service in Panchsheel Enclave prioritises punctuality and reliability."
                  },
                  {
                    icon: Plane,
                    title: "Airport Transfer from Panchsheel Enclave",
                    body: "Need a reliable airport cab from Panchsheel Enclave to IGI Airport or a pickup on arrival? Share your flight number, terminal, arrival or departure time and pickup address. We confirm the meeting point, waiting-time allowance, and any applicable charges before your booking."
                  },
                  {
                    icon: CarFront,
                    title: "Outstation Cab Service from Panchsheel Enclave",
                    body: "Our Cab Service in Panchsheel Enclave will also take you out of town to popular places such as Agra, Jaipur, Haridwar, Rishikesh, and Shimla. Go India Cab ensures comfortable long-distance travel at affordable prices. Choose a one-way drop or a round trip depending on your itinerary."
                  },
                  {
                    icon: Users,
                    title: "Hire Car in Panchsheel Enclave for City and Outstation Trips",
                    body: "Whether it's a short visit to nearby tourism places, attending business-related events, or exploring various sites around Delhi, our Car Hire in Panchsheel Enclave services are just perfect. Go for compact sedans, luxury cars, or spacious tempo travellers, depending on whether you're travelling with family or a group."
                  },
                ].map((s) => (
                  <div key={s.title} className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <s.icon className="w-5 h-5 text-[#0B4A9C] shrink-0" />
                      {s.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{s.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Fare Table */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Local Taxi Rate in Panchsheel Enclave
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Go India Cab, we strongly believe in bringing out the best value for your money. Our Local Taxi Rates in Panchsheel Enclave are quite affordable and made especially for all budgets. Here is our updated taxi fare chart for local travel:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#0B4A9C] text-white">
                      <th className="text-left p-3 font-bold rounded-tl-lg">Vehicle Type</th>
                      <th className="text-left p-3 font-bold">80 KM / 8 Hours</th>
                      <th className="text-left p-3 font-bold">100 KM / 10 Hours</th>
                      <th className="text-left p-3 font-bold rounded-tr-lg">Extra KM</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fareTable.map((row, i) => (
                      <tr key={row.vehicle} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="p-3 font-semibold text-gray-900 border-b border-gray-100">{row.vehicle}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.pkg8h}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.pkg10h}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.extraKm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Our Local Taxi Rates in Panchsheel Enclave are transparent with no added hidden costs. Choose from flexible packages according to your travel needs.
              </p>
            </section>

            {/* Section 4: Why Choose */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Reasons for Opting Go India Cab for Panchsheel Enclave Taxi Services
              </h2>
              <ul className="space-y-3">
                {[
                  { title: "Cheap Taxi Rates", body: "The most affordable rates for local and outstation travel available." },
                  { title: "Well-Maintained Vehicles", body: "Cars are clean, comfortable, and well-serviced frequently." },
                  { title: "Professional Drivers", body: "Experienced chauffeurs with thorough knowledge of all routes." },
                  { title: "24×7 Availability", body: "Our 24 Hours Taxi Service in Panchsheel Enclave assures anytime travel." },
                  { title: "Flexible Packages", body: "Choose from an 8-hour or 10-hour local taxi plan." },
                  { title: "Online Booking", body: "Easy and instant cab booking through website or phone." },
                  { title: "Credible Brand", body: "Go India Cab enjoys a reputed standing in Delhi for safe and trusted travel." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm"><strong>{item.title}</strong> – {item.body}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 5: Common Uses */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Most Common Uses of Local Taxi Service in Panchsheel Enclave
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {commonUses.map((use) => (
                  <li key={use} className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 text-gray-700 text-sm font-medium">
                    <Check className="w-4 h-4 text-[#0B4A9C] shrink-0" />
                    {use}
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 mt-4 text-sm">With Go India Cab, every ride becomes smooth, safe, and hassle-free.</p>
            </section>

            {/* Section 6: Nearby Areas with Internal Links */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Areas We Serve Near Panchsheel Enclave
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Go India Cab serves pickup and drop requests across Panchsheel Enclave and the surrounding South Delhi neighbourhoods. We cover Malviya Nagar, Hauz Khas, Green Park, Safdarjung, Vasant Kunj, Saket, South Extension, and Panchsheel Park. Contact us to confirm availability for your exact pickup address.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {nearbyLocalityLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-center text-center p-3 rounded-xl border border-gray-200 bg-white hover:border-[#0B4A9C] hover:text-[#0B4A9C] hover:shadow-sm transition-all text-sm font-medium text-gray-700"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </section>

            {/* Section 7: Outstation Routes */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Outstation Cab from Panchsheel Enclave – Popular Routes
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Panchsheel Enclave is located in South Delhi, making it a convenient starting point for outstation trips to Agra, Jaipur, Haridwar, Rishikesh, Shimla, and other popular destinations. Go India Cab offers one-way and round-trip outstation cabs from Panchsheel Enclave at transparent rates. Confirm the route, vehicle, fare breakup, and trip conditions before booking.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {outstationRouteLinks.map((r) => (
                  <Link
                    key={r.href}
                    href={r.href}
                    className="flex flex-col p-4 rounded-xl border border-gray-200 bg-white hover:border-[#0B4A9C] hover:shadow-sm transition-all group"
                  >
                    <span className="text-sm font-bold text-gray-800 group-hover:text-[#0B4A9C] mb-1">{r.label}</span>
                    <span className="text-xs text-gray-500">{r.note}</span>
                  </Link>
                ))}
              </div>
            </section>

            {/* FAQs */}
            {locality.faqs && locality.faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={locality.faqs} title="Frequently Asked Questions (FAQs)" />
              </div>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-[#0B4A9C] text-white text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-3">Taxi Booking in Panchsheel Enclave</h2>
              <p className="text-blue-100 mb-6 leading-relaxed">
                For instant and easy taxi booking in Panchsheel Enclave, visit our website or call us anytime. Our 24/7 customer service will help you book a cab, get taxi fares, or answer any queries about your route. Go India Cab offers flexible options — hire a car for a couple of hours or for an entire day.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={`tel:${siteConfig.phone.booking1}`}
                  className="inline-flex items-center gap-2 bg-white text-[#0B4A9C] font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all"
                >
                  Call {siteConfig.phone.booking1}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  {siteConfig.email}
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-sm text-gray-500 mb-2">Need a cab right now?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Call our team</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg">{siteConfig.phone.booking1}</Button>
                </a>
              </div>
              <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                <p className="text-sm font-bold text-[#0B4A9C] mb-2">Travelling to/from Airport?</p>
                <p className="text-xs text-gray-600 mb-3">Panchsheel Enclave is well connected to IGI Airport (~18 km). Book your transfer now.</p>
                <Link
                  href="/cab-service-in-delhi"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]"
                >
                  Cab Service in Delhi →
                </Link>
              </div>
              <div className="bg-green-50 p-5 rounded-2xl border border-green-100">
                <p className="text-sm font-bold text-gray-800 mb-2">Planning an Outstation Trip?</p>
                <p className="text-xs text-gray-600 mb-3">Book a cab from Panchsheel Enclave to Agra, Jaipur, Haridwar, or Shimla.</p>
                <Link
                  href="/taxi"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]"
                >
                  View All Outstation Routes →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}

// Shanti Niketan-specific rich content page
function ShantiNiketanCabServicePage({ locality }: { locality: (typeof cabServiceLocalities)[0] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": `${siteConfig.url}/cab-service-in-shanti-niketan/#service`,
        "name": "Go India Cab – Cab Service in Shanti Niketan",
        "url": `${siteConfig.url}/cab-service-in-shanti-niketan/`,
        "telephone": siteConfig.phone.booking1,
        "email": siteConfig.email,
        "areaServed": { "@type": "City", "name": "Delhi" },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Shanti Niketan",
          "addressRegion": "Delhi",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.url },
          { "@type": "ListItem", "position": 2, "name": "Cab Service in Shanti Niketan", "item": `${siteConfig.url}/cab-service-in-shanti-niketan/` }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": locality.faqs?.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  };

  const fareTable = [
    { vehicle: "Wagon-R / Santro (3+1 Pax)", pkg8h: "₹1,600", pkg10h: "₹2,000", extraKm: "₹10 / KM" },
    { vehicle: "Dzire / Etios (4+1 Pax)", pkg8h: "₹2,000", pkg10h: "₹2,400", extraKm: "₹12 / KM" },
    { vehicle: "Maruti Ertiga (6+1 Pax)", pkg8h: "₹2,500", pkg10h: "₹3,000", extraKm: "₹15 / KM" },
    { vehicle: "Toyota Innova (6+1 Pax)", pkg8h: "₹3,000", pkg10h: "₹3,500", extraKm: "₹18 / KM" },
    { vehicle: "Innova Crysta (6+1 Pax)", pkg8h: "₹3,500", pkg10h: "₹4,000", extraKm: "₹20 / KM" },
    { vehicle: "Innova Hycross (6+1 Pax)", pkg8h: "₹3,800", pkg10h: "₹4,300", extraKm: "₹22 / KM" },
    { vehicle: "Tempo Traveller (12 Seater)", pkg8h: "₹5,500", pkg10h: "₹6,000", extraKm: "₹25 / KM" },
    { vehicle: "Tempo Traveller (16 Seater)", pkg8h: "₹6,000", pkg10h: "₹6,800", extraKm: "₹28 / KM" },
    { vehicle: "Urbania (12 Seater)", pkg8h: "₹6,500", pkg10h: "₹7,200", extraKm: "₹30 / KM" },
    { vehicle: "Urbania (16 Seater)", pkg8h: "₹7,200", pkg10h: "₹7,800", extraKm: "₹32 / KM" },
    { vehicle: "Tempo Traveller (20 Seater)", pkg8h: "₹7,800", pkg10h: "₹8,500", extraKm: "₹40 / KM" },
    { vehicle: "Urbania (20 Seater)", pkg8h: "₹8,500", pkg10h: "₹9,200", extraKm: "₹40 / KM" },
  ];

  const commonUses = [
    "Daily Commute to and from Work",
    "Airport Pick and Drop",
    "Shopping and Local Errands",
    "Transfers to Hotels and Conferences",
    "Local City Tour in Delhi",
    "Wedding Transportation and Events",
  ];

  return (
    <div className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: "Cab Service in Shanti Niketan" }]} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Cab Service in Shanti Niketan | Local Taxi Service in Shanti Niketan
          </h1>
          <p className="text-gray-600 mt-4 max-w-3xl text-lg leading-relaxed">
            Finding a reliable and economical cab service in Shanti Niketan was never easier. Go India Cab is your one-stop shop for all travel needs — local taxi rides, airport transfers, and outstation trips. We offer 24/7 service, professional drivers, and transparent local taxi rates in Shanti Niketan.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={`tel:${siteConfig.phone.booking1}`}
              className="inline-flex items-center gap-2 bg-[#0B4A9C] hover:bg-[#083875] text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Call {siteConfig.phone.booking1}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-6 py-3 rounded-xl hover:border-[#0B4A9C] hover:text-[#0B4A9C] transition-all"
            >
              {siteConfig.email}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-14">

            {/* Section 1: Best Cab Service */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Best Cab Service in Shanti Niketan
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Go India Cab is synonymous with Cab Services in Shanti Niketan. We own well-maintained vehicles coupled with expertly trained and professional chauffeur services and plenty of local or outstation bargain travel packages. Travelling on business, shopping, or sightseeing — go with ease and carefree with our Taxi Service in Shanti Niketan, as we make for you a seamless travel experience.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We are proud to offer an extensive fleet that includes hatchbacks, sedans, SUVs, and tempo travellers for group travel. Whatever the size of your group or your budget, Go India Cab caters with the vehicle that fits exactly.
              </p>
            </section>

            {/* Section 2: Services */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Cab Services Available in Shanti Niketan
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    title: "Local Taxi Service in Shanti Niketan – For All Your Travel Needs",
                    body: "Our Local Taxi Service in Shanti Niketan is suitable for everyday purposes. Whether going to meetings, shopping, or visiting nearby places, we have flexible hourly packages to fit your travel needs. Plan as per your convenience by selecting between 80 KM / 8 Hours or 100 KM / 10 Hours. This service offers Car Hire in Shanti Niketan to both individuals and corporations. Our transparent pricing system means you pay only for the distance travelled — no hidden charges or surge pricing."
                  },
                  {
                    icon: Clock,
                    title: "24 Hours Taxi Service in Shanti Niketan – Anytime",
                    body: "Go India Cab offers 24 Hours Taxi Service in Shanti Niketan. That means anytime on any day, you can book even an hour before for a ride. For an early morning airport drop or a late-night pickup, our cabs are available anytime, all day long. Our 24-hour customer service number ensures fast booking and prompt service. The company values time and comfort, which is why our 24 Hours Taxi Service in Shanti Niketan prioritises punctuality and reliability."
                  },
                  {
                    icon: Plane,
                    title: "Airport Transfer from Shanti Niketan",
                    body: "Need a reliable airport cab from Shanti Niketan to IGI Airport or a pickup on arrival? Share your flight number, terminal, arrival or departure time and pickup address. We confirm the meeting point, waiting-time allowance, and any applicable charges before your booking."
                  },
                  {
                    icon: CarFront,
                    title: "Outstation Cab Service from Shanti Niketan",
                    body: "Our Cab Service in Shanti Niketan will also take you out of town to popular places such as Agra, Jaipur, Haridwar, Rishikesh, and Shimla. Go India Cab ensures comfortable long-distance travel at affordable prices. Choose a one-way drop or a round trip depending on your itinerary."
                  },
                  {
                    icon: Users,
                    title: "Car Hire in Shanti Niketan for City and Outstation Trips",
                    body: "Our Car Hire in Shanti Niketan services are just perfect for brief visits to nearby tourism sites, attending business-related events, or exploring various sites around Delhi. Depending on whether you are travelling with family or in a group, go for compact sedans, luxury cars, or spacious tempo travellers."
                  },
                ].map((s) => (
                  <div key={s.title} className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <s.icon className="w-5 h-5 text-[#0B4A9C] shrink-0" />
                      {s.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{s.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Fare Table */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Local Taxi Rates in Shanti Niketan
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Go India Cab, we believe in bringing out the best value for your money. Our Local Taxi Rates in Shanti Niketan are quite affordable and made especially for all budgets. Here is our updated taxi fare chart for local travel:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#0B4A9C] text-white">
                      <th className="text-left p-3 font-bold rounded-tl-lg">Vehicle Type</th>
                      <th className="text-left p-3 font-bold">80 KM / 8 Hours</th>
                      <th className="text-left p-3 font-bold">100 KM / 10 Hours</th>
                      <th className="text-left p-3 font-bold rounded-tr-lg">Extra KM</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fareTable.map((row, i) => (
                      <tr key={row.vehicle} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="p-3 font-semibold text-gray-900 border-b border-gray-100">{row.vehicle}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.pkg8h}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.pkg10h}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.extraKm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Taxi fare is clear with no concealed charges in Shanti Niketan. Choose flexible packages that best suit your travel needs.
              </p>
            </section>

            {/* Section 4: Why Choose */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Why Go India Cab is the Preferred Taxi Service in Shanti Niketan
              </h2>
              <ul className="space-y-3">
                {[
                  { title: "Low Taxi Rates", body: "The most affordable rates for local and outstation travel." },
                  { title: "Well-Maintained Vehicles", body: "Immaculately clean, comfortable, and well-maintained cars." },
                  { title: "Professional Drivers", body: "Skilled drivers with good knowledge of all types of routes." },
                  { title: "Around-The-Clock Service", body: "Our taxi service in Shanti Niketan works 24 hours for your convenience." },
                  { title: "Flexible Packages", body: "8-hour or 10-hour local taxi plans — pick whichever suits you." },
                  { title: "Online Booking", body: "Cab booking made easy and instant via website or phone." },
                  { title: "A Reliable Brand", body: "Go India Cab has gained decent respect in Delhi for safe and trusted travel." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm"><strong>{item.title}</strong> – {item.body}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 5: Common Uses */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Most Common Local Taxi Uses in Shanti Niketan
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {commonUses.map((use) => (
                  <li key={use} className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 text-gray-700 text-sm font-medium">
                    <Check className="w-4 h-4 text-[#0B4A9C] shrink-0" />
                    {use}
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 mt-4 text-sm">With Go India Cab, every ride remains unperturbed, secure, and hassle-free.</p>
            </section>

            {/* Section 6: Nearby Areas */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Areas We Serve Near Shanti Niketan
              </h2>
              <div className="flex flex-wrap gap-2">
                {locality.nearbyAreas.map((area) => (
                  <span key={area} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 border border-gray-200">
                    {area}
                  </span>
                ))}
              </div>
            </section>

            {/* FAQs */}
            {locality.faqs && locality.faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={locality.faqs} title="Frequently Asked Questions (FAQs)" />
              </div>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-[#0B4A9C] text-white text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-3">Book a Taxi in Shanti Niketan</h2>
              <p className="text-blue-100 mb-6 leading-relaxed">
                For instant and easy taxi booking in Shanti Niketan, visit our website or call us anytime. Our 24/7 customer service will help you book a cab, know taxi charges, or answer any queries about your route. Go India Cab offers flexible options — rent a car for a couple of hours or for an entire day.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={`tel:${siteConfig.phone.booking1}`}
                  className="inline-flex items-center gap-2 bg-white text-[#0B4A9C] font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all"
                >
                  Call {siteConfig.phone.booking1}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  {siteConfig.email}
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-sm text-gray-500 mb-2">Need a cab right now?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Call our team</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg">{siteConfig.phone.booking1}</Button>
                </a>
              </div>
              <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                <p className="text-sm font-bold text-[#0B4A9C] mb-2">Travelling to/from Airport?</p>
                <p className="text-xs text-gray-600 mb-3">Shanti Niketan is close to IGI Airport. Book your airport transfer now.</p>
                <Link
                  href="/cab-service-in-delhi"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]"
                >
                  Cab Service in Delhi →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}

// Anand Niketan-specific rich content page
function AnandNiketanCabServicePage({ locality }: { locality: (typeof cabServiceLocalities)[0] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": `${siteConfig.url}/cab-service-in-anand-niketan/#service`,
        "name": "Go India Cab – Cab Service in Anand Niketan",
        "url": `${siteConfig.url}/cab-service-in-anand-niketan/`,
        "telephone": siteConfig.phone.booking1,
        "email": siteConfig.email,
        "areaServed": { "@type": "City", "name": "Delhi" },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Anand Niketan",
          "addressRegion": "Delhi",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.url },
          { "@type": "ListItem", "position": 2, "name": "Cab Service in Anand Niketan", "item": `${siteConfig.url}/cab-service-in-anand-niketan/` }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": locality.faqs?.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  };

  const fareTable = [
    { vehicle: "Wagon-R / Santro (3+1 Pax)", pkg8h: "₹1,600", pkg10h: "₹2,000", extraKm: "₹10 / KM" },
    { vehicle: "Dzire / Etios (4+1 Pax)", pkg8h: "₹2,000", pkg10h: "₹2,400", extraKm: "₹12 / KM" },
    { vehicle: "Maruti Ertiga (6+1 Pax)", pkg8h: "₹2,500", pkg10h: "₹3,000", extraKm: "₹15 / KM" },
    { vehicle: "Toyota Innova (6+1 Pax)", pkg8h: "₹3,000", pkg10h: "₹3,500", extraKm: "₹18 / KM" },
    { vehicle: "Innova Crysta (6+1 Pax)", pkg8h: "₹3,500", pkg10h: "₹4,000", extraKm: "₹20 / KM" },
    { vehicle: "Innova Hycross (6+1 Pax)", pkg8h: "₹3,800", pkg10h: "₹4,300", extraKm: "₹22 / KM" },
    { vehicle: "Tempo Traveller (12 Seater)", pkg8h: "₹5,500", pkg10h: "₹6,000", extraKm: "₹25 / KM" },
    { vehicle: "Tempo Traveller (16 Seater)", pkg8h: "₹6,000", pkg10h: "₹6,800", extraKm: "₹28 / KM" },
    { vehicle: "Urbania (12 Seater)", pkg8h: "₹6,500", pkg10h: "₹7,200", extraKm: "₹30 / KM" },
    { vehicle: "Urbania (16 Seater)", pkg8h: "₹7,200", pkg10h: "₹7,800", extraKm: "₹32 / KM" },
    { vehicle: "Tempo Traveller (20 Seater)", pkg8h: "₹7,800", pkg10h: "₹8,500", extraKm: "₹40 / KM" },
    { vehicle: "Urbania (20 Seater)", pkg8h: "₹8,500", pkg10h: "₹9,200", extraKm: "₹40 / KM" },
  ];

  const commonUses = [
    "Daily Commute to and from Work",
    "Airport Pick and Drop",
    "Shopping and Local Errands",
    "Transfers to Hotels and Conferences",
    "Local City Tour in Delhi",
    "Wedding Transportation and Events",
  ];

  return (
    <div className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: "Cab Service in Anand Niketan" }]} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Cab Service in Anand Niketan | Local Taxi Service in Anand Niketan
          </h1>
          <p className="text-gray-600 mt-4 max-w-3xl text-lg leading-relaxed">
            Finding a reliable and economical cab service in Anand Niketan was never easier. Go India Cab is your one-stop shop for all travel needs — local taxi rides, airport transfers, and outstation trips. We offer 24/7 service, professional drivers, and transparent local taxi rates in Anand Niketan.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={`tel:${siteConfig.phone.booking1}`}
              className="inline-flex items-center gap-2 bg-[#0B4A9C] hover:bg-[#083875] text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Call {siteConfig.phone.booking1}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-6 py-3 rounded-xl hover:border-[#0B4A9C] hover:text-[#0B4A9C] transition-all"
            >
              {siteConfig.email}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-14">

            {/* Section 1: Best Cab Service */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Best Cab Service in Anand Niketan
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Go India Cab is synonymous with Cab Services in Anand Niketan. We own well-maintained vehicles coupled with expertly trained and professional chauffeur services and plenty of local or outstation bargain travel packages. Travelling on business, shopping, or sightseeing — go with ease and carefree with our Taxi Service in Anand Niketan, as we make for you a seamless travel experience.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We are proud to offer an extensive fleet that includes hatchbacks, sedans, SUVs, and tempo travellers for group travel. Whatever the size of your group or your budget, Go India Cab caters with the vehicle that fits exactly.
              </p>
            </section>

            {/* Section 2: Services */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Cab Services Available in Anand Niketan
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    title: "Local Taxi Service in Anand Niketan – For All Your Travel Needs",
                    body: "Our Local Taxi Service in Anand Niketan is suitable for everyday purposes. Whether going to meetings, shopping, or visiting nearby places, we have flexible hourly packages to fit your travel needs. Plan as per your convenience by selecting between 80 KM / 8 Hours or 100 KM / 10 Hours. This service offers Car Hire in Anand Niketan to both individuals and corporations. Our transparent pricing system means you pay only for the distance travelled — no hidden charges or surge pricing."
                  },
                  {
                    icon: Clock,
                    title: "24 Hours Taxi Service in Anand Niketan – Anytime",
                    body: "Go India Cab offers 24 Hours Taxi Service in Anand Niketan. That means anytime on any day, you can book even an hour before for a ride. For an early morning airport drop or a late-night pickup, our cabs are available anytime, all day long. Our 24-hour customer service number ensures fast booking and prompt service. The company values time and comfort, which is why our 24 Hours Taxi Service in Anand Niketan prioritises punctuality and reliability."
                  },
                  {
                    icon: Plane,
                    title: "Airport Transfer from Anand Niketan",
                    body: "Need a reliable airport cab from Anand Niketan to IGI Airport or a pickup on arrival? Share your flight number, terminal, arrival or departure time and pickup address. We confirm the meeting point, waiting-time allowance, and any applicable charges before your booking."
                  },
                  {
                    icon: CarFront,
                    title: "Outstation Cab Service from Anand Niketan",
                    body: "Our Cab Service in Anand Niketan will also take you out of town to popular places such as Agra, Jaipur, Haridwar, Rishikesh, and Shimla. Go India Cab ensures comfortable long-distance travel at affordable prices. Choose a one-way drop or a round trip depending on your itinerary."
                  },
                  {
                    icon: Users,
                    title: "Car Hire in Anand Niketan for City and Outstation Trips",
                    body: "Our Car Hire in Anand Niketan services are just perfect for brief visits to nearby tourism sites, attending business-related events, or exploring various sites around Delhi. Depending on whether you are travelling with family or in a group, go for compact sedans, luxury cars, or spacious tempo travellers."
                  },
                ].map((s) => (
                  <div key={s.title} className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <s.icon className="w-5 h-5 text-[#0B4A9C] shrink-0" />
                      {s.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{s.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Fare Table */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Local Taxi Rates in Anand Niketan
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Go India Cab, we believe in bringing out the best value for your money. Our Local Taxi Rates in Anand Niketan are quite affordable and made especially for all budgets. Here is our updated taxi fare chart for local travel:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#0B4A9C] text-white">
                      <th className="text-left p-3 font-bold rounded-tl-lg">Vehicle Type</th>
                      <th className="text-left p-3 font-bold">80 KM / 8 Hours</th>
                      <th className="text-left p-3 font-bold">100 KM / 10 Hours</th>
                      <th className="text-left p-3 font-bold rounded-tr-lg">Extra KM</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fareTable.map((row, i) => (
                      <tr key={row.vehicle} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="p-3 font-semibold text-gray-900 border-b border-gray-100">{row.vehicle}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.pkg8h}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.pkg10h}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.extraKm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Taxi fare is clear with no concealed charges in Anand Niketan. Choose flexible packages that best suit your travel needs.
              </p>
            </section>

            {/* Section 4: Why Choose */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Why Go India Cab is the Preferred Taxi Service in Anand Niketan
              </h2>
              <ul className="space-y-3">
                {[
                  { title: "Low Taxi Rates", body: "The most affordable rates for local and outstation travel." },
                  { title: "Well-Maintained Vehicles", body: "Immaculately clean, comfortable, and well-maintained cars." },
                  { title: "Professional Drivers", body: "Skilled drivers with good knowledge of all types of routes." },
                  { title: "Around-The-Clock Service", body: "Our taxi service in Anand Niketan works 24 hours for your convenience." },
                  { title: "Flexible Packages", body: "8-hour or 10-hour local taxi plans — pick whichever suits you." },
                  { title: "Online Booking", body: "Cab booking made easy and instant via website or phone." },
                  { title: "A Reliable Brand", body: "Go India Cab has gained decent respect in Delhi for safe and trusted travel." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm"><strong>{item.title}</strong> – {item.body}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 5: Common Uses */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Most Common Local Taxi Uses in Anand Niketan
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {commonUses.map((use) => (
                  <li key={use} className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 text-gray-700 text-sm font-medium">
                    <Check className="w-4 h-4 text-[#0B4A9C] shrink-0" />
                    {use}
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 mt-4 text-sm">With Go India Cab, every ride remains unperturbed, secure, and hassle-free.</p>
            </section>

            {/* Section 6: Nearby Areas */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Areas We Serve Near Anand Niketan
              </h2>
              <div className="flex flex-wrap gap-2">
                {locality.nearbyAreas.map((area) => (
                  <span key={area} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 border border-gray-200">
                    {area}
                  </span>
                ))}
              </div>
            </section>

            {/* FAQs */}
            {locality.faqs && locality.faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={locality.faqs} title="Frequently Asked Questions (FAQs)" />
              </div>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-[#0B4A9C] text-white text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-3">Book a Taxi in Anand Niketan</h2>
              <p className="text-blue-100 mb-6 leading-relaxed">
                For instant and easy taxi booking in Anand Niketan, visit our website or call us anytime. Our 24/7 customer service will help you book a cab, know taxi charges, or answer any queries about your route. Go India Cab offers flexible options — rent a car for a couple of hours or for an entire day.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={`tel:${siteConfig.phone.booking1}`}
                  className="inline-flex items-center gap-2 bg-white text-[#0B4A9C] font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all"
                >
                  Call {siteConfig.phone.booking1}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  {siteConfig.email}
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-sm text-gray-500 mb-2">Need a cab right now?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Call our team</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg">{siteConfig.phone.booking1}</Button>
                </a>
              </div>
              <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                <p className="text-sm font-bold text-[#0B4A9C] mb-2">Travelling to/from Airport?</p>
                <p className="text-xs text-gray-600 mb-3">Anand Niketan is close to IGI Airport. Book your airport transfer now.</p>
                <Link
                  href="/cab-service-in-delhi"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]"
                >
                  Cab Service in Delhi →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}

// Moti Bagh-specific rich content page
function MotiBaghCabServicePage({ locality }: { locality: (typeof cabServiceLocalities)[0] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": `${siteConfig.url}/cab-service-in-moti-bagh/#service`,
        "name": "Go India Cab – Cab Service in Moti Bagh",
        "url": `${siteConfig.url}/cab-service-in-moti-bagh/`,
        "telephone": siteConfig.phone.booking1,
        "email": siteConfig.email,
        "areaServed": { "@type": "City", "name": "Delhi" },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Moti Bagh",
          "addressRegion": "Delhi",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.url },
          { "@type": "ListItem", "position": 2, "name": "Cab Service in Moti Bagh", "item": `${siteConfig.url}/cab-service-in-moti-bagh/` }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": locality.faqs?.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  };

  const fareTable = [
    { vehicle: "Wagon-R / Santro (3+1 Pax)", pkg8h: "₹1,600", pkg10h: "₹2,000", extraKm: "₹10 / KM" },
    { vehicle: "Dzire / Etios (4+1 Pax)", pkg8h: "₹2,000", pkg10h: "₹2,400", extraKm: "₹12 / KM" },
    { vehicle: "Maruti Ertiga (6+1 Pax)", pkg8h: "₹2,500", pkg10h: "₹3,000", extraKm: "₹15 / KM" },
    { vehicle: "Toyota Innova (6+1 Pax)", pkg8h: "₹3,000", pkg10h: "₹3,500", extraKm: "₹18 / KM" },
    { vehicle: "Innova Crysta (6+1 Pax)", pkg8h: "₹3,500", pkg10h: "₹4,000", extraKm: "₹20 / KM" },
    { vehicle: "Innova Hycross (6+1 Pax)", pkg8h: "₹3,800", pkg10h: "₹4,300", extraKm: "₹22 / KM" },
    { vehicle: "Tempo Traveller (12 Seater)", pkg8h: "₹5,500", pkg10h: "₹6,000", extraKm: "₹25 / KM" },
    { vehicle: "Tempo Traveller (16 Seater)", pkg8h: "₹6,000", pkg10h: "₹6,800", extraKm: "₹28 / KM" },
    { vehicle: "Urbania (12 Seater)", pkg8h: "₹6,500", pkg10h: "₹7,200", extraKm: "₹30 / KM" },
    { vehicle: "Urbania (16 Seater)", pkg8h: "₹7,200", pkg10h: "₹7,800", extraKm: "₹32 / KM" },
    { vehicle: "Tempo Traveller (20 Seater)", pkg8h: "₹7,800", pkg10h: "₹8,500", extraKm: "₹40 / KM" },
    { vehicle: "Urbania (20 Seater)", pkg8h: "₹8,500", pkg10h: "₹9,200", extraKm: "₹40 / KM" },
  ];

  const commonUses = [
    "Daily Office Commute In and Out",
    "Airport Pick-Up and Drop-Off",
    "Shopping and Local Errands",
    "Hotel Transfers and Conference Transfers",
    "Sightseeing Within Delhi",
    "Transport for Weddings and Events",
  ];

  return (
    <div className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: "Cab Service in Moti Bagh" }]} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Cab Service in Moti Bagh | Local Taxi Service in Moti Bagh
          </h1>
          <p className="text-gray-600 mt-4 max-w-3xl text-lg leading-relaxed">
            Finding a reliable and economical cab service in Moti Bagh was never easier. Go India Cab is your one-stop shop for all travel needs — local taxi rides, airport transfers, and outstation trips. We offer 24/7 service, professional drivers, and transparent local taxi rates in Moti Bagh.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={`tel:${siteConfig.phone.booking1}`}
              className="inline-flex items-center gap-2 bg-[#0B4A9C] hover:bg-[#083875] text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              Call {siteConfig.phone.booking1}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-6 py-3 rounded-xl hover:border-[#0B4A9C] hover:text-[#0B4A9C] transition-all"
            >
              {siteConfig.email}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-14">

            {/* Section 1: Best Cab Service */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Best Cab Service in Moti Bagh
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Go India Cab is synonymous with Cab Services in Moti Bagh. We have a fleet of well-maintained vehicles, expertly trained and professional chauffeur services, and plenty of bargain local or outstation travel packages. Travelling on business, shopping, or sightseeing — go with ease and carefree with our Taxi Service in Moti Bagh, as we make for you a seamless travel experience.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We take pride in offering an extensive fleet that includes hatchbacks, sedans, SUVs, and tempo travellers for group travel. Whatever the size of your group or your budget, Go India Cab caters with the vehicle that matches exactly.
              </p>
            </section>

            {/* Section 2: Services */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Cab Services Available in Moti Bagh
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    title: "Local Taxi Service in Moti Bagh – For All Your Travel Needs",
                    body: "Our Local Taxi Service in Moti Bagh suits your day-to-day use. Whether it's to go for meetings, shopping, or visit nearby places, we have flexible hourly packages to fit those travel requirements. Plan as per your convenience by selecting between 80 KM / 8 Hours or 100 KM / 10 Hours. This service provides Car Hire in Moti Bagh to both individuals and corporates. Our transparent pricing system means you only pay for what you have used — no hidden charges or surge pricing."
                  },
                  {
                    icon: Clock,
                    title: "24 Hours Taxi Service in Moti Bagh – At Any Time",
                    body: "Go India Cab provides a 24 Hours Taxi Service in Moti Bagh. That means you may book a ride at any hour of any day. For an early morning airport drop or a late-night pickup, our cabs are available anytime, all day long. We have a 24-hour customer service number to make bookings fast and service prompt. The company values time and comfort, which is why our 24 Hours Taxi Service in Moti Bagh prioritises punctuality and reliability."
                  },
                  {
                    icon: Plane,
                    title: "Airport Transfer from Moti Bagh",
                    body: "Need a reliable airport cab from Moti Bagh to IGI Airport or a pickup on arrival? Share your flight number, terminal, arrival or departure time and pickup address. We confirm the meeting point, waiting-time allowance, and any applicable charges before your booking."
                  },
                  {
                    icon: CarFront,
                    title: "Outstation Cab Service from Moti Bagh",
                    body: "Our Cab Service in Moti Bagh will also take you out of town to popular places such as Agra, Jaipur, Haridwar, Rishikesh, and Shimla. Go India Cab ensures comfortable long-distance travel at affordable prices. Choose a one-way drop or a round trip depending on your itinerary."
                  },
                  {
                    icon: Users,
                    title: "Car Hire in Moti Bagh for City and Outstation Trips",
                    body: "Whether it's a short visit to nearby tourism places, attending business-related events, or exploring various sites around Delhi, our Car Hire in Moti Bagh services are just perfect. Go for compact sedans, luxury cars, or spacious tempo travellers, depending on whether you're travelling with family or a group."
                  },
                ].map((s) => (
                  <div key={s.title} className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <s.icon className="w-5 h-5 text-[#0B4A9C] shrink-0" />
                      {s.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{s.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Fare Table */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Local Taxi Rate in Moti Bagh
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Go India Cab, we strongly believe in bringing out the best value for your money. Our Local Taxi Rates in Moti Bagh are affordable and made especially for all budgets. Here is our updated taxi fare chart for local travel:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#0B4A9C] text-white">
                      <th className="text-left p-3 font-bold rounded-tl-lg">Vehicle Type</th>
                      <th className="text-left p-3 font-bold">80 KM / 8 Hours</th>
                      <th className="text-left p-3 font-bold">100 KM / 10 Hours</th>
                      <th className="text-left p-3 font-bold rounded-tr-lg">Extra KM</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fareTable.map((row, i) => (
                      <tr key={row.vehicle} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="p-3 font-semibold text-gray-900 border-b border-gray-100">{row.vehicle}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.pkg8h}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.pkg10h}</td>
                        <td className="p-3 text-gray-700 border-b border-gray-100">{row.extraKm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Our Local Taxi Rates in Moti Bagh are transparent with no hidden costs. Choose from flexible packages according to your travel needs.
              </p>
            </section>

            {/* Section 4: Why Choose */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Reasons to Choose Go India Cab for Moti Bagh Taxi Services
              </h2>
              <ul className="space-y-3">
                {[
                  { title: "Cheap Taxi Rates", body: "The most affordable rates for local and outstation travel available." },
                  { title: "Well-Maintained Vehicles", body: "Cars are clean, comfortable, and well-serviced frequently." },
                  { title: "Professional Drivers", body: "Experienced chauffeurs with thorough knowledge of all routes." },
                  { title: "24×7 Availability", body: "Our 24 Hours Taxi Service in Moti Bagh assures anytime travel." },
                  { title: "Flexible Packages", body: "Choose from an 8-hour or 10-hour local taxi plan." },
                  { title: "Online Booking", body: "Easy and instant cab booking through website or phone." },
                  { title: "Credible Brand", body: "Go India Cab enjoys a reputed standing in Delhi for safe and trusted travel." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm"><strong>{item.title}</strong> – {item.body}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 5: Common Uses */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Most Common Uses of Local Taxi Service in Moti Bagh
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {commonUses.map((use) => (
                  <li key={use} className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 text-gray-700 text-sm font-medium">
                    <Check className="w-4 h-4 text-[#0B4A9C] shrink-0" />
                    {use}
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 mt-4 text-sm">With Go India Cab, every ride becomes smooth, safe, and hassle-free.</p>
            </section>

            {/* Section 6: Nearby Areas */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Areas We Serve Near Moti Bagh
              </h2>
              <div className="flex flex-wrap gap-2">
                {locality.nearbyAreas.map((area) => (
                  <span key={area} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 border border-gray-200">
                    {area}
                  </span>
                ))}
              </div>
            </section>

            {/* FAQs */}
            {locality.faqs && locality.faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={locality.faqs} title="Frequently Asked Questions (FAQs)" />
              </div>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-[#0B4A9C] text-white text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-3">Taxi Booking in Moti Bagh</h2>
              <p className="text-blue-100 mb-6 leading-relaxed">
                For instant and easy taxi booking in Moti Bagh, visit our website or call us anytime. Our 24/7 customer service will help you book a cab, get taxi fares, or answer any queries about your route. Go India Cab offers flexible options — hire a car for a couple of hours or for an entire day.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={`tel:${siteConfig.phone.booking1}`}
                  className="inline-flex items-center gap-2 bg-white text-[#0B4A9C] font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all"
                >
                  Call {siteConfig.phone.booking1}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  {siteConfig.email}
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-sm text-gray-500 mb-2">Need a cab right now?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Call our team</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg">{siteConfig.phone.booking1}</Button>
                </a>
              </div>
              <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                <p className="text-sm font-bold text-[#0B4A9C] mb-2">Travelling to/from Airport?</p>
                <p className="text-xs text-gray-600 mb-3">Moti Bagh is close to IGI Airport. Book your airport transfer now.</p>
                <Link
                  href="/cab-service-in-delhi"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]"
                >
                  Cab Service in Delhi →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}

// Karol Bagh-specific rich content page
function KarolBaghCabServicePage({ locality }: { locality: (typeof cabServiceLocalities)[0] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": `${siteConfig.url}/cab-service-in-karol-bagh/#service`,
        "name": "Go India Cab – Cab Service in Karol Bagh",
        "url": `${siteConfig.url}/cab-service-in-karol-bagh/`,
        "telephone": siteConfig.phone.booking1,
        "email": siteConfig.email,
        "areaServed": { "@type": "Place", "name": "Karol Bagh, New Delhi" },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "WZ-69, First Floor Todapur Periphery Rd, Todapur",
          "addressLocality": "New Delhi",
          "addressRegion": "Delhi",
          "postalCode": "110012",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.url },
          { "@type": "ListItem", "position": 2, "name": "Cab Service in Karol Bagh", "item": `${siteConfig.url}/cab-service-in-karol-bagh/` }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": locality.faqs?.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  };

  const fareTable = locality.fareTable ?? [];

  const outstationRoutes = [
    { title: "Cab Service in Delhi", href: "/cab-service-in-delhi", note: "Broader Delhi city cab service" },
    { title: "Taxi Service in Paharganj", href: "/taxi-service-in-paharganj", note: "Nearby neighbourhood page" },
    { title: "Popular Outstation Routes", href: "/popular-routes", note: "Explore all outstation cab routes" },
    { title: "Contact Go India Cab", href: "/contact-us", note: "Booking and support enquiries" },
  ];

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: "Cab Service in Karol Bagh" }]} />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Cab Service in Karol Bagh
          </h1>
          <p className="text-gray-600 mt-4 max-w-3xl text-lg leading-relaxed">
            {locality.description}
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-[#0B4A9C] hover:bg-[#083875] text-white font-bold px-6 py-3 rounded-xl transition-all">
              Call {siteConfig.phone.booking1}
            </a>
            <a href={`tel:${siteConfig.phone.booking2}`} className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-6 py-3 rounded-xl hover:border-[#0B4A9C] hover:text-[#0B4A9C] transition-all">
              {siteConfig.phone.booking2}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-14">

            {/* Services */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Cab Services Available in Karol Bagh</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {locality.services.map((service, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 shrink-0" /> {service}
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 text-center">
                  <ShieldCheck className="w-9 h-9 text-[#0B4A9C] mx-auto mb-2" />
                  <p className="font-bold text-gray-900 text-sm">Verified Drivers</p>
                </div>
                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 text-center">
                  <CarFront className="w-9 h-9 text-[#0B4A9C] mx-auto mb-2" />
                  <p className="font-bold text-gray-900 text-sm">Clean Vehicles</p>
                </div>
                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 text-center">
                  <MapPin className="w-9 h-9 text-[#0B4A9C] mx-auto mb-2" />
                  <p className="font-bold text-gray-900 text-sm">GPS Tracking</p>
                </div>
              </div>
            </section>

            {/* Book Local Taxi */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Book a Local Taxi in Karol Bagh</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Whether you are travelling from home, a hotel, office or nearby market, request a cab for a point-to-point ride or a planned hourly/day package. Confirm pickup time, waiting allowance, included kilometres and extra-hour or extra-kilometre charges before booking.
              </p>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Explore Karol Bagh and Nearby Areas</h3>
              <p className="text-gray-600 leading-relaxed">
                Karol Bagh is a busy shopping and commercial neighbourhood in Delhi. Ajmal Khan Road and Ghaffar Market are key local destinations. You can also request trips to Connaught Place, India Gate and the Red Fort. For market pickups, agree on a convenient and accessible meeting point with the driver, as some streets may be congested or subject to traffic restrictions.
              </p>
            </section>

            {/* Fare Table */}
            {fareTable.length > 0 && (
              <section>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Local Taxi Packages and Fare in Karol Bagh</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Two local rental options are listed: 80 KM / 8 Hours and 100 KM / 10 Hours. Confirm the package price, included distance and duration, extra kilometre and extra hour charges, tolls, parking, driver allowance and applicable taxes before booking.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-5 rounded-xl border border-gray-200 bg-gray-50">
                    <h3 className="font-bold text-gray-900 mb-2">80 KM / 8 Hours Package</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">Suitable for a full day of local travel within Karol Bagh and nearby Delhi areas. Starts at ₹1,600 for a Wagon-R/Santro. Extra kilometre and extra hour charges apply if limits are exceeded.</p>
                  </div>
                  <div className="p-5 rounded-xl border border-gray-200 bg-gray-50">
                    <h3 className="font-bold text-gray-900 mb-2">100 KM / 10 Hours Package</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">More distance and time for longer city itineraries. Starts at ₹2,000 for a Wagon-R/Santro. Confirm extra kilometre rate, extra hour rate and any other applicable charges before booking.</p>
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Taxi Fare by Vehicle Type</h2>
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                  <table className="w-full text-sm">
                    <thead className="bg-[#0B4A9C] text-white">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold">Vehicle</th>
                        <th className="px-4 py-3 text-left font-semibold">Capacity</th>
                        <th className="px-4 py-3 text-left font-semibold">80 KM / 8 Hrs</th>
                        <th className="px-4 py-3 text-left font-semibold">100 KM / 10 Hrs</th>
                        <th className="px-4 py-3 text-left font-semibold">Extra KM</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fareTable.map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                          <td className="px-4 py-3 font-medium text-gray-900">{row.vehicle}</td>
                          <td className="px-4 py-3 text-gray-600">{row.capacity}</td>
                          <td className="px-4 py-3 font-semibold text-[#0B4A9C]">{row.pkg80km}</td>
                          <td className="px-4 py-3 font-semibold text-[#0B4A9C]">{row.pkg100km}</td>
                          <td className="px-4 py-3 text-gray-600">{row.extraKm}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="text-xs text-gray-500 px-4 py-3 bg-gray-50 border-t border-gray-200">
                    Rates shown are from the live page. Confirm whether GST, tolls, parking, fuel and driver allowance are included. Ask about extra-hour rates and minimum billing rules before booking.
                  </p>
                </div>
              </section>
            )}

            {/* Market & Attractions */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Cab Service for Karol Bagh Market and Nearby Attractions</h2>
              <p className="text-gray-600 leading-relaxed">
                Karol Bagh is a popular shopping and dining area in Delhi. Travellers may need a cab for Ajmal Khan Road, Ghaffar Market and nearby shopping streets, or for onward visits to Connaught Place, India Gate and the Red Fort. Share the exact destination and preferred drop point when booking. During busy periods, a nearby accessible pickup or drop point may be more practical than stopping directly on a crowded market road.
              </p>
            </section>

            {/* Transfers */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Airport Pickup and Drop from Karol Bagh</h2>
              <p className="text-gray-600 leading-relaxed">
                Request a pickup or drop between Karol Bagh and Delhi Airport (IGI), or book a hotel or railway-station transfer. Share the exact address, terminal or station, travel time, passenger count and luggage details. For airport pickups, provide your flight number and confirm waiting time, parking charges and the meeting point before the journey.
              </p>
            </section>

            {/* Outstation */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Outstation Taxi from Karol Bagh</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Planning a trip outside Delhi? Request an outstation cab to Agra, Jaipur, Chandigarh or other destinations. Share your exact pickup and drop addresses and whether you need a one-way or return journey to receive the correct quote. Outstation fare rules differ from local hourly packages — confirm minimum daily running, driver allowance, tolls, state taxes and parking separately.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {outstationRoutes.map((r) => (
                  <Link key={r.href} href={r.href} className="flex flex-col p-4 rounded-xl border border-gray-200 bg-white hover:border-[#0B4A9C] hover:shadow-sm transition-all group">
                    <span className="text-sm font-bold text-gray-800 group-hover:text-[#0B4A9C] mb-1">{r.title}</span>
                    <span className="text-xs text-gray-500">{r.note}</span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Vehicle Options */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Vehicle Options for Families and Groups</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                The page lists hatchbacks, sedans, SUVs, Innova models, Tempo Travellers and Urbania vehicles. Choose according to passenger count and luggage. Confirm the exact vehicle model, seating configuration, luggage capacity and availability before booking.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "Hatchback", desc: "Wagon-R / Santro – up to 3+1 passengers; suitable for short local trips with limited luggage.", seats: "3+1 Pax" },
                  { name: "Sedan", desc: "Dzire / Etios – up to 4+1 passengers; comfortable for city travel and short outstation trips.", seats: "4+1 Pax" },
                  { name: "SUV", desc: "Ertiga / Innova / Innova Crysta / Innova Hycross – up to 6+1 passengers; better for families and longer journeys.", seats: "6+1 Pax" },
                  { name: "Tempo Traveller", desc: "12, 16 or 20 seater options for groups. Confirm seating configuration and route suitability.", seats: "12–20 Seater" },
                  { name: "Urbania", desc: "12, 16 or 20 seater options for larger groups requiring more comfort. Confirm availability and route suitability.", seats: "12–20 Seater" },
                ].map((v) => (
                  <div key={v.name} className="p-5 rounded-xl border border-gray-200 bg-gray-50 flex flex-col gap-2">
                    <h3 className="font-bold text-gray-900">{v.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1">{v.desc}</p>
                    <span className="text-xs font-semibold text-[#0B4A9C] bg-blue-50 px-3 py-1 rounded-full w-fit">{v.seats}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Why Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Why Choose Go India Cab</h2>
              <ul className="space-y-3">
                {[
                  "Local hourly packages for 80 KM / 8 Hours and 100 KM / 10 Hours.",
                  "Multiple vehicle categories for individuals, families and groups.",
                  "Booking assistance available through published phone numbers.",
                  "Local, airport-transfer and outstation trip quotes can be requested.",
                  "Ask for a fare breakup and confirm vehicle details before travel.",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm">{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* How to Book */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">How to Book a Cab in Karol Bagh</h2>
              <ol className="space-y-3">
                {[
                  "Enter your pickup location in Karol Bagh and your destination.",
                  "Select local hourly rental, airport/station transfer or outstation travel.",
                  "Choose your travel date, pickup time and passenger count.",
                  "Select a vehicle category and request the complete fare breakup.",
                  "Confirm package limits, extra charges, vehicle details and booking information.",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <span className="w-7 h-7 rounded-full bg-[#0B4A9C] text-white text-sm font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                    <span className="pt-0.5 text-sm">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Nearby Areas */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Popular Places and Pickup Areas Near Karol Bagh</h2>
              <div className="flex flex-wrap gap-2">
                {locality.nearbyAreas.map((area, idx) => (
                  <span key={idx} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 border border-gray-200">{area}</span>
                ))}
              </div>
            </section>

            {/* FAQs */}
            {locality.faqs && locality.faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={locality.faqs} title="Frequently Asked Questions About Cab Service in Karol Bagh" />
              </div>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-[#0B4A9C] text-white text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-3">Book a Cab in Karol Bagh</h2>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Need a local taxi, airport transfer or outstation cab from Karol Bagh? Share your travel details and request an available vehicle and fare quote. Review the booking terms before confirming.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white text-[#0B4A9C] font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all">
                  Call {siteConfig.phone.booking1}
                </a>
                <a href={`tel:${siteConfig.phone.booking2}`} className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all">
                  {siteConfig.phone.booking2}
                </a>
                <Link href="/contact-us" className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all">
                  Contact Us
                </Link>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-sm text-gray-500 mb-2">Need a cab right now?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Call our team</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg mb-3">{siteConfig.phone.booking1}</Button>
                </a>
                <a href={`tel:${siteConfig.phone.booking2}`}>
                  <Button variant="outline" className="w-full">{siteConfig.phone.booking2}</Button>
                </a>
              </div>
              <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                <p className="text-sm font-bold text-[#0B4A9C] mb-2">Nearby Neighbourhood</p>
                <p className="text-xs text-gray-600 mb-3">Looking for taxi service in Paharganj? Visit the dedicated page.</p>
                <Link href="/taxi-service-in-paharganj" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4A9C] underline underline-offset-2 hover:text-[#083875]">
                  Taxi Service in Paharganj →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}

// Generic locality page (all slugs except delhi)
function GenericLocalityPage({ locality }: { locality: (typeof cabServiceLocalities)[0] }) {
  return (
    <div className="bg-white min-h-screen">
      <CabSearchWidget />

      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <Breadcrumb items={[{ label: `Cab Service in ${locality.area}` }]} />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">{locality.title}</h1>
              <p className="text-gray-600 mt-4 max-w-2xl text-lg">{locality.description}</p>
            </div>
            <div className="w-full md:w-1/2 lg:w-2/5 flex justify-end">
              <Image src="/premium-cab.png" alt={`Cab Service in ${locality.area}`} width={600} height={400} className="object-cover rounded-xl shadow-2xl hover:scale-105 transition-transform duration-500" priority />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">About Our Service in {locality.area}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Go India Cab offers reliable cab services in <strong>{locality.area}, {locality.city}</strong>. Whether you need a local drop, an airport transfer, or an outstation trip from {locality.area}, we have vehicle options to suit your travel needs.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                  <ShieldCheck className="w-10 h-10 text-[#0B4A9C] mx-auto mb-3" />
                  <p className="font-bold text-gray-900">Verified Drivers</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                  <CarFront className="w-10 h-10 text-[#0B4A9C] mx-auto mb-3" />
                  <p className="font-bold text-gray-900">Clean Vehicles</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                  <MapPin className="w-10 h-10 text-[#0B4A9C] mx-auto mb-3" />
                  <p className="font-bold text-gray-900">Booking Support</p>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Services Offered</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {locality.services.map((service, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <Check className="w-5 h-5 text-green-500 mr-2" /> {service}
                  </li>
                ))}
              </ul>
              {locality.nearbyAreas && locality.nearbyAreas.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Areas We Serve</h3>
                  <div className="flex flex-wrap gap-2">
                    {locality.nearbyAreas.map((area, idx) => (
                      <span key={idx} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 border border-gray-200">{area}</span>
                    ))}
                  </div>
                </div>
              )}
            </section>
            {locality.faqs && locality.faqs.length > 0 && (
              <div className="pt-8 border-t border-gray-200">
                <FAQSection faqs={locality.faqs} title={`FAQs about Cab Service in ${locality.area}`} />
              </div>
            )}
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              <BookingForm variant="sidebar" />
              <div className="mt-6 bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-sm text-gray-500 mb-2">Need a cab right now?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Call our dispatcher</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg">{siteConfig.phone.booking1}</Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default async function CabServiceLocalityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locality = cabServiceLocalities.find((l) => l.slug === slug);

  if (!locality) {
    notFound();
  }

  if (slug === "delhi") {
    return <DelhiCabServicePage locality={locality} />;
  }

  if (slug === "agra") {
    return <AgraCabServicePage locality={locality} />;
  }

  if (slug === "jaipur") {
    return <JaipurCabServicePage locality={locality} />;
  }

  if (slug === "shanti-niketan") {
    return <ShantiNiketanCabServicePage locality={locality} />;
  }

  if (slug === "anand-niketan") {
    return <AnandNiketanCabServicePage locality={locality} />;
  }

  if (slug === "moti-bagh") {
    return <MotiBaghCabServicePage locality={locality} />;
  }

  if (slug === "karol-bagh") {
    return <KarolBaghCabServicePage locality={locality} />;
  }

  return <GenericLocalityPage locality={locality} />;
}
