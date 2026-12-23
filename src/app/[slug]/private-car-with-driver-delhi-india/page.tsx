import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Phone, ArrowRight, Globe2, CalendarCheck, MessageCircle, Landmark } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget";
import { FAQSection } from "@/src/components/faq/FAQSection";
import { JsonLd } from "@/src/components/seo/JsonLd";
import {
  internationalPages, getInternationalPage, internationalHref, DEFAULT_UI,
  type PageBlock, type PageSection, type SectionKind,
} from "@/src/data/internationalPages";
import { guestPhotos, type GuestPhoto } from "@/src/data/intlPhotos";
import { GuestPhotoFigure } from "@/src/components/common/GuestPhotoFigure";
import { photosForSections } from "@/src/data/placePhotos";
import { inline } from "@/src/components/agra/AgraClusterPage";
import { GoldenTriangleEnquiry } from "@/src/components/goldenTriangle/GoldenTriangleEnquiry";
import { enquiryText } from "@/src/components/goldenTriangle/enquiryText";
import { GoldenTriangleIntlLinks } from "@/src/components/goldenTriangle/GoldenTriangleIntlLinks";

export const dynamicParams = false;
export function generateStaticParams() {
  return internationalPages.map((p) => ({ slug: p.locale.toLowerCase() }));
}

const absolute = (locale: string) => `${siteConfig.url}${internationalHref(locale)}`;
const HUB_URL = `${siteConfig.url}/international-cab-service`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getInternationalPage(slug);
  if (!page) return {};

  const title = page.metaTitle || `${page.h1} | GoIndiaCab`;
  const description = page.metaDescription || (
    `Safe, reliable and affordable cab service in India for ${page.short} travellers. Airport pickup, city taxis, outstation trips with English-speaking drivers, GPS tracking and clear pricing. Book online.`
  );
  const url = absolute(page.locale);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "x-default": HUB_URL,
        ...Object.fromEntries(
          internationalPages.map((p) => [p.locale, absolute(p.locale)])
        ),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.fullName,
      locale: page.locale.replace("-", "_"),
      type: "website",
      images: photosFor(page).map((p) => ({ url: `${siteConfig.url}${p.src}`, width: p.width, height: p.height, alt: p.alt })),
    },
    other: page.lang ? { "content-language": page.locale } : {},
  };
}

const CITY_LINKS: Record<string, string> = {
  Agra: "/popular-routes/cab-service-in-agra",
  Jaipur: "/popular-routes/cab-service-in-jaipur",
  Varanasi: "/popular-routes/cab-service-in-varanasi",
  Ayodhya: "/popular-routes/cab-service-in-ayodhya",
  Delhi: "/cab-service-in-delhi",
  Punjab: "/taxi/punjab-taxi-service-from-delhi",
};

const SECTION_LINKS: Partial<Record<SectionKind, { label: string; href: string }[]>> = {
  airport: [{ label: "Book an airport taxi in Delhi", href: "/airport-taxi-in-delhi" }],
  city: [{ label: "Cab service in Delhi", href: "/cab-service-in-delhi" }],
  outstation: [
    { label: "Outstation taxi routes", href: "/taxi" },
    { label: "Tour packages", href: "/taxi-package" },
    { label: "Popular routes", href: "/popular-routes" },
  ],
  corporate: [{ label: "About GoIndiaCab", href: "/about-us" }],
};

