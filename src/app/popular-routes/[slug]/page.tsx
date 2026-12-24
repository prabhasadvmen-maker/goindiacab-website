import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { Button } from "@/src/components/common/Button";
import { BookingForm } from "@/src/components/booking/BookingForm";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { popularRoutes } from "@/src/data/routes";
import { Check, Clock, MapPin, Car } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";
import { UpCityLinks } from "@/src/components/route/UpCityLinks";
import { CityFares, JAIPUR_DESTS, DEHRADUN_DESTS, AYODHYA_DESTS, AGRA_DESTS, VARANASI_DESTS, NOIDA_DESTS, HARIDWAR_DESTS } from "@/src/components/route/CityFares";
import { RichText, type Linker } from "@/src/components/content/RichText";

export function generateStaticParams() {
  return popularRoutes.map((route) => ({
    slug: route.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const route = popularRoutes.find((r) => r.slug === slug);

  if (!route) {
    return { title: "Route Not Found" };
  }

  const title = route.metaTitle ?? `Cab Service in ${route.to} from ${route.from} | Best Taxi @ ${route.fare.split(" ")[1]}`;
  const description = route.metaDescription ?? route.description;
  const canonical = `${siteConfig.url}/popular-routes/${route.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      images: [{ url: route.image }],
    },
  };
}

const AGRA_PHOTOS: Record<string, { src: string; alt: string; caption: string; portrait?: boolean; position?: string }> = {
  "Taj Mahal Sightseeing Cab in Agra": { src: "/guest-photos/agra-taj-mahal-four-guests-on-bench.jpg", alt: "Four guests resting on a bench in the Taj Mahal gardens during an Agra sightseeing cab tour", caption: "Taj Mahal sightseeing cab: a rest in the gardens after the walk from the car park", portrait: true },
  "Agra Airport and Railway Station Taxi": { src: "/guest-photos/delhi-airport-guests-goindiacab-sign-agra-transfer.jpg", alt: "Guests waving with a GoIndiaCab name board at the airport before a taxi transfer to Agra", caption: "Airport pickup with a name board before the drive to Agra" },
  "Best Time to Visit Agra and Plan Your Day": { src: "/guest-photos/agra-taj-mahal-couple-on-green-bench.webp", alt: "Smiling couple on a green bench with the Taj Mahal behind them on a clear winter morning in Agra", caption: "A clear winter morning at the Taj Mahal, the best season for Agra sightseeing", portrait: true },
  "Agra Cab Service for Families, Groups and Foreign Visitors": { src: "/guest-photos/agra-taj-mahal-family-group-tour.jpg", alt: "Large family group posing in front of the Taj Mahal after an Agra taxi tour in one vehicle", caption: "Family and group taxi in Agra: one vehicle for the whole party" },
};

const VARANASI_PHOTOS: Record<string, { src: string; alt: string; caption: string; portrait?: boolean; position?: string }> = {
  "Ganga Aarti and Ghat Sightseeing Cab in Varanasi": { src: "/guest-photos/varanasi-ganga-aarti-priests-with-brass-lamps.jpg", alt: "Priests lifting tiered brass lamps during the evening Ganga aarti, a highlight of a Varanasi sightseeing cab tour", caption: "Evening Ganga aarti: book a Varanasi cab for the evening so the same driver brings you back" },
  "Sunrise Boat Ride on the Ganga: How the Cab Fits In": { src: "/guest-photos/varanasi-ganga-boat-ride-group-of-travellers.jpg", alt: "Group of travellers on a wooden boat on the Ganga with the Varanasi ghats behind them", caption: "Sunrise boat ride on the Ganga, reached by an early Varanasi taxi pickup", position: "50% 40%" },
  "Varanasi Sightseeing by Cab: Places Worth the Day": { src: "/guest-photos/varanasi-ghat-and-boats-on-the-ganga-from-above.webp", alt: "Wide view of a Varanasi ghat with boats along the Ganga on a misty morning", caption: "A ghat on the Ganga seen from above: the city sightseeing cab drops you at the nearest permitted point" },
};

const HARIDWAR_PHOTOS: Record<string, { src: string; alt: string; caption: string; portrait?: boolean; position?: string }> = {
  "Ganga Aarti at Har Ki Pauri by Cab": { src: "/guest-photos/haridwar-ganga-aarti-priests-with-flames-at-dusk.jpg", alt: "Priests holding flaming lamps at the river's edge during the evening Ganga aarti in Haridwar", caption: "Evening Ganga aarti at the river, held at sunset" },
  "Har Ki Pauri, Ghantaghar and Evening Ghat Walk": { src: "/guest-photos/haridwar-ghantaghar-clock-tower-evening-visitors.jpg", alt: "Two visitors beside the Ghantaghar clock tower near Har Ki Pauri in Haridwar at dusk", caption: "The Ghantaghar clock tower near Har Ki Pauri at dusk" },
  "Mansa Devi, Chandi Devi and Temple Visits by Cab": { src: "/guest-photos/haridwar-hilltop-temple-viewpoint-sadhu-and-visitor.jpg", alt: "Visitor posing with a sadhu in saffron robes at a hilltop temple viewpoint during a Haridwar sightseeing trip", caption: "A hilltop temple viewpoint on a Haridwar sightseeing day" },
  "Haridwar to Rishikesh by Cab": { src: "/guest-photos/rishikesh-laxman-jhula-bridge-over-the-ganga.jpg", alt: "Laxman Jhula suspension bridge over the green Ganga with Rishikesh and wooded hills behind, a short drive from Haridwar", caption: "Laxman Jhula in Rishikesh, 26 km from Haridwar" },
};

const photoFor = (slug: string, title: string) =>
  slug === "best-cab-service-in-haridwar" ? HARIDWAR_PHOTOS[title] : slug === "cab-service-in-agra" ? AGRA_PHOTOS[title] : slug === "cab-service-in-varanasi" ? VARANASI_PHOTOS[title] : undefined;

const HERO_PHOTOS: Record<string, { src: string; alt: string; position: string }> = {
  "best-cab-service-in-haridwar": { src: "/guest-photos/haridwar-har-ki-pauri-ghat-and-clock-tower-crowds.jpg", alt: "Crowds bathing at Har Ki Pauri ghat on the Ganga in Haridwar with the clock tower and bridges behind", position: "center 40%" },
  "cab-service-in-agra": { src: "/guest-photos/agra-taj-mahal-guest-by-reflecting-pool.webp", alt: "Guest sitting by the reflecting pool at the Taj Mahal in Agra on a Go India Cab sightseeing tour", position: "center 45%" },
  "cab-service-in-varanasi": { src: "/guest-photos/varanasi-sadhus-with-traveller-namaste.jpg", alt: "Traveller greeting with folded hands beside three sadhus in saffron turbans, a Varanasi cab tour moment", position: "center 35%" },
};

export default async function PopularRouteDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = popularRoutes.find((r) => r.slug === slug);

  if (!route) {
    notFound();
  }

  const h1 = route.h1 ?? `Cab Service in ${route.to}`;
  const breadcrumbLabel = route.breadcrumb ?? `Cab Service in ${route.to}`;

  // Rich pages: explicit [text](/path) links only, plus a TaxiService schema.
  const pageUrl = `${siteConfig.url}/popular-routes/${route.slug}`;
  const linker: Linker = { used: new Set(), self: `/popular-routes/${route.slug}`, phrases: [] };
  const richJsonLd = route.rich
    ? {
        "@context": "https://schema.org",
        "@type": "TaxiService",
        "@id": `${pageUrl}#service`,
        name: h1,
        description: route.metaDescription ?? route.description,
        url: pageUrl,
        provider: {
          "@type": "Organization",
          name: siteConfig.fullName,
          url: siteConfig.url,
          telephone: siteConfig.phone.booking1,
          address: { "@type": "PostalAddress", streetAddress: "WZ-69, First Floor, Todapur Periphery Rd, Todapur", addressLocality: "New Delhi", postalCode: "110012", addressCountry: "IN" },
        },
        areaServed: [{ "@type": "City", name: route.from }, { "@type": "City", name: route.to }],
      }
    : null;

  return (
    <div className="bg-white min-h-screen">
      {richJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(richJsonLd) }} />}
      <CabSearchWidget />

      {/* Hero Section */}
      <div className="bg-gray-light py-12 md:py-16 border-b border-border">
        <Container>
          <Breadcrumb
            items={[
              { label: "Popular Routes", href: "/popular-routes" },
              { label: breadcrumbLabel },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mt-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">
                {h1}
              </h1>
              <p className="text-gray-text text-lg leading-relaxed mb-6">
                {route.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-4 rounded-xl border border-border flex items-center">
                  <MapPin className="w-8 h-8 text-accent mr-3" />
                  <div>
                    <p className="text-sm text-gray-text">Distance</p>
                    <p className="font-bold text-dark">{route.distance}</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-border flex items-center">
                  <Clock className="w-8 h-8 text-accent mr-3" />
                  <div>
                    <p className="text-sm text-gray-text">Duration</p>
                    <p className="font-bold text-dark">{route.duration}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-dark text-white px-6 py-3 rounded-xl font-bold text-lg">
                  {route.fare}
                </div>
                <Link href="#book">
                  <Button size="lg">Book Now</Button>
                </Link>
              </div>
            </div>

            <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg border border-white/20">
              <Image
                src={HERO_PHOTOS[slug]?.src ?? route.image}
                alt={HERO_PHOTOS[slug]?.alt ?? h1}
                fill
                unoptimized={!!HERO_PHOTOS[slug]}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
                style={HERO_PHOTOS[slug] ? { objectPosition: HERO_PHOTOS[slug].position } : undefined}
                priority
              />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          <div className="lg:col-span-2 space-y-12">
            {route.contentSections ? (
              <div className="space-y-12">
                {route.contentSections.map((section, index) => (
                  <Fragment key={index}>
                  <section className="scroll-mt-20">
                    <h2 className="text-3xl font-bold text-dark mb-6">{section.title}</h2>

                    <div className="flow-root">
                    {photoFor(slug, section.title) && (
                      <figure className="mb-4 sm:float-right sm:ml-6 sm:mb-2 sm:w-60">
                        <div className={`relative overflow-hidden rounded-2xl ${photoFor(slug, section.title)!.portrait ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                          <Image src={photoFor(slug, section.title)!.src} alt={photoFor(slug, section.title)!.alt} title={photoFor(slug, section.title)!.caption} fill unoptimized sizes="(max-width: 640px) 100vw, 240px" className="object-cover" style={{ objectPosition: photoFor(slug, section.title)!.portrait ? "50% 40%" : "50% 50%" }} />
                        </div>
                        <figcaption className="mt-2 text-xs text-gray-500">{photoFor(slug, section.title)!.caption}</figcaption>
                      </figure>
                    )}
                    {section.content && route.rich && (
                      <div className={`text-lg${index === 0 ? " quick-answer" : ""}`}>
                        <RichText content={section.content} linker={linker} keyBase={`s${index}`} numbered={slug === "cab-service-in-jaipur" || slug === "cab-service-in-dehradun" || slug === "cab-service-in-ayodhya" || slug === "cab-service-in-agra" || slug === "cab-service-in-varanasi" || slug === "best-cab-service-in-noida" || slug === "best-cab-service-in-haridwar"} />
                      </div>
                    )}
                    {section.content && !route.rich && (
                      <div className="prose prose-lg max-w-none text-gray-text leading-relaxed">
                        {section.content.split("\n").map((paragraph, pIndex) => (
                          <p key={pIndex} className="mb-4">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}

                    </div>

                    {section.subsections && section.subsections.length > 0 && (
                      <div className="mt-8 space-y-6">
                        {section.subsections.map((subsection, subIndex) => (
                          <div key={subIndex} className="bg-gray-50 p-6 rounded-xl border border-border">
                            <h3 className="text-2xl font-bold text-dark mb-4">{subsection.title}</h3>
                            {subsection.content && (
                              <div className="prose prose-lg max-w-none text-gray-text leading-relaxed">
                                {subsection.content.split("\n").map((paragraph, pIndex) => (
                                  <p key={pIndex} className="mb-3">
                                    {paragraph}
                                  </p>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                  {slug === "cab-service-in-jaipur" && section.title === "Jaipur Taxi Fare and What Is Included" && <CityFares city="Jaipur" from="Jaipur, Rajasthan" dests={JAIPUR_DESTS} />}
                  {slug === "best-cab-service-in-haridwar" && section.title === "Haridwar Taxi Fare and What Is Included" && <CityFares city="Haridwar" from="Haridwar, Uttarakhand" dests={HARIDWAR_DESTS} />}
                  {slug === "best-cab-service-in-noida" && section.title === "Noida Taxi Fare and What Is Included" && <CityFares city="Noida" from="Noida, Uttar Pradesh" dests={NOIDA_DESTS} />}
                  {slug === "cab-service-in-varanasi" && section.title === "Varanasi Taxi Fare and What Is Included" && <CityFares city="Varanasi" from="Varanasi, Uttar Pradesh" dests={VARANASI_DESTS} />}
                  {slug === "cab-service-in-agra" && section.title === "Agra Taxi Fare and What Is Included" && <CityFares city="Agra" from="Agra, Uttar Pradesh" dests={AGRA_DESTS} />}
                  {slug === "cab-service-in-ayodhya" && section.title === "Ayodhya Taxi Fare and What Is Included" && <CityFares city="Ayodhya" from="Ayodhya, Uttar Pradesh" dests={AYODHYA_DESTS} />}
                  {slug === "cab-service-in-dehradun" && section.title === "Dehradun Taxi Fare and What Is Included" && <CityFares city="Dehradun" from="Dehradun, Uttarakhand" dests={DEHRADUN_DESTS} />}
                  </Fragment>
                ))}
              </div>
            ) : (
              <>
                <section>
                  <h2 className="text-3xl font-bold text-dark mb-6">Route Details</h2>
                  <p className="text-gray-text text-lg leading-relaxed">
                    Booking a cab from {route.from} to {route.to} has never been easier. Go India Cab provides reliable taxi services for this popular route. Our experienced drivers ensure you reach your destination safely and on time.
                  </p>
                </section>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { name: "Sedan", desc: "Dzire / Etios", price: "₹11/km" },
                    { name: "SUV", desc: "Ertiga / Carens", price: "₹16/km" },
                    { name: "Premium SUV", desc: "Innova Crysta", price: "₹20/km" },
                  ].map((car, i) => (
                    <div key={i} className="border border-border p-6 rounded-2xl text-center bg-white shadow-sm hover:shadow-md transition-shadow">
                      <Car className="w-12 h-12 text-primary mx-auto mb-4" />
                      <h4 className="font-bold text-dark text-lg">{car.name}</h4>
                      <p className="text-sm text-gray-text mb-3">{car.desc}</p>
                      <p className="font-bold text-accent-ink">{car.price}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-primary/5 p-8 rounded-2xl border border-primary/20">
                  <h3 className="text-2xl font-bold text-dark mb-6">Why Choose Go India Cab?</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      "Verified & Professional Drivers",
                      "Well-Maintained AC Vehicles",
                      "Transparent Billing",
                      "24/7 Customer Support",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start text-dark font-medium">
                        <Check className="w-5 h-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            {["cab-service-in-agra", "cab-service-in-varanasi", "cab-service-in-ayodhya", "cab-service-in-noida", "best-cab-service-in-noida"].includes(slug) && <UpCityLinks self={`/popular-routes/${slug}`} />}

            {route.faqs && route.faqs.length > 0 && (
              <div className="pt-8 border-t border-border">
                <FAQSection
                  faqs={route.faqs}
                  title="Frequently Asked Questions"
                  subtitle={`Common queries about travelling to ${route.to}.`}
                />
              </div>
            )}

            {slug === "cab-service-in-noida" && (
              <div className="pt-8 border-t border-border">
                <h2 className="text-3xl font-bold text-dark mb-6">Related Services & Routes</h2>
                <ul className="space-y-3 text-gray-text">
                  <li>
                    <Link href="/popular-routes/best-cab-service-in-noida" className="text-primary hover:underline font-medium">
                      Local cab service in Noida
                    </Link>{" "}– already in Noida? Book a local taxi for sector travel, airport transfers and outstation trips.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-delhi" className="text-primary hover:underline font-medium">
                      Cab service in Delhi
                    </Link>{" "}– explore local and outstation taxi options from Delhi.
                  </li>
                  <li>
                    <Link href="/popular-routes" className="text-primary hover:underline font-medium">
                      Explore popular cab routes
                    </Link>{" "}– browse other destinations covered by Go India Cab.
                  </li>
                  <li>
                    <Link href="/contact-us" className="text-primary hover:underline font-medium">
                      Contact Go India Cab
                    </Link>{" "}– get in touch for a custom quote or booking assistance.
                  </li>
                </ul>
              </div>
            )}

            {slug === "best-cab-service-in-haridwar" && (
              <div className="pt-8 border-t border-border">
                <h2 className="text-3xl font-bold text-dark mb-6">Related Uttarakhand and Haridwar Services</h2>
                <ul className="space-y-3 text-gray-text">
                  <li>
                    <Link href="/popular-routes/cab-service-in-haridwar" className="text-primary hover:underline font-medium">
                      Cab Service in Haridwar
                    </Link>{" "}– plan a Haridwar visit from Delhi and Dehradun.
                  </li>
                  <li>
                    <Link href="/delhi-to-haridwar-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Haridwar cab service
                    </Link>{" "}– one-way and round-trip fares.
                  </li>
                  <li>
                    <Link href="/delhi-to-rishikesh-cab" className="text-primary hover:underline font-medium">
                      Delhi to Rishikesh cab
                    </Link>{" "}– Laxman Jhula, yoga and rafting.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-dehradun" className="text-primary hover:underline font-medium">
                      Cab Service in Dehradun
                    </Link>{" "}– local taxis and airport transfers.
                  </li>
                  <li>
                    <Link href="/delhi-to-dehradun-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Dehradun cab
                    </Link>{" "}– the state capital and gateway to Mussoorie.
                  </li>
                  <li>
                    <Link href="/delhi-to-mussoorie-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Mussoorie cab
                    </Link>{" "}– the Queen of the Hills.
                  </li>
                  <li>
                    <Link href="/delhi-to-jim-corbett-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Jim Corbett cab
                    </Link>{" "}– the national park and safari zones.
                  </li>
                  <li>
                    <Link href="/delhi-to-nainital-cab" className="text-primary hover:underline font-medium">
                      Delhi to Nainital cab
                    </Link>{" "}– the Kumaon lake town, with a route map.
                  </li>
                  <li>
                    <Link href="/delhi-to-lansdowne-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Lansdowne cab
                    </Link>{" "}– a quiet Garhwal hill town.
                  </li>
                  <li>
                    <Link href="/delhi-to-kedarnath-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Kedarnath cab
                    </Link>{" "}– the Char Dham drop point.
                  </li>
                  <li>
                    <Link href="/delhi-to-badrinath-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Badrinath cab
                    </Link>{" "}– the Char Dham road by car.
                  </li>
                  <li>
                    <Link href="/delhi-to-auli-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Auli cab
                    </Link>{" "}– the ski resort in Chamoli.
                  </li>
                  <li>
                    <Link href="/taxi/uttarakhand-taxi-service-from-delhi" className="text-primary hover:underline font-medium">
                      Uttarakhand taxi service from Delhi
                    </Link>{" "}– every Uttarakhand destination in one place.
                  </li>
                  <li>
                    <Link href="/golden-triangle-with-haridwar-cab" className="text-primary hover:underline font-medium">
                      Golden Triangle with Haridwar
                    </Link>{" "}– add Haridwar to a Delhi, Agra and Jaipur tour.
                  </li>
                  <li>
                    <Link href="/cab-service-in-delhi" className="text-primary hover:underline font-medium">
                      Cab service in Delhi
                    </Link>{" "}– local taxis and airport transfers in the capital.
                  </li>
                  <li>
                    <Link href="/popular-routes" className="text-primary hover:underline font-medium">
                      All popular routes
                    </Link>{" "}– other destinations covered by Go India Cab.
                  </li>
                  <li>
                    <Link href="/contact-us" className="text-primary hover:underline font-medium">
                      Contact Go India Cab
                    </Link>{" "}– a custom quote or booking help.
                  </li>
                </ul>
              </div>
            )}
            {slug === "best-cab-service-in-noida" && (
              <div className="pt-8 border-t border-border">
                <h2 className="text-3xl font-bold text-dark mb-6">Related NCR, Agra and Golden Triangle Services</h2>
                <ul className="space-y-3 text-gray-text">
                  <li>
                    <Link href="/popular-routes/cab-service-in-noida" className="text-primary hover:underline font-medium">
                      Delhi to Noida cab service
                    </Link>{" "}– the Delhi side of the journey, with routes and pickup points.
                  </li>
                  <li>
                    <Link href="/noida-to-agra-taxi" className="text-primary hover:underline font-medium">
                      Noida to Agra taxi
                    </Link>{" "}– the Yamuna Expressway drive to the Taj Mahal.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-agra" className="text-primary hover:underline font-medium">
                      Cab Service in Agra
                    </Link>{" "}– Taj Mahal sunrise cabs and Agra transfers.
                  </li>
                  <li>
                    <Link href="/delhi-to-agra-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Agra cab service
                    </Link>{" "}– one-way and round-trip fares.
                  </li>
                  <li>
                    <Link href="/agra-to-delhi-taxi" className="text-primary hover:underline font-medium">
                      Agra to Delhi taxi
                    </Link>{" "}– the return drive on the expressway.
                  </li>
                  <li>
                    <Link href="/taxi-service-in-ghaziabad" className="text-primary hover:underline font-medium">
                      Taxi service in Ghaziabad
                    </Link>{" "}– a neighbouring NCR city.
                  </li>
                  <li>
                    <Link href="/taxi-service-in-gurgaon" className="text-primary hover:underline font-medium">
                      Taxi service in Gurgaon
                    </Link>{" "}– airport and corporate travel.
                  </li>
                  <li>
                    <Link href="/taxi-service-in-faridabad" className="text-primary hover:underline font-medium">
                      Taxi service in Faridabad
                    </Link>{" "}– local and outstation cabs.
                  </li>
                  <li>
                    <Link href="/cab-service-in-delhi" className="text-primary hover:underline font-medium">
                      Cab service in Delhi
                    </Link>{" "}– local taxis and airport transfers in the capital.
                  </li>
                  <li>
                    <Link href="/golden-triangle-airport-transfer" className="text-primary hover:underline font-medium">
                      Golden Triangle airport transfer
                    </Link>{" "}– Delhi airport pickups for tourists.
                  </li>
                  <li>
                    <Link href="/golden-triangle-taxi" className="text-primary hover:underline font-medium">
                      Golden Triangle taxi
                    </Link>{" "}– Delhi, Agra and Jaipur in one car.
                  </li>
                  <li>
                    <Link href="/golden-triangle-private-car-with-driver" className="text-primary hover:underline font-medium">
                      Golden Triangle private car with driver
                    </Link>{" "}– a dedicated car and driver for the full trip.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-jaipur" className="text-primary hover:underline font-medium">
                      Cab Service in Jaipur
                    </Link>{" "}– a local taxi in the Pink City.
                  </li>
                  <li>
                    <Link href="/delhi-to-mathura-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Mathura cab
                    </Link>{" "}– the Krishna Janmabhoomi route.
                  </li>
                  <li>
                    <Link href="/delhi-to-vrindavan-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Vrindavan cab
                    </Link>{" "}– temples and ghats.
                  </li>
                  <li>
                    <Link href="/delhi-to-haridwar-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Haridwar cab
                    </Link>{" "}– the Ganga aarti and the ghats.
                  </li>
                  <li>
                    <Link href="/delhi-to-nainital-cab" className="text-primary hover:underline font-medium">
                      Delhi to Nainital cab
                    </Link>{" "}– the Kumaon lake town, with a route map.
                  </li>
                  <li>
                    <Link href="/taxi/uttar-pradesh-taxi-service-from-delhi" className="text-primary hover:underline font-medium">
                      Uttar Pradesh taxi service from Delhi
                    </Link>{" "}– all UP destinations in one place.
                  </li>
                  <li>
                    <Link href="/popular-routes" className="text-primary hover:underline font-medium">
                      All popular routes
                    </Link>{" "}– other destinations covered by Go India Cab.
                  </li>
                  <li>
                    <Link href="/contact-us" className="text-primary hover:underline font-medium">
                      Contact Go India Cab
                    </Link>{" "}– a custom quote or booking help.
                  </li>
                </ul>
              </div>
            )}

            {slug === "cab-service-in-agra" && (
              <div className="pt-8 border-t border-border">
                <h2 className="text-3xl font-bold text-dark mb-6">Related Golden Triangle and Agra Services</h2>
                <ul className="space-y-3 text-gray-text">
                  <li>
                    <Link href="/agra-to-fatehpur-sikri-taxi" className="text-primary hover:underline font-medium">
                      Agra to Fatehpur Sikri taxi
                    </Link>{" "}– fares, route and a half-day plan for Akbar's city.
                  </li>
                  <li>
                    <Link href="/golden-triangle-taxi" className="text-primary hover:underline font-medium">
                      Golden Triangle taxi
                    </Link>{" "}– the Delhi, Agra and Jaipur circuit in one car, with day-by-day plans.
                  </li>
                  <li>
                    <Link href="/golden-triangle-4-days" className="text-primary hover:underline font-medium">
                      Golden Triangle 4 days
                    </Link>{" "}– a four-day plan with a full day in Agra.
                  </li>
                  <li>
                    <Link href="/golden-triangle-5-days" className="text-primary hover:underline font-medium">
                      Golden Triangle 5 days
                    </Link>{" "}– adds Fatehpur Sikri and a slower pace in Jaipur.
                  </li>
                  <li>
                    <Link href="/golden-triangle-3-days" className="text-primary hover:underline font-medium">
                      Golden Triangle 3 days
                    </Link>{" "}– the quick version for a short stay.
                  </li>
                  <li>
                    <Link href="/golden-triangle-private-car-with-driver" className="text-primary hover:underline font-medium">
                      Golden Triangle private car with driver
                    </Link>{" "}– a dedicated car and driver for the full trip.
                  </li>
                  <li>
                    <Link href="/golden-triangle-sedan-taxi" className="text-primary hover:underline font-medium">
                      Golden Triangle sedan taxi
                    </Link>{" "}– an economical car for two or three travellers.
                  </li>
                  <li>
                    <Link href="/golden-triangle-ertiga-taxi" className="text-primary hover:underline font-medium">
                      Golden Triangle Ertiga taxi
                    </Link>{" "}– room for a family of four to six.
                  </li>
                  <li>
                    <Link href="/golden-triangle-innova-crysta-taxi" className="text-primary hover:underline font-medium">
                      Golden Triangle Innova Crysta taxi
                    </Link>{" "}– extra comfort for long road days.
                  </li>
                  <li>
                    <Link href="/agra-to-delhi-taxi" className="text-primary hover:underline font-medium">
                      Agra to Delhi taxi
                    </Link>{" "}– the expressway drop to Delhi and the airport.
                  </li>
                  <li>
                    <Link href="/agra-to-jaipur-taxi" className="text-primary hover:underline font-medium">
                      Agra to Jaipur taxi
                    </Link>{" "}– the second leg of the Golden Triangle.
                  </li>
                  <li>
                    <Link href="/delhi-to-agra-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Agra cab service
                    </Link>{" "}– travelling from Delhi? One-way and round-trip fares.
                  </li>
                  <li>
                    <Link href="/delhi-airport-to-agra-taxi" className="text-primary hover:underline font-medium">
                      Delhi airport to Agra taxi
                    </Link>{" "}– meet-and-greet pickup after landing.
                  </li>
                  <li>
                    <Link href="/golden-triangle-with-fatehpur-sikri-cab" className="text-primary hover:underline font-medium">
                      Golden Triangle with Fatehpur Sikri
                    </Link>{" "}– add the Mughal capital to your Agra day.
                  </li>
                  <li>
                    <Link href="/golden-triangle-with-bharatpur-cab" className="text-primary hover:underline font-medium">
                      Golden Triangle with Bharatpur
                    </Link>{" "}– the bird sanctuary on the road to Jaipur.
                  </li>
                  <li>
                    <Link href="/golden-triangle-with-varanasi-cab" className="text-primary hover:underline font-medium">
                      Golden Triangle with Varanasi
                    </Link>{" "}– extend the tour to Kashi.
                  </li>
                  <li>
                    <Link href="/golden-triangle-with-lucknow-cab" className="text-primary hover:underline font-medium">
                      Golden Triangle with Lucknow
                    </Link>{" "}– continue east on the Agra-Lucknow Expressway.
                  </li>
                  <li>
                    <Link href="/golden-triangle-with-ayodhya-cab" className="text-primary hover:underline font-medium">
                      Golden Triangle with Ayodhya
                    </Link>{" "}– add the Ram Mandir town.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-jaipur" className="text-primary hover:underline font-medium">
                      Cab Service in Jaipur
                    </Link>{" "}– a local taxi once you reach the Pink City.
                  </li>
                  <li>
                    <Link href="/taxi/uttar-pradesh-taxi-service-from-delhi" className="text-primary hover:underline font-medium">
                      Uttar Pradesh taxi service from Delhi
                    </Link>{" "}– all UP destinations in one place.
                  </li>
                  <li>
                    <Link href="/taxi/rajasthan-taxi-service-from-delhi" className="text-primary hover:underline font-medium">
                      Rajasthan taxi service from Delhi
                    </Link>{" "}– onward trips into Rajasthan.
                  </li>
                  <li>
                    <Link href="/popular-routes" className="text-primary hover:underline font-medium">
                      All popular routes
                    </Link>{" "}– other destinations covered by Go India Cab.
                  </li>
                  <li>
                    <Link href="/contact-us" className="text-primary hover:underline font-medium">
                      Contact Go India Cab
                    </Link>{" "}– a custom quote or booking help.
                  </li>
                </ul>
              </div>
            )}

            {slug === "cab-service-in-varanasi" && (
              <div className="pt-8 border-t border-border">
                <h2 className="text-3xl font-bold text-dark mb-6">Related Golden Triangle and Varanasi Services</h2>
                <ul className="space-y-3 text-gray-text">
                  <li>
                    <Link href="/delhi-to-varanasi-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Varanasi cab service
                    </Link>{" "}– the long road route from the capital, with fares and stops.
                  </li>
                  <li>
                    <Link href="/golden-triangle-with-varanasi-cab" className="text-primary hover:underline font-medium">
                      Golden Triangle with Varanasi
                    </Link>{" "}– extend Delhi, Agra and Jaipur towards Kashi.
                  </li>
                  <li>
                    <Link href="/golden-triangle-with-ayodhya-cab" className="text-primary hover:underline font-medium">
                      Golden Triangle with Ayodhya
                    </Link>{" "}– add the Ram Mandir town to the same trip.
                  </li>
                  <li>
                    <Link href="/golden-triangle-with-lucknow-cab" className="text-primary hover:underline font-medium">
                      Golden Triangle with Lucknow
                    </Link>{" "}– a stop on the way east from Agra.
                  </li>
                  <li>
                    <Link href="/golden-triangle-taxi" className="text-primary hover:underline font-medium">
                      Golden Triangle taxi
                    </Link>{" "}– the Delhi, Agra and Jaipur circuit in one car.
                  </li>
                  <li>
                    <Link href="/golden-triangle-taxi-for-foreign-tourists" className="text-primary hover:underline font-medium">
                      Golden Triangle taxi for foreign tourists
                    </Link>{" "}– a full plan for international guests.
                  </li>
                  <li>
                    <Link href="/golden-triangle-private-car-with-driver" className="text-primary hover:underline font-medium">
                      Golden Triangle private car with driver
                    </Link>{" "}– a dedicated car and driver for the whole trip.
                  </li>
                  <li>
                    <Link href="/golden-triangle-5-days" className="text-primary hover:underline font-medium">
                      Golden Triangle 5 days
                    </Link>{" "}– a five-day plan that can be extended to Varanasi.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-agra" className="text-primary hover:underline font-medium">
                      Cab Service in Agra
                    </Link>{" "}– Taj Mahal sunrise cabs and Agra transfers.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-ayodhya" className="text-primary hover:underline font-medium">
                      Cab Service in Ayodhya
                    </Link>{" "}– Ram Mandir darshan and local travel.
                  </li>
                  <li>
                    <Link href="/delhi-to-prayagraj-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Prayagraj cab
                    </Link>{" "}– the Triveni Sangam, 122 km from Varanasi.
                  </li>
                  <li>
                    <Link href="/delhi-to-lucknow-cab-service" className="text-primary hover:underline font-medium">
                      Delhi to Lucknow cab
                    </Link>{" "}– the state capital route.
                  </li>
                  <li>
                    <Link href="/cab-service-in-lucknow" className="text-primary hover:underline font-medium">
                      Cab Service in Lucknow
                    </Link>{" "}– local taxis in the Nawabi city.
                  </li>
                  <li>
                    <Link href="/cab-service-in-azamgarh" className="text-primary hover:underline font-medium">
                      Cab Service in Azamgarh
                    </Link>{" "}– taxis on the road to Varanasi airport.
                  </li>
                  <li>
                    <Link href="/cab-service-in-kanpur" className="text-primary hover:underline font-medium">
                      Cab Service in Kanpur
                    </Link>{" "}– a common halt on the road from Delhi.
                  </li>
                  <li>
                    <Link href="/taxi/uttar-pradesh-taxi-service-from-delhi" className="text-primary hover:underline font-medium">
                      Uttar Pradesh taxi service from Delhi
                    </Link>{" "}– all UP destinations in one place.
                  </li>
                  <li>
                    <Link href="/popular-routes" className="text-primary hover:underline font-medium">
                      All popular routes
                    </Link>{" "}– other destinations covered by Go India Cab.
                  </li>
                  <li>
                    <Link href="/contact-us" className="text-primary hover:underline font-medium">
                      Contact Go India Cab
                    </Link>{" "}– a custom quote or booking help.
                  </li>
                </ul>
              </div>
            )}

            {slug === "cab-service-in-jaipur" && (
              <div className="pt-8 border-t border-border">
                <h2 className="text-3xl font-bold text-dark mb-6">Related Services & Routes</h2>
                <ul className="space-y-3 text-gray-text">
                  <li>
                    <Link href="/taxi/rajasthan-taxi-service-from-delhi" className="text-primary hover:underline font-medium">
                      Delhi to Rajasthan Taxi Service
                    </Link>{" "}– travelling from Delhi to Jaipur or other Rajasthan destinations? See the dedicated state route page for one-way and round-trip fares.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-agra" className="text-primary hover:underline font-medium">
                      Cab Service in Agra
                    </Link>{" "}– plan a Golden Triangle journey from Jaipur to Agra for Taj Mahal sightseeing.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-ayodhya" className="text-primary hover:underline font-medium">
                      Cab Service in Ayodhya
                    </Link>{" "}– explore other popular pilgrimage and heritage destinations covered by Go India Cab.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-chandigarh" className="text-primary hover:underline font-medium">
                      Cab Service in Chandigarh
                    </Link>{" "}– browse intercity cab options for other major cities.
                  </li>
                  <li>
                    <Link href="/popular-routes" className="text-primary hover:underline font-medium">
                      All popular routes
                    </Link>{" "}– browse other destinations covered by Go India Cab.
                  </li>
                  <li>
                    <Link href="/contact-us" className="text-primary hover:underline font-medium">
                      Book a Jaipur Cab / Contact Go India Cab
                    </Link>{" "}– get in touch for a custom quote or booking assistance.
                  </li>
                </ul>
              </div>
            )}

            {slug === "cab-service-in-dehradun" && (
              <div className="pt-8 border-t border-border">
                <h2 className="text-3xl font-bold text-dark mb-6">Related Services & Routes</h2>
                <ul className="space-y-3 text-gray-text">
                  <li>
                    <Link href="/delhi-to-nainital-cab" className="text-primary hover:underline font-medium">
                      Delhi to Nainital cab
                    </Link>{" "}– one-way and round-trip taxi to the Kumaon lake town, with a live rate list.
                  </li>
                  <li>
                    <Link href="/taxi/uttarakhand-taxi-service-from-delhi" className="text-primary hover:underline font-medium">
                      Delhi to Uttarakhand Taxi Service
                    </Link>{" "}– travelling from Delhi to Dehradun or other Uttarakhand destinations? See the dedicated state route page.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-haridwar" className="text-primary hover:underline font-medium">
                      Cab Service in Haridwar
                    </Link>{" "}– plan a pilgrimage or ghat visit from Dehradun to Haridwar.
                  </li>
                  <li>
                    <Link href="/popular-routes/best-cab-service-in-haridwar" className="text-primary hover:underline font-medium">
                      Best Cab Service in Haridwar
                    </Link>{" "}– explore local and outstation taxi options in Haridwar.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-chandigarh" className="text-primary hover:underline font-medium">
                      Cab Service in Chandigarh
                    </Link>{" "}– book an intercity cab from Dehradun to Chandigarh for business or personal travel.
                  </li>
                  <li>
                    <Link href="/popular-routes" className="text-primary hover:underline font-medium">
                      All popular routes
                    </Link>{" "}– browse other destinations covered by Go India Cab.
                  </li>
                  <li>
                    <Link href="/contact-us" className="text-primary hover:underline font-medium">
                      Book a Dehradun Cab / Contact Go India Cab
                    </Link>{" "}– get in touch for a custom quote or booking assistance.
                  </li>
                </ul>
              </div>
            )}

            {slug === "cab-service-in-ayodhya" && (
              <div className="pt-8 border-t border-border">
                <h2 className="text-3xl font-bold text-dark mb-6">Related Services & Routes</h2>
                <ul className="space-y-3 text-gray-text">
                  <li>
                    <Link href="/taxi/uttar-pradesh-taxi-service-from-delhi" className="text-primary hover:underline font-medium">
                      Outstation taxi services across Uttar Pradesh
                    </Link>{" "}– explore UP destinations including Agra, Mathura, Vrindavan and Varanasi.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-varanasi" className="text-primary hover:underline font-medium">
                      Cab Service in Varanasi
                    </Link>{" "}– plan your next pilgrimage destination after Ayodhya.
                  </li>
                  <li>
                    <Link href="/popular-routes/cab-service-in-agra" className="text-primary hover:underline font-medium">
                      Local Cab Service in Agra
                    </Link>{" "}– book a local taxi for Taj Mahal sightseeing and Agra city travel.
                  </li>
                  <li>
                    <Link href="/popular-routes" className="text-primary hover:underline font-medium">
                      All popular routes
                    </Link>{" "}– browse other destinations covered by Go India Cab.
                  </li>
                  <li>
                    <Link href="/contact-us" className="text-primary hover:underline font-medium">
                      Book a Cab / Contact Go India Cab
                    </Link>{" "}– get in touch for a custom quote or booking assistance.
                  </li>
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-1" id="book">
            <div className="sticky top-28">
              <BookingForm variant="sidebar" />
              <div className="mt-6 bg-gray-50 p-6 rounded-2xl border border-border text-center">
                <p className="text-sm text-gray-text mb-2">Prefer booking over call?</p>
                <p className="text-dark font-bold text-xl mb-4">Call our experts</p>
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
