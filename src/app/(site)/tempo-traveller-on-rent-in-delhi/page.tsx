import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { Button } from "@/src/components/common/Button";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";
import { Users, Phone, MessageCircle } from "lucide-react";
import Image from "next/image";
import { ScrollLink } from "@/src/components/common/ScrollLink";
import { TempoNetwork } from "@/src/components/delhi/TempoNetwork";
import { BlockView, inline } from "@/src/components/agra/AgraClusterPage";
import { tempoQuick, tempoSections, tempoFaqs } from "@/src/data/tempoMain";

export const metadata: Metadata = {
  title: "Tempo Traveller on Rent in Delhi – ₹24/km | Go India Cab",
  description:
    "Tempo Traveller on rent in Delhi: 9 to 26 seater price list from ₹24/km, route estimates, driver allowance, wedding and outstation hire. Get a written quote.",
  alternates: {
    canonical: `${siteConfig.url}/tempo-traveller-on-rent-in-delhi`,
  },
  openGraph: {
    images: [{ url: `${siteConfig.url}/tempo/force-urbania-exterior.jpg`, width: 1200, height: 900, alt: "White Force Urbania parked at sunset" }],
  },
};

const fleet = [
  {
    title: "9 Seater Tempo Traveller",
    link: "/9-seater-tempo-traveller-in-delhi",
    fare: "₹24/km",
    suitable: "Small family or compact group",
    luggage: "Limited luggage; confirm at booking",
  },
  {
    title: "12 Seater Tempo Traveller",
    link: "/12-seater-tempo-traveller-in-delhi",
    fare: "₹26/km",
    suitable: "Medium family group or small corporate team",
    luggage: "Moderate luggage; confirm at booking",
  },
  {
    title: "16 Seater Tempo Traveller",
    link: "/16-seater-tempo-traveller-in-delhi",
    fare: "₹28/km",
    suitable: "Larger family group or school outing",
    luggage: "Confirm luggage capacity at booking",
  },
  {
    title: "20 Seater Tempo Traveller",
    link: "/20-seater-tempo-traveller-in-delhi",
    fare: "₹30/km",
    suitable: "Corporate outing or large group event",
    luggage: "Confirm seat layout and luggage space",
  },
  {
    title: "22 Seater Tempo Traveller",
    link: "/22-seater-tempo-traveller-in-delhi",
    fare: "₹32/km",
    suitable: "Large group in a single vehicle",
    luggage: "Confirm seating layout and route suitability",
  },
  {
    title: "26 Seater Tempo Traveller",
    link: "/26-seater-tempo-traveller-in-delhi",
    fare: "₹34/km",
    suitable: "Wedding guest movement or institutional travel",
    luggage: "Confirm dimensions, luggage and route restrictions",
  },
];

const faqs = [
  {
    question: "What seating capacities are available for Tempo Traveller hire in Delhi?",
    answer: "Go India Cab currently lists 9, 12, 16, 20, 22 and 26-seater Tempo Travellers. Confirm the exact vehicle and seating layout available for your travel date.",
  },
  {
    question: "What is the Tempo Traveller rent per km in Delhi?",
    answer: "Indicative rates displayed on the page range from ₹24/km for a 9-seater to ₹34/km for a 26-seater. Confirm the current rate, minimum running kilometres and all additional charges before booking.",
  },
  {
    question: "Can I hire a Tempo Traveller for local Delhi sightseeing?",
    answer: "Yes, local use is available. Ask for the applicable hourly or full-day package, including the kilometre and hour limits, before confirming.",
  },
  {
    question: "Is a Tempo Traveller available for outstation trips from Delhi?",
    answer: "Yes, outstation travel is available. Share your destination and dates to confirm route availability, vehicle suitability and the final fare.",
  },
  {
    question: "Are the Tempo Travellers air-conditioned?",
    answer: "The fleet is described as luxury AC Force Tempo Travellers. Confirm AC availability for the specific vehicle assigned to your booking.",
  },
  {
    question: "Do the vehicles have pushback seats and luggage space?",
    answer: "The page lists pushback seats and luggage space as standard features. Confirm the exact layout and luggage capacity for your selected vehicle at booking.",
  },
  {
    question: "Which Tempo Traveller is suitable for a family trip?",
    answer: "Choose based on your passenger count and luggage. Share both details with the booking team and they will recommend the most suitable seating capacity.",
  },
  {
    question: "Can I book a Tempo Traveller for a wedding or corporate event?",
    answer: "Yes, wedding guest transport and corporate group travel are specifically supported. Confirm pickup schedules, multiple transfer points and vehicle availability well in advance.",
  },
  {
    question: "Are tolls, parking and driver allowance included in the fare?",
    answer: "The per-km rate does not automatically include all charges. Ask for a written quotation that clearly lists tolls, parking, driver allowance, state taxes, night charges and any other applicable fees.",
  },
  {
    question: "How can I book a Tempo Traveller with Go India Cab?",
    answer: "Share your travel date, pickup point, destination, passenger count and preferred seating capacity through the website booking form or call the published booking number.",
  },
];