function Blocks({ blocks, kind }: { blocks: PageBlock[]; kind: SectionKind }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "p") return <p key={i} className="text-gray-text text-lg leading-relaxed mt-4 first:mt-0">{inline(b.text, `p${i}`)}</p>;
        if (b.t === "ol") {
          return (
            <ol key={i} className="space-y-3 mt-5">
              {b.items.map((item, j) => (
                <li key={j} className="flex gap-3 text-dark">
                  <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{j + 1}</span>
                  <span className="pt-0.5 leading-relaxed">{inline(item, `ol${i}-${j}`)}</span>
                </li>
              ))}
            </ol>
          );
        }
        if (b.t === "table") {
          return (
            <div key={i} className="overflow-x-auto rounded-2xl border border-border mt-5">
              <table className="w-full text-sm">
                {b.caption && <caption className="text-start text-xs text-gray-500 px-4 pt-3">{b.caption}</caption>}
                <thead className="bg-primary text-white">
                  <tr>{b.head.map((h) => <th key={h} scope="col" className="px-4 py-3 text-start font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {b.rows.map((r, j) => (
                    <tr key={j} className="even:bg-gray-50">
                      {r.map((c, k) => <td key={k} className={`px-4 py-3 ${k === 0 ? "font-semibold text-dark" : "text-gray-text"}`}>{inline(c, `t${i}-${j}-${k}`)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (b.t === "h3") return <h3 key={i} className="text-lg font-bold text-dark mt-7">{b.text}</h3>;
        if (b.t === "cities") {
          return (
            <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
              {b.items.map((c) => {
                const body = (
                  <>
                    <span>
                      <span className="block font-bold text-dark group-hover:text-primary">{c.name}</span>
                      {c.note && <span className="block text-sm text-gray-text">{c.note}</span>}
                    </span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary transition shrink-0" />
                  </>
                );
                const cls = "group flex items-center justify-between gap-3 rounded-xl border border-border p-4 hover:border-primary hover:shadow-md transition";
                const href = CITY_LINKS[c.name];
                return href ? <Link key={c.name} href={href} className={cls}>{body}</Link> : <div key={c.name} className={cls}>{body}</div>;
              })}
            </div>
          );
        }
        // Numbered, so a reader (or an answer engine) sees an ordered list of reasons, not decorative ticks.
        if (kind === "why") {
          return (
            <ol key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
              {b.items.map((item, j) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-white p-4 shadow-sm">
                  <span className="w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shrink-0">{j + 1}</span>
                  <span className="text-dark font-medium leading-snug pt-1">{inline(item, `w${i}-${item.length}`)}</span>
                </li>
              ))}
            </ol>
          );
        }
        return (
          <ol key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            {b.items.map((item, j) => (
              <li key={item} className="flex items-start gap-3 text-dark font-medium">
                <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{j + 1}</span><span>{inline(item, `u${i}-${item.length}`)}</span>
              </li>
            ))}
          </ol>
        );
      })}
    </>
  );
}

// Hand-picked photos for single pages: a hero photo beside the title and the airport section photo.
const PAGE_PHOTOS: Record<string, { hero?: GuestPhoto; airport?: GuestPhoto; section?: { heading: string; photo: GuestPhoto } }> = {
  "en-CA": {
    hero: { src: "/guest-photos/taj-mahal-agra-family-and-friends-group.jpg", width: 1200, height: 900, caption: "Guests at the Taj Mahal, Agra", alt: "Group of travellers at the Taj Mahal, Agra – private car with driver in India for travellers from Canada" },
    section: { heading: "From Canada to India", photo: { src: "/guest-photos/travellers-selfie-red-sandstone-monument-india.jpg", width: 1024, height: 792, caption: "Travellers sightseeing in India", alt: "Group selfie of travellers in front of a red sandstone monument in India with their driver" } },
  },
  "en-AU": {
    hero: { src: "/guest-photos/fatehpur-sikri-panch-mahal-tour-group.jpg", width: 900, height: 1200, caption: "Guests at Fatehpur Sikri, near Agra", alt: "Group of travellers with their guide at the Panch Mahal, Fatehpur Sikri – private driver in India for Australian travellers" },
    section: { heading: "North India by car", photo: { src: "/guest-photos/varanasi-ghats-boats-on-the-ganges.jpg", width: 720, height: 479, caption: "Boats and ghats on the Ganges, Varanasi", alt: "Boats along the ghats of the Ganges at Varanasi in golden light – private driver for North India" } },
  },
  "en-GB": {
    hero: { src: "/guest-photos/taj-mahal-agra-guests-in-sarees-namaste.jpg", width: 1200, height: 900, caption: "Guests at the Taj Mahal, Agra", alt: "Guests in colourful sarees greeting with namaste at the Taj Mahal, Agra – car and driver in India for UK travellers" },
    section: { heading: "India by road", photo: { src: "/guest-photos/travellers-smiling-together-in-india.jpg", width: 335, height: 597, caption: "Travellers enjoying their trip in India", alt: "Two smiling travellers sightseeing in India – car with a professional driver" } },
  },
  "en-US": {
    hero: { src: "/tour-photos/taj-mahal-agra-big-tour-group-in-the-gardens.jpg", width: 1280, height: 960, caption: "A group of travelers at the Taj Mahal, Agra", alt: "Large tour group posing together in the gardens in front of the Taj Mahal in Agra – private car with driver in India" },
    airport: { src: "/guest-photos/delhi-airport-arrival-guests-with-goindiacab-sign.jpg", width: 946, height: 946, caption: "Guests arriving at Delhi Airport", alt: "Guests arriving at Delhi Airport with the GoIndiaCab pickup sign – airport transfer for US travelers" },
  },
};

const photosFor = (page: { locale: string; lang?: string; h1: string }) => {
  const list = guestPhotos(internationalPages.findIndex((p) => p.locale === page.locale), page.lang || "en", page.h1);
  const own = PAGE_PHOTOS[page.locale];
  return own?.airport ? [own.airport, ...list.slice(1)] : list;
};

/** Puts each photo beside the section it belongs to: airport, city (Agra), then outstation (Jaipur, Rajasthan). */
function placePhotos(sections: PageSection[], photos: GuestPhoto[]) {
  const taken = new Map<number, GuestPhoto>();
  (["airport", "city", "outstation"] as const).forEach((kind, i) => {
    let at = sections.findIndex((s, n) => s.kind === kind && !taken.has(n));
    if (at < 0) at = sections.findIndex((_, n) => !taken.has(n));
    if (at >= 0 && photos[i]) taken.set(at, photos[i]);
  });
  return taken;
}

function Section({ s, autoLinks, photo }: { s: PageSection; autoLinks: boolean; photo?: GuestPhoto }) {
  const links = autoLinks ? SECTION_LINKS[s.kind] : undefined;
  return (
    <section className="mb-12 flow-root">
      {s.heading && (
        <h2 className="text-2xl font-extrabold text-gray-900 mb-4">{s.heading}</h2>
      )}
      {photo && <GuestPhotoFigure photo={photo} />}
      <Blocks blocks={s.blocks} kind={s.kind} />
      {links && (
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-primary font-semibold hover:underline inline-flex items-center gap-1">
              {l.label} <ArrowRight className="w-4 h-4" />
            </Link>
          ))}
        </p>
      )}
    </section>
  );
}

