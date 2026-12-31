import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { Button } from "@/src/components/common/Button";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { TempoNetwork } from "@/src/components/delhi/TempoNetwork";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";
import { Check, Users, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Bus Rental in Delhi | AC Mini Bus & Luxury Coach Hire – Go India Cab",
  description:
    "Book a bus on rent in Delhi for weddings, corporate events, school trips, airport transfers and outstation tours. Choose a suitable seating capacity and request a quote.",
  alternates: {
    canonical: `${siteConfig.url}/bus-rental-in-delhi`,
  },
};

const fleet = [
  {
    title: "Mini Bus Rental",
    capacity: "27–35 Seater",
    fare: "₹30–₹35/km",
    dayRate: "₹8,000–₹10,000/day",
    suitable: "Compact groups, small weddings, school outings",
    luggage: "Moderate luggage; confirm at booking",
    note: "Indicative rates. Confirm current pricing with the booking team.",
  },
  {
    title: "Full-Size Bus",
    capacity: "40–50 Seater",
    fare: "₹35–₹40/km",
    dayRate: "₹11,000–₹13,000/day",
    suitable: "Large groups, corporate events, big weddings",
    luggage: "Higher luggage capacity; confirm at booking",
    note: "Indicative rates. Confirm current pricing with the booking team.",
  },
];

const useCases = [
  {
    label: "Wedding Guest Transportation",
    desc: "Arrange guest transfers between hotels, wedding venues, railway stations and airports.",
  },
  {
    label: "Corporate Events & Outings",
    desc: "Group transfers for conferences, seminars, team outings and employee transportation.",
  },
  {
    label: "School & College Trips",
    desc: "Shared transport for educational visits, excursions and group activities.",
  },
  {
    label: "Airport & Railway Transfers",
    desc: "Group pickups and drops at IGI Airport and New Delhi Railway Station.",
  },
  {
    label: "Pilgrimage & Family Tours",
    desc: "Multi-day journeys to Haridwar, Mathura, Vaishno Devi and other pilgrimage sites.",
  },
  {
    label: "Local Sightseeing & Outstation",
    desc: "Delhi city tours and outstation trips to Jaipur, Shimla, Jim Corbett and more.",
  },
];

const faqs = [
  {
    question: "How can I rent a bus in Delhi?",
    answer:
      "Contact Go India Cab by phone, WhatsApp or website enquiry. Share your travel date, route, passenger count, luggage and trip type to request a suitable vehicle and quote.",
  },
  {
    question: "What bus seating capacities are available?",
    answer:
      "The current fleet includes examples of 27-seater, 35-seater and 50-seater options. Confirm the currently available capacities and exact passenger-seat count with the booking team before confirming.",
  },
  {
    question: "What is the bus rental price in Delhi?",
    answer:
      "The fare depends on vehicle type, route, duration, kilometres and applicable charges. Indicative figures for mini buses (27–35 seater) are ₹8,000–₹10,000/day and ₹30–₹35/km; for full-size buses (40–50 seater) ₹11,000–₹13,000/day and ₹35–₹40/km. Request a written quotation before booking.",
  },
  {
    question: "Do you provide AC buses in Delhi?",
    answer:
      "AC is described as a standard amenity in the bus fleet. Confirm AC availability for the specific vehicle category assigned to your booking.",
  },
  {
    question: "Can I book a bus for a wedding in Delhi?",
    answer:
      "Yes. Wedding guest transportation is one of the listed use cases. Share venue locations, guest count, event timings and trip schedule to receive a quote.",
  },
  {
    question: "Can I hire a bus for corporate events?",
    answer:
      "Yes. Corporate travel, seminars, team outings and events are supported. Provide passenger count, pickup points, schedule and route requirements.",
  },
  {
    question: "Are buses available for school and college trips?",
    answer:
      "School and college trips are listed as use cases. Ask the operator to confirm the assigned vehicle's seating, permits, insurance, driver documents and safety arrangements.",
  },
  {
    question: "Can I book a bus from Delhi for outstation travel?",
    answer:
      "Yes. The page mentions destinations such as Jaipur, Shimla, Jim Corbett, Haridwar, Mathura and Vaishno Devi. Confirm route availability, minimum running and applicable charges for your date.",
  },
  {
    question: "Do luxury buses have washrooms?",
    answer:
      "Luxury coaches with washrooms and extra legroom may be available. Confirm whether a coach with a washroom is available for your date and route; do not assume it is included in every bus.",
  },
  {
    question: "Are tolls, parking and state permits included in the fare?",
    answer:
      "Not automatically. Ask for a written fare breakup covering tolls, parking, permits, driver allowance, GST and other applicable charges before confirming.",
  },
  {
    question: "Can I book a bus for airport transfers?",
    answer:
      "Yes. Airport transfers are a listed use case. Share the airport terminal, flight details, arrival/departure time, passenger count and luggage details.",
  },
  {
    question: "How early should I book a bus?",
    answer:
      "For weddings, school trips and large events, enquire as early as possible. Availability should be confirmed for your specific date.",
  },
];

