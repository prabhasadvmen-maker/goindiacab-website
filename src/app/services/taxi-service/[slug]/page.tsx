import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { BookingForm } from "@/src/components/booking/BookingForm";
import { Button } from "@/src/components/common/Button";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { taxiServiceLocalities } from "@/src/data/localities";
import { Check, MapPin, ShieldCheck, CarFront, Phone } from "lucide-react";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";
import { ContentSection, LocalityFareRow } from "@/src/types";
import { LocalityRichPage } from "@/src/components/locality/LocalityRichPage";
import { hasDocContent, localityMetadata } from "@/src/lib/localityPages";

export function generateStaticParams() {
  return taxiServiceLocalities.map((locality) => ({
    slug: locality.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locality = taxiServiceLocalities.find((l) => l.slug === slug);

  if (!locality) {
    return { title: "Not Found" };
  }

  const docMeta = localityMetadata(slug, "taxi");
  if (docMeta) return docMeta;

  return {
    title: locality.metaTitle,
    description: locality.metaDescription,
    alternates: { canonical: `${siteConfig.url}/taxi-service-in-${locality.slug}` },
  };
}

function FareTable({ rows }: { rows: LocalityFareRow[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-primary text-white">
          <tr>
            <th className="px-4 py-3 text-left font-semibold">Vehicle</th>
            <th className="px-4 py-3 text-left font-semibold">Capacity</th>
            <th className="px-4 py-3 text-left font-semibold">80 KM / 8 Hrs</th>
            <th className="px-4 py-3 text-left font-semibold">100 KM / 10 Hrs</th>
            <th className="px-4 py-3 text-left font-semibold">Extra KM</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <td className="px-4 py-3 font-medium text-dark">{row.vehicle}</td>
              <td className="px-4 py-3 text-gray-text">{row.capacity}</td>
              <td className="px-4 py-3 font-semibold text-primary">{row.pkg80km}</td>
              <td className="px-4 py-3 font-semibold text-primary">{row.pkg100km}</td>
              <td className="px-4 py-3 text-gray-text">{row.extraKm}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-gray-500 px-4 py-3 bg-gray-50 border-t border-border">
        Rates shown are from the live page. Confirm whether GST, tolls, parking, driver allowance and other charges are included before booking.
      </p>
    </div>
  );
}

function renderContent(text: string) {
  return text.split("\n").map((line, i) => {
    if (!line.trim()) return null;
    if (/^\d+\./.test(line.trim())) {
      return <li key={i} className="ml-4 list-decimal text-gray-text">{line.replace(/^\d+\.\s*/, "")}</li>;
    }
    if (line.trim().startsWith("•")) {
      return <li key={i} className="ml-4 list-disc text-gray-text">{line.replace(/^•\s*/, "")}</li>;
    }
    return <p key={i} className="text-gray-text leading-relaxed">{line}</p>;
  });
}

function ContentSectionBlock({ section, level = 2 }: { section: ContentSection; level?: number }) {
  const HeadingTag = level === 2 ? "h2" : "h3";
  const headingClass = level === 2
    ? "text-2xl font-bold text-dark mb-4"
    : "text-xl font-semibold text-dark mb-3 mt-6";

  return (
    <div className="space-y-3">
      <HeadingTag className={headingClass}>{section.title}</HeadingTag>
      {section.content && (
        <div className="space-y-2">{renderContent(section.content)}</div>
      )}
      {section.subsections?.map((sub, i) => (
        <ContentSectionBlock key={i} section={sub} level={3} />
      ))}
    </div>
  );
}

export default async function TaxiServiceLocalityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locality = taxiServiceLocalities.find((l) => l.slug === slug);

  if (!locality) {
    notFound();
  }

  // Areas covered by the location content doc
  if (hasDocContent(slug)) {
    return <LocalityRichPage slug={slug} kind="taxi" />;
  }

  const pageUrl = `${siteConfig.url}/taxi-service-in-${locality.slug}`;
  const displayH1 = locality.h1 || locality.title;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.url },
      { "@type": "ListItem", "position": 2, "name": `Taxi Service in ${locality.area}`, "item": pageUrl },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `Taxi Service in ${locality.area}`,
    "description": locality.description,
    "url": pageUrl,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Go India Cab",
      "url": siteConfig.url,
      "telephone": "+91-9792-000-555",
      "email": "info@goindiacab.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "WZ-69, First Floor Todapur Periphery Rd, Todapur",
        "addressLocality": "New Delhi",
        "addressRegion": "Delhi",
        "postalCode": "110012",
        "addressCountry": "IN",
      },
    },
    "areaServed": { "@type": "Place", "name": `${locality.area}, ${locality.city}` },
  };

  const faqSchema = locality.faqs && locality.faqs.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": locality.faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
        })),
      }
    : null;

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      <CabSearchWidget />

      <div className="bg-gray-light py-12 md:py-16 border-b border-border overflow-hidden">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <Breadcrumb items={[{ label: `Taxi Service in ${locality.area}` }]} />
              <h1 className="text-4xl md:text-5xl font-bold text-dark mt-4">{displayH1}</h1>
              <p className="text-gray-text mt-4 max-w-2xl text-lg">{locality.description}</p>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href={`tel:${siteConfig.phone.booking1.replace(/-/g, "")}`}>
                  <Button className="flex items-center gap-2">
                    <Phone className="w-4 h-4" /> {siteConfig.phone.booking1}
                  </Button>
                </a>
                <a href={`tel:${siteConfig.phone.booking2.replace(/-/g, "")}`}>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" /> {siteConfig.phone.booking2}
                  </Button>
                </a>
              </div>
            </div>
            <div className="w-full md:w-1/2 lg:w-2/5 flex justify-end">
              <Image
                src="/hero_white_sedan.webp"
                alt={`Taxi Service in ${locality.area}, ${locality.city}`}
                width={600}
                height={400}
                className="object-cover rounded-xl shadow-2xl hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          <div className="lg:col-span-2 space-y-12">

            {/* Services & Trust Signals */}
            <section>
              <h2 className="text-3xl font-bold text-dark mb-6">About Our Taxi Service in {locality.area}</h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-gray-50 p-6 rounded-2xl border border-border text-center">
                  <ShieldCheck className="w-10 h-10 text-primary mx-auto mb-3" />
                  <p className="font-bold text-dark">Verified Drivers</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-border text-center">
                  <CarFront className="w-10 h-10 text-primary mx-auto mb-3" />
                  <p className="font-bold text-dark">Clean Cars</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-border text-center">
                  <MapPin className="w-10 h-10 text-primary mx-auto mb-3" />
                  <p className="font-bold text-dark">GPS Tracking</p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-dark mb-4">Services Offered</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {locality.services.map((service, index) => (
                  <li key={index} className="flex items-center text-gray-text">
                    <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" /> {service}
                  </li>
                ))}
              </ul>

              {locality.nearbyAreas && locality.nearbyAreas.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-dark mb-4">Nearby Areas We Serve</h3>
                  <div className="flex flex-wrap gap-2">
                    {locality.nearbyAreas.map((area, idx) => (
                      <span key={idx} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 border border-gray-200">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Fare Table */}
            {locality.fareTable && locality.fareTable.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold text-dark mb-2">Taxi Fare by Vehicle Type</h2>
                <p className="text-gray-text mb-6">
                  Local hourly package fares for {locality.area}. Confirm all charges — GST, tolls, parking, driver allowance and extra-km/hour rates — before booking.
                </p>
                <FareTable rows={locality.fareTable} />
              </section>
            )}

            {/* Content Sections */}
            {locality.contentSections && locality.contentSections.length > 0 && (
              <div className="space-y-10">
                {locality.contentSections.map((section, i) => (
                  <section key={i} className="border-t border-border pt-8 first:border-0 first:pt-0">
                    <ContentSectionBlock section={section} level={2} />
                    {/* Inject fare table after the packages section */}
                    {section.title.toLowerCase().includes("packages") && locality.fareTable && locality.fareTable.length > 0 && (
                      <div className="mt-6">
                        <FareTable rows={locality.fareTable} />
                      </div>
                    )}
                  </section>
                ))}
              </div>
            )}

            {/* FAQs */}
            {locality.faqs && locality.faqs.length > 0 && (
              <div className="pt-8 border-t border-border">
                <FAQSection faqs={locality.faqs} title={`FAQs about Taxi Service in ${locality.area}`} />
              </div>
            )}

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-gray-50 p-6 rounded-2xl border border-border text-center">
                <p className="text-sm text-gray-text mb-1">Need a taxi right now?</p>
                <p className="text-dark font-bold text-xl mb-4">Call our dispatcher</p>
                <a href={`tel:${siteConfig.phone.booking1.replace(/-/g, "")}`}>
                  <Button className="w-full text-lg mb-3">{siteConfig.phone.booking1}</Button>
                </a>
                <a href={`tel:${siteConfig.phone.booking2.replace(/-/g, "")}`}>
                  <Button variant="outline" className="w-full">{siteConfig.phone.booking2}</Button>
                </a>
              </div>
              {locality.nearbyAreas && locality.nearbyAreas.length > 0 && (
                <div className="bg-gray-50 p-6 rounded-2xl border border-border">
                  <p className="font-bold text-dark mb-3">Pickup Areas</p>
                  <ul className="space-y-2">
                    {locality.nearbyAreas.map((area, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-text">
                        <MapPin className="w-4 h-4 text-primary mr-2 flex-shrink-0" /> {area}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}
