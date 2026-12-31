// Page for NRIs and foreign tourists, laid out like the international country pages.
// A static folder here takes the place of the generic root template for this address.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone, ArrowRight, Landmark } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { GoldenTriangleEnquiry } from "@/src/components/goldenTriangle/GoldenTriangleEnquiry";
import { enquiryText } from "@/src/components/goldenTriangle/enquiryText";
import { labelTables } from "@/src/components/blog/BlogLayout";
import { faqsOf, toHtml } from "@/src/data/localBlogs/markdown";
import content from "@/src/data/nri/content";
import { GoldenTriangleIntlLinks } from "@/src/components/goldenTriangle/GoldenTriangleIntlLinks";
import { internationalPages, internationalHref } from "@/src/data/internationalPages";
import { addPhotos } from "@/src/components/nri/photos";

const URL = `${siteConfig.url}/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists`;
const TITLE = "India Cab for NRIs & Foreign Tourists, Delhi Airport Pickup";
const DESCRIPTION =
  "Car with driver for NRIs and foreign tourists. Delhi airport pickup from ₹600, outstation from ₹11 per km, price list with US$ and €, and how to book from abroad.";
const PHOTO = "/guest-photos/nri-family-welcome-delhi-t3.jpg";
const WA = "https://wa.me/919792000555";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [{ url: `${siteConfig.url}${PHOTO}` }] },
};

const FACTS = [
  ["Airport pickup", "From ₹600 (about US$6)"],
  ["Booking advance", "15% to confirm"],
  ["Cars", "Sedan, Ertiga, Innova Crysta, Tempo Traveller"],
  ["Quote", "Written, on WhatsApp"],
];

const MORE = [
  { label: "Golden Triangle taxi for foreign tourists", href: "/golden-triangle-taxi-for-foreign-tourists" },
  { label: "Delhi to Agra cab", href: "/delhi-to-agra-cab-service" },
  { label: "Cab service in Delhi", href: "/cab-service-in-delhi" },
  { label: "Contact us", href: "/contact-us" },
];

export default function NriPage() {
  const faqs = faqsOf(content);
  // The FAQs and the closing call to action have their own blocks below.
  const html = toHtml(content.split("## Frequently asked questions")[0]);
  const form = enquiryText();

  return (
    <div className="bg-white min-h-screen">
      <div id="top" className="scroll-mt-20">
        <CabSearchWidget />
      </div>

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb items={[{ label: "International", href: "/international-cab-service" }, { label: "NRI & Tourist Cabs" }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 leading-tight">
                Cabs in India for NRIs and Foreign Tourists – <span className="text-primary">Starting at Delhi Airport</span>
              </h1>
              <p className="text-gray-600 text-base sm:text-base leading-relaxed">
                Book from your own country, see the fare in rupees with a dollar guide, and have a driver waiting when you land.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#top" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" /> Search &amp; Book
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp hover:opacity-90 text-white font-bold px-5 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
                </a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative w-full aspect-square rounded-2xl overflow-hidden border border-gray-200 bg-gray-100">
              <Image src={PHOTO} alt="Family welcomed with marigold garlands and a bouquet at Delhi airport Terminal 3" fill priority sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" style={{ objectPosition: "50% 40%" }} />
            </div>
          </div>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {FACTS.map(([k, v]) => (
              <div key={k} className="rounded-xl border border-primary-100 bg-primary-50 px-4 py-3">
                <dt className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{k}</dt>
                <dd className="text-sm sm:text-base font-semibold text-gray-900 mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <article className="lg:col-span-2 min-w-0">
            <div className="blog-content intl-content" dangerouslySetInnerHTML={{ __html: addPhotos(labelTables(html)) }} />

            <div className="mt-12"><GoldenTriangleIntlLinks locale="en" /></div>

            <section className="mt-12 rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8 text-center">
              <h2 className="text-xl font-semibold text-gray-900">Ready when you are</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto">
                Send your flight number, dates and bags. We reply with car options and a written fare you can read before you board.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href="#top" className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">Search &amp; Book</a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
              </div>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div id="book" className="rounded-2xl border border-primary-100 bg-primary-50 p-6 scroll-mt-24">
              <p className="text-base font-semibold text-gray-900">{form.title}</p>
              <p className="text-sm text-gray-600 mt-1 mb-4">{form.sub}</p>
              <GoldenTriangleEnquiry trip="Custom plan" topic="NRI and foreign travellers" />
            </div>
            <nav aria-label="Related pages" className="rounded-2xl border border-gray-200 p-6">
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/international-cab-service" className="flex items-start gap-2 font-semibold text-primary hover:underline">
                    <Landmark className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" /> International cab service
                  </Link>
                </li>
                {MORE.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                      <ArrowRight className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </Container>

      {/* FAQSection also adds the FAQ structured data. */}
      <FAQSection faqs={faqs} title="Frequently Asked Questions – NRI and Tourist Cabs in India" />

      <section className="bg-gray-light border-t border-border py-10">
        <Container>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-lg font-semibold text-dark mb-4">Cab service pages for travellers from your country</h2>
            <div className="flex flex-wrap gap-2">
              {internationalPages.map((p) => (
                <Link key={p.locale} href={internationalHref(p.locale)} className="rounded-full bg-white border border-border px-3.5 py-1.5 text-sm font-medium text-dark hover:border-primary hover:text-primary transition">
                  <span aria-hidden="true">{p.flag}</span> {p.short}
                </Link>
              ))}
              <Link href="/international-cab-service" className="rounded-full bg-primary text-white px-3.5 py-1.5 text-sm font-semibold hover:opacity-90 transition">
                All countries
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