export default function BusRentalPage() {
  return (
    <div className="bg-white min-h-screen">
      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-light py-12 md:py-16 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Bus Rental in Delhi" }]} />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-semibold text-dark">
              Bus Rental in Delhi for Local, Event and{" "}
              <span className="text-primary">Outstation Group Travel</span>
            </h1>
            <p className="text-gray-text mt-4 text-lg leading-relaxed">
              Looking for a bus on rent in Delhi for a wedding, corporate event,
              school trip or group tour? Go India Cab helps you request group
              transportation based on your passenger count, route, travel date
              and luggage requirements. Choose from available mini-bus and bus
              categories after confirming the actual seating capacity, vehicle
              type and amenities for your trip.
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              <a href={`tel:${siteConfig.phone.booking1}`}>
                <Button size="lg">
                  <Phone className="w-4 h-4 mr-2" />
                  Get a Bus Quote
                </Button>
              </a>
              <Link href="#fleet">
                <Button size="lg" variant="outline">
                  View Bus Options
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-16 space-y-20">

        {/* Hire a Bus */}
        <section>
          <h2 className="text-2xl font-semibold text-dark mb-4">
            Hire a Bus in Delhi for Your Group
          </h2>
          <p className="text-gray-text text-lg max-w-3xl">
            A smaller minibus may suit a compact group, while a larger coach may
            be more appropriate for bigger events or long-distance group travel.
            The best option depends not only on passenger count but also on
            luggage, route access, journey duration and the seating layout. Ask
            the booking team to confirm the exact number of passenger seats
            before booking.
          </p>
        </section>

        {/* Fleet Section */}
        <section id="fleet">
          <h2 className="text-2xl font-semibold text-dark mb-3">
            Bus and Coach Options Available
          </h2>
          <p className="text-gray-text text-lg mb-8 max-w-3xl">
            Select a vehicle based on the number of passengers, luggage volume,
            trip duration and route. The final passenger capacity and luggage
            space should be confirmed at booking as vehicle layouts can vary.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fleet.map((v) => (
              <div
                key={v.title}
                className="border border-border rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-dark">{v.title}</h3>
                  <span className="bg-primary/10 text-primary font-bold text-sm px-3 py-1 rounded-full">
                    {v.capacity}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-text text-sm mb-1">
                  <Users className="w-4 h-4 shrink-0 text-accent" />
                  <span>{v.suitable}</span>
                </div>
                <p className="text-sm text-dark font-medium mt-2">
                  {v.dayRate} &nbsp;|&nbsp; {v.fare}
                </p>
                <p className="text-xs text-gray-text mt-1">{v.luggage}</p>
                <p className="text-xs text-accent-ink mt-3 bg-primary-50 border border-primary-200 rounded-lg px-3 py-2">
                  {v.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-4 text-sm text-accent-ink">
            <strong>Note:</strong> Rates shown are indicative figures. The
            actual fare depends on vehicle category, route, total kilometres,
            trip duration and applicable charges. Request a written quotation
            before confirming.
          </div>
        </section>

        {/* Pricing Section */}
        <section>
          <h2 className="text-2xl font-semibold text-dark mb-4">
            Bus Rental Price in Delhi
          </h2>
          <p className="text-gray-text text-lg mb-6 max-w-3xl">
            Bus rental fares depend on vehicle category, seating capacity,
            travel date, route, total kilometres, trip duration, local package,
            outstation minimum running and operational requirements. Request a
            written quote that identifies all inclusions and exclusions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-dark mb-3">
                Local Bus Rental Packages
              </h3>
              <ul className="space-y-2 text-gray-text text-sm">
                <li>• Ask for the available hourly or full-day package</li>
                <li>• Confirm included hours and kilometre limits</li>
                <li>• Check extra-hour and extra-kilometre rates</li>
                <li>• Confirm waiting charges for multi-stop itineraries</li>
                <li>• Suitable for sightseeing, events and airport transfers</li>
              </ul>
            </div>
            <div className="bg-accent/5 border border-accent/20 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-dark mb-3">
                Outstation Bus Rental Rates
              </h3>
              <ul className="space-y-2 text-gray-text text-sm">
                <li>• Confirm one-way or round-trip availability</li>
                <li>• Ask about minimum daily running kilometres</li>
                <li>• Confirm overnight halt and driver allowance</li>
                <li>• Check hill-route suitability for your vehicle size</li>
                <li>• Popular routes: Jaipur, Shimla, Haridwar, Jim Corbett</li>
              </ul>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-dark mb-4">
            What Is Included in the Bus Fare?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Base per-kilometre rate",
              "Minimum kilometres per day",
              "Driver allowance",
              "Fuel charges",
              "Tolls and parking",
              "State taxes and permits",
              "Night charges",
              "Extra-hour charges",
              "GST (if applicable)",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 bg-gray-50 rounded-xl p-4 border border-border"
              >
                <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span className="text-dark text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-text text-sm mt-4">
            Avoid confirming a booking based on the per-km rate alone. Ask for a
            complete written quotation that clearly states what is included and
            what is payable separately.
          </p>
        </section>

        {/* Use Cases */}
        <section>
          <h2 className="text-2xl font-semibold text-dark mb-4">
            Bus Rental for Every Occasion
          </h2>
          <p className="text-gray-text text-lg mb-8 max-w-3xl">
            A bus is a practical choice whenever a group wants to travel
            together in one vehicle rather than splitting across multiple cabs or
            Tempo Travellers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((u) => (
              <div
                key={u.label}
                className="border border-border rounded-2xl p-5 bg-white shadow-sm"
              >
                <h3 className="font-semibold text-dark text-[17px] mb-2">{u.label}</h3>
                <p className="text-gray-text text-sm">{u.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Routes */}
        <section>
          <h2 className="text-2xl font-semibold text-dark mb-4">
            Popular Routes and Destinations from Delhi
          </h2>
          <p className="text-gray-text text-lg mb-6 max-w-3xl">
            Buses from Delhi can be used for local sightseeing, outstation road
            trips, corporate transfers, wedding guest movement and pilgrimage
            journeys. Popular destination examples include:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              "Jaipur",
              "Shimla",
              "Jim Corbett",
              "Haridwar",
              "Mathura",
              "Vaishno Devi",
            ].map((dest) => (
              <div
                key={dest}
                className="bg-gray-50 border border-border rounded-xl p-3 text-center text-dark font-semibold text-sm"
              >
                {dest}
              </div>
            ))}
          </div>
          <p className="text-gray-text text-sm mt-4">
            Route availability, travel time and vehicle suitability should be
            confirmed for your selected itinerary. Hill routes may have
            restrictions on larger vehicle sizes.
          </p>
        </section>

        {/* How to Choose */}
        <section>
          <h2 className="text-2xl font-semibold text-dark mb-6">
            How to Choose the Right Bus Size
          </h2>
          <div className="space-y-4 max-w-2xl">
            {[
              "Confirm the final passenger count, including children where they require a seat.",
              "Estimate the amount and size of luggage each passenger will carry.",
              "Check whether the route includes narrow roads, hill roads, restricted entry areas or venue access limitations.",
              "Compare the actual passenger seating capacity and luggage area of the available vehicles.",
              "For long journeys, ask about seat type, AC, charging facilities, washroom availability (if required) and rest-stop planning.",
              "Request a written quotation with all inclusions and extra charges.",
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {i + 1}
                </div>
                <p className="text-gray-text text-base pt-1">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to Book */}
        <section>
          <h2 className="text-2xl font-semibold text-dark mb-6">
            How to Book a Bus on Rent in Delhi
          </h2>
          <div className="space-y-4 max-w-2xl">
            {[
              "Call, WhatsApp or submit an enquiry through the Go India Cab website.",
              "Share the travel date, pickup/drop locations, passenger count, luggage and trip type.",
              "Ask the team to recommend a vehicle category and confirm the exact seat count and amenities.",
              "Review the written fare breakup, payment terms and cancellation policy.",
              "Confirm pickup time, reporting point and trip coordinator/driver contact details before travel.",
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {i + 1}
                </div>
                <p className="text-gray-text text-base pt-1">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Go India Cab */}
        <section>
          <h2 className="text-2xl font-semibold text-dark mb-4">
            Why Consider Go India Cab?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Experienced and verified drivers",
              "GPS-tracked vehicles",
              "Regular vehicle servicing",
              "Fully insured fleet",
              "24/7 customer support",
              "On-time service commitment",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 bg-gray-50 rounded-xl p-4 border border-border"
              >
                <Check className="w-5 h-5 text-green-500 shrink-0" />
                <span className="text-dark text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-text text-sm mt-4">
            Confirm the specific safety, insurance and support arrangements
            applicable to your booking before travel.
          </p>
        </section>

        {/* Internal Links */}
        <section>
          <h2 className="text-2xl font-semibold text-dark mb-4">
            Explore Other Group Transport Options
          </h2>
          <p className="text-gray-text text-lg mb-6 max-w-3xl">
            If your group is smaller, a Tempo Traveller may be a more suitable
            and cost-effective option.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Tempo Traveller on Rent in Delhi",
                href: "/tempo-traveller-on-rent-in-delhi",
                desc: "9 to 26 seater options for smaller groups",
              },
              {
                label: "26 Seater Tempo Traveller in Delhi",
                href: "/26-seater-tempo-traveller-in-delhi",
                desc: "High-capacity traveller for groups comparing with a bus",
              },
              {
                label: "Wedding Transportation in Delhi",
                href: "/tempo-traveller-on-rent-for-weddings-in-delhi",
                desc: "Event-specific group transport planning",
              },
              {
                label: "Cab Service in Delhi",
                href: "/cab-service-in-delhi",
                desc: "Smaller groups or individual transfers",
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border border-border rounded-2xl p-5 bg-white shadow-sm hover:shadow-md transition-shadow block"
              >
                <p className="font-bold text-primary text-sm mb-1">
                  {link.label}
                </p>
                <p className="text-gray-text text-xs">{link.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary-50 border border-primary-100 rounded-2xl p-8 md:p-12 text-center text-gray-900">
          <h2 className="text-2xl font-semibold mb-3">
            Request a Bus Rental Quote in Delhi
          </h2>
          <p className="text-gray-600 text-lg mb-6 max-w-2xl mx-auto">
            Tell Go India Cab your group size, travel date, route and trip
            requirements to check the suitable bus category and receive a
            quotation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${siteConfig.phone.booking1}`}>
              <Button size="lg" variant="accent">
                <Phone className="w-4 h-4 mr-2" />
                {siteConfig.phone.booking1}
              </Button>
            </a>
            <a href={`tel:${siteConfig.phone.booking2}`}>
              <Button
                size="lg"
                variant="outline"
              >
                {siteConfig.phone.booking2}
              </Button>
            </a>
          </div>
          <p className="text-white/60 text-sm mt-4">
            Or email us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="underline text-white/80"
            >
              {siteConfig.email}
            </a>
          </p>
        </section>

      </Container>

      {/* FAQ */}
      <TempoNetwork current="/bus-rental-in-delhi" wide />

      <FAQSection
        faqs={faqs}
        title="Frequently Asked Questions – Bus Rental in Delhi"
        subtitle="Common queries about hiring a bus or coach in Delhi."
      />
    </div>
  );
}