export default async function InternationalCountryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getInternationalPage(slug);
  if (!page) notFound();

  const url = absolute(page.locale);
  const bookSection = page.sections.find((s) => s.kind === "book");
  const bookText = bookSection?.blocks.find((b) => b.t === "p");
  const body = page.sections.filter((s) => s.kind !== "book");
  const others = page.related
    ? page.related.map((l) => getInternationalPage(l)).filter((p): p is NonNullable<typeof p> => Boolean(p))
    : internationalPages.filter((p) => p.locale !== page.locale);
  const ui = { ...DEFAULT_UI, ...page.ui };
  const photos = photosFor(page);
  const own = PAGE_PHOTOS[page.locale];
  const heroPhoto = own?.hero ?? photos[1];
  const placed = placePhotos(body, own?.hero ? photos : [photos[0], undefined as unknown as GuestPhoto, photos[2]]);
  // Destination photos go beside the other sections; tables need the full width, so those are skipped.
  const free = body.map((s, at) => ({ at, s })).filter(({ s, at }) => !placed.has(at) && !s.blocks.some((b) => b.t === "table"));
  const scenes = photosForSections(
    free.map(({ at, s }) => ({ at, text: JSON.stringify(s) })),
    internationalPages.findIndex((p) => p.locale === page.locale), page.lang || "en", page.h1,
  );

  const title = page.metaTitle || `${page.h1} | GoIndiaCab`;
  const description = page.metaDescription || `Safe, reliable cab service in India for ${page.short} travellers.`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    description,
    serviceType: "Private Car with Driver",
    url,
    areaServed: { "@type": "Country", name: "India" },
    audience: { "@type": "Audience", audienceType: `Travellers from ${page.country}` },
    provider: {
      "@type": "Organization",
      name: siteConfig.fullName,
      url: siteConfig.url,
      telephone: siteConfig.phone.booking1,
      email: siteConfig.email,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      description: "Private car with driver starting from ₹11/km. Airport transfers, city sightseeing, outstation trips.",
    },
  };

  // BreadcrumbList is emitted by the <Breadcrumb> component.
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: page.locale,
    isPartOf: { "@type": "WebSite", name: siteConfig.fullName, url: siteConfig.url },
    about: { "@type": "Service", name: page.h1 },
    image: photos.map((p) => ({ "@type": "ImageObject", contentUrl: `${siteConfig.url}${p.src}`, caption: p.alt, width: p.width, height: p.height })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.fullName,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    telephone: siteConfig.phone.booking1,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "New Delhi",
      addressCountry: "IN",
    },
    sameAs: Object.values(siteConfig.social),
  };

  const isEn = !page.lang || page.lang.toLowerCase().startsWith("en");
  const WA = "https://wa.me/919792000555";
  const formText = enquiryText(page.lang);
  const FACTS: [string, string][] = [
    ["Google rating", "4.9, 500+ reviews"],
    ["Booking advance", "15% to confirm"],
    ["Cars", "Sedan, Ertiga, Innova Crysta, Tempo Traveller"],
    ["Quote", "Written, on WhatsApp"],
  ];
  return (
    <div className="bg-white min-h-screen" lang={page.lang || "en"} dir={page.dir || "ltr"}>
      <JsonLd data={serviceSchema} />
      <JsonLd data={webPageSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={organizationSchema} />

      <div id="top" className="scroll-mt-20">
        <CabSearchWidget />
      </div>

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: ui.hub, href: "/international-cab-service" },
              { label: page.h1 },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
                {page.h1}
                {page.h1Tagline && <> – <span className="text-primary">{page.h1Tagline}</span></>}
              </h1>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                {page.intro ? inline(page.intro, "intro") : "Enter your pickup and drop in the search box above to see fares for a private car with driver in Delhi and across India."}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#top" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" /> {ui.searchBook}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp hover:opacity-90 text-white font-bold px-5 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
                </a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative w-full aspect-[3/2] rounded-2xl overflow-hidden border border-gray-200 bg-gray-100">
              <Image src={heroPhoto.src} alt={heroPhoto.alt} title={heroPhoto.caption} fill priority unoptimized sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" style={{ objectPosition: heroPhoto.height > heroPhoto.width ? "50% 35%" : "50% 40%" }} />
            </div>
          </div>
          {isEn && (
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
              {FACTS.map(([k, v]) => (
                <div key={k} className="rounded-xl border border-primary-100 bg-primary-50 px-4 py-3">
                  <dt className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{k}</dt>
                  <dd className="text-sm sm:text-base font-bold text-gray-900 mt-0.5">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <article className="lg:col-span-2 text-gray-700 leading-relaxed">
            {body.map((s, i) => <Section key={`${s.kind}-${i}`} s={s} autoLinks={!page.inlineLinks} photo={(own?.section && s.heading.startsWith(own.section.heading) ? own.section.photo : undefined) ?? placed.get(i) ?? scenes.get(i)} />)}

            {/* Golden Triangle cluster: heading and intro in the page language, links to the English pages */}
            <div className="mb-12"><GoldenTriangleIntlLinks locale={page.locale} lang={page.lang} /></div>

            {!page.inlineLinks && page.secondaryKeywords && page.secondaryKeywords.length > 0 && (
              <section className="mb-12 rounded-2xl bg-gray-light border border-border p-6">
                <h2 className="text-lg font-bold text-dark mb-3">Related Services</h2>
                <div className="flex flex-wrap gap-2">
                  {page.secondaryKeywords.map((kw) => (
                    <span key={kw} className="rounded-full bg-white border border-border px-3.5 py-1.5 text-sm text-dark">{kw}</span>
                  ))}
                </div>
              </section>
            )}

            {!page.inlineLinks && (
              <section className="mb-12 rounded-2xl bg-gray-light border border-border p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-bold text-dark mb-4">{ui.moreWays}</h2>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: "Tempo Traveller on Rent", href: "/tempo-traveller-on-rent-in-delhi" },
                    { label: "Bus Rental in Delhi", href: "/bus-rental-in-delhi" },
                    { label: "Delhi to Agra Cab", href: "/delhi-to-agra-cab-service" },
                    { label: "Delhi–Jaipur Same Day Tour", href: "/delhi-jaipur-same-day-tour" },
                    { label: "Golden Triangle Taxi", href: "/golden-triangle-taxi" },
                    { label: "Contact Us", href: "/contact-us" },
                  ].map((l) => (
                    <Link key={l.href} href={l.href} className="rounded-full bg-white border border-border px-4 py-2 text-sm font-semibold text-dark hover:border-primary hover:text-primary transition">
                      {l.label}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-gray-900 text-center">{bookSection?.heading || "Book Your Cab in India Today"}</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto text-center">
                {bookText && bookText.t === "p"
                  ? bookText.text
                  : "Book your private car with driver online, or talk to our team any time of day or night."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href="#top" className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">{ui.searchBook}</a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">
                {siteConfig.fullName} · {siteConfig.url.replace(/^https?:\/\//, "")} · {siteConfig.email} · WZ-69, First Floor, Todapur Periphery Rd, Todapur, New Delhi 110012
              </p>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div id="book" className="rounded-2xl border border-primary-100 bg-primary-50 p-6 scroll-mt-24">
              <p className="text-lg font-bold text-gray-900">{formText.title}</p>
              <p className="text-sm text-gray-600 mt-1 mb-4">{formText.sub}</p>
              <GoldenTriangleEnquiry trip="Custom plan" topic={`${page.short} travellers`} lang={page.lang} />
            </div>

            <nav aria-label={ui.hub} className="rounded-2xl border border-gray-200 p-6">
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/international-cab-service" className="flex items-start gap-2 font-semibold text-primary hover:underline">
                    <Landmark className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" /> {ui.hub}
                  </Link>
                </li>
                <li>
                  <Link href="/golden-triangle-taxi" className="flex items-start gap-2 text-gray-700 hover:text-primary">
                    <ArrowRight className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> Golden Triangle Taxi Service
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      </Container>

      <FAQSection faqs={page.faqs.map((f) => ({ question: f.question, answer: f.answer }))} title={`${ui.faqTitle} – ${page.h1}`} />

      <section className="bg-gray-light border-t border-border py-10">
        <Container>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-lg font-bold text-dark flex items-center gap-2 mb-4">
              <Globe2 className="w-5 h-5 text-primary" /> {ui.otherCountries}
            </h2>
            <div className="flex flex-wrap gap-2">
              {others.map((p) => (
                <Link key={p.locale} href={internationalHref(p.locale)} className="rounded-full bg-white border border-border px-3.5 py-1.5 text-sm font-medium text-dark hover:border-primary hover:text-primary transition">
                  <span aria-hidden="true">{p.flag}</span> {p.short}
                </Link>
              ))}
              <Link href="/international-cab-service" className="rounded-full bg-primary text-white px-3.5 py-1.5 text-sm font-semibold hover:opacity-90 transition">
                {ui.allCountries}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