const WA = "https://wa.me/919792000555";

// Each photo sits beside the section it illustrates.
const photos: Record<string, { file: string; title: string; alt: string }> = {
  "Which size should you book?": { file: "tempo-traveller-pushback-seats-interior", title: "Pushback seating with centre aisle", alt: "Tempo Traveller cabin with rows of pushback seats, centre aisle and speakers" },
  "Standard, Luxury and Maharaja variants": { file: "maharaja-tempo-traveller-interior", title: "Maharaja seating", alt: "Maharaja Tempo Traveller interior with cream recliner seats, armrests and a rear bench" },
  "Family holidays": { file: "tan-leather-luxury-seats", title: "Luxury individual seats", alt: "Luxury traveller cabin with tan and grey individual seats and wooden flooring" },
  "Wedding guest transport": { file: "luxury-seats-ambient-light", title: "Ambient cabin lighting", alt: "Quilted high-back seats lit with blue ambient lighting inside a luxury traveller" },
};

const anchor = (i: number) => `section-${i + 1}`;

export default function TempoTravellerPage() {
  const [priceList, ...guide] = tempoSections;
  const renderSection = (sec: (typeof tempoSections)[number], i: number) => (
    <section key={sec.heading} id={anchor(i)} className="flow-root scroll-mt-24">
      <h2 className="text-xl font-semibold text-dark mb-4">{sec.heading}</h2>
      {photos[sec.heading] && (
        <figure className={`mb-4 sm:w-64 sm:mb-2 ${i % 2 ? "sm:float-right sm:ml-6" : "sm:float-left sm:mr-6"}`}>
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border">
            <Image src={`/tempo/${photos[sec.heading].file}.jpg`} alt={photos[sec.heading].alt} fill sizes="(max-width: 640px) 100vw, 256px" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-center text-xs font-semibold text-gray-500">{photos[sec.heading].title}</figcaption>
        </figure>
      )}
      {sec.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`t${i}b${bi}`} />)}
    </section>
  );

  return (
    <div className="bg-white min-h-screen">
      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Tempo Traveller on Rent in Delhi" }]} />
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-2xl md:text-3xl font-semibold text-dark leading-tight">
                Tempo Traveller Hire in <span className="text-primary">Delhi</span> for 9 to 26 People
              </h1>
              <p className="text-gray-text mt-4 text-lg leading-relaxed">
                Planning a family holiday, corporate outing, wedding function or group tour? Book a Tempo Traveller on rent in Delhi with Go India Cab and travel together in one spacious vehicle. Choose from 9, 12, 16, 20, 22 and 26-seater options, subject to availability.
              </p>
              <div className="flex flex-wrap gap-4 mt-6">
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button size="lg">
                    <Phone className="w-4 h-4 mr-2" />
                    Get a Quote
                  </Button>
                </a>
                <Link href="#fleet">
                  <Button size="lg" variant="outline">View Fleet</Button>
                </Link>
              </div>
            </div>
            <figure className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                <Image src="/tempo/force-urbania-exterior.jpg" alt="White Force Urbania parked on open ground at sunset" fill priority sizes="(max-width: 1024px) 100vw, 480px" className="object-cover object-[50%_75%]" />
              </div>
              <figcaption className="mt-2 text-center text-xs font-semibold text-gray-500">Force Urbania</figcaption>
            </figure>
          </div>
        </Container>
      </div>

      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <article className="lg:col-span-2 min-w-0 space-y-12 text-gray-text leading-relaxed">
            <section className="quick-answer rounded-2xl border border-primary/30 bg-gray-light p-6">
              <h2 className="text-lg font-semibold text-dark">{tempoQuick.q}</h2>
              <p className="mt-2 text-lg">{inline(tempoQuick.a, "quick")}</p>
              <p className="mt-3 text-sm text-gray-500">Updated December 2026 by the {siteConfig.fullName} team</p>
            </section>

            {renderSection(priceList, 0)}

            <section id="fleet" className="scroll-mt-24">
              <h2 className="text-xl font-semibold text-dark mb-3">Choose the Right Tempo Traveller for Your Group</h2>
              <p className="mb-6">
                Select a vehicle based on the number of passengers, luggage volume, trip duration and route. The final passenger capacity and luggage space should be confirmed at booking because vehicle layouts can vary.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fleet.map((v) => (
                  <div key={v.title} className="relative group transition hover:border-primary hover:shadow-md border border-border rounded-2xl p-5 bg-white shadow-sm flex flex-col">
                    <h3 className="text-[17px] font-semibold text-dark"><Link href={v.link} className="group-hover:text-primary after:absolute after:inset-0 after:z-10">{v.title}</Link></h3>
                    <span className="mt-2 self-start bg-primary/10 text-primary font-bold text-sm px-3 py-1 rounded-full">{v.fare}</span>
                    <div className="flex items-start gap-2 text-sm mt-3">
                      <Users className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                      <span>{v.suitable}</span>
                    </div>
                    <p className="text-xs mt-2 mb-4">{v.luggage}</p>
                    <Link href={v.link} className="mt-auto">
                      <Button className="w-full" variant="outline" size="sm">View Details</Button>
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {guide.map((sec, i) => renderSection(sec, i + 1))}

            <section>
              <h2 className="text-xl font-semibold text-dark mb-6">How to Book a Tempo Traveller in Delhi</h2>
              <div className="space-y-4">
            {[
              "Share your pickup location, destination and travel dates.",
              "Confirm the number of passengers and total luggage.",
              "Choose the required seating capacity and vehicle category.",
              "Request a written quotation with all inclusions and exclusions listed.",
              "Review the cancellation, payment and waiting terms.",
              "Confirm the booking and obtain vehicle and driver details as per company policy.",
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
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div className="rounded-2xl border border-primary-100 bg-primary-50 p-6">
              <p className="text-lg font-bold text-dark">Get a Tempo Traveller quote</p>
              <p className="text-sm text-gray-text mt-1 mb-4">Share your date, pickup, destination and group size.</p>
              <div className="flex flex-col gap-3">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-4 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-whatsapp hover:opacity-90 text-white font-bold px-4 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> Book on WhatsApp
                </a>
              </div>
            </div>
            <nav aria-label="On this page" className="hidden lg:block rounded-2xl border border-border p-6">
              <p className="text-lg font-bold text-dark mb-3">On this page</p>
              <ul className="space-y-2 text-sm max-h-72 overflow-y-auto pr-2">
                <li><ScrollLink to="fleet" className="text-gray-700 hover:text-primary">Choose your Tempo Traveller</ScrollLink></li>
                {tempoSections.map((sec, i) => (
                  <li key={sec.heading}><ScrollLink to={anchor(i)} className="text-gray-700 hover:text-primary">{sec.heading}</ScrollLink></li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>

        <div className="mt-14 space-y-14">
          <TempoNetwork current="/tempo-traveller-on-rent-in-delhi" />

        {/* CTA */}
        <section className="bg-primary-50 border border-primary-100 rounded-2xl p-8 md:p-12 text-center text-gray-900">
          <h2 className="text-2xl font-semibold mb-3">Book a Tempo Traveller on Rent in Delhi</h2>
          <p className="text-gray-600 text-lg mb-6 max-w-2xl mx-auto">
            Need a vehicle for your next group journey? Contact Go India Cab with your travel date, pickup point, destination, passenger count and luggage requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${siteConfig.phone.booking1}`}>
              <Button size="lg" variant="accent">
                <Phone className="w-4 h-4 mr-2" />
                {siteConfig.phone.booking1}
              </Button>
            </a>
            <a href={`tel:${siteConfig.phone.booking2}`}>
              <Button size="lg" variant="outline">
                {siteConfig.phone.booking2}
              </Button>
            </a>
          </div>
        </section>

        </div>
      </Container>

      {/* FAQ */}
      <FAQSection
        faqs={[...faqs, ...tempoFaqs]}
        title="Frequently Asked Questions – Tempo Traveller on Rent in Delhi"
        subtitle="Common queries about hiring a Tempo Traveller in Delhi."
      />
    </div>
  );
}
