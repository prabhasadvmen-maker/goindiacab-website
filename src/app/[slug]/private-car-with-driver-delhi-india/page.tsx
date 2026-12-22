import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Phone, ArrowRight, Globe2, Sparkles } from "lucide-react";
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
    hero: { src: "/guest-photos/us-guests-rajasthan-turbans-garlands.jpg", width: 1200, height: 900, caption: "Guests enjoying a Rajasthan welcome", alt: "Travelers from the USA in turbans and marigold garlands in Rajasthan – private car with driver in India" },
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
    if (at >= 0) taken.set(at, photos[i]);
  });
  return taken;
}

function Section({ s, autoLinks, photo }: { s: PageSection; autoLinks: boolean; photo?: GuestPhoto }) {
  const links = autoLinks ? SECTION_LINKS[s.kind] : undefined;
  return (
    <section className="flow-root">
      {s.heading && (
        <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">{s.heading}</h2>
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
  const hero = own?.hero;
  const placed = placePhotos(body, photos);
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

  return (
    <div className="bg-white" lang={page.lang || "en"} dir={page.dir || "ltr"}>
      <JsonLd data={serviceSchema} />
      <JsonLd data={webPageSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={organizationSchema} />

      <div id="top" className="scroll-mt-20">
        <CabSearchWidget />
      </div>

      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb
            items={[
              { label: ui.hub, href: "/international-cab-service" },
              { label: page.h1 },
            ]}
          />
          <div className={hero ? "grid lg:grid-cols-12 gap-8 items-center" : undefined}>
          <div className={hero ? "lg:col-span-7" : undefined}>
          <h1 className="text-3xl md:text-5xl font-bold text-dark leading-tight max-w-4xl">
            {page.h1}
            {page.h1Tagline && <> – <span className="text-primary">{page.h1Tagline}</span></>}
          </h1>
          <p className="text-gray-text text-lg mt-4 max-w-3xl leading-relaxed">
            {page.intro ? inline(page.intro, "intro") : "Enter your pickup and drop in the search box above to see fares for a private car with driver in Delhi and across India."}
          </p>
          </div>
          {hero && (
            <figure className={`lg:col-span-5 w-full mx-auto lg:ms-auto ${hero.height > hero.width ? "max-w-xs" : "max-w-md"}`}>
              <Image src={hero.src} alt={hero.alt} title={hero.caption} width={hero.width} height={hero.height} priority sizes="(max-width: 1024px) 100vw, 440px" className="w-full h-auto rounded-2xl border border-border shadow-md" />
              <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{hero.caption}</figcaption>
            </figure>
          )}
          </div>
        </Container>
      </div>

      <Container className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto space-y-16">
          {body.map((s, i) => <Section key={`${s.kind}-${i}`} s={s} autoLinks={!page.inlineLinks} photo={(own?.section && s.heading.startsWith(own.section.heading) ? own.section.photo : undefined) ?? placed.get(i) ?? scenes.get(i)} />)}

          {/* Golden Triangle cluster: heading and intro in the page language, links to the English pages */}
          <GoldenTriangleIntlLinks locale={page.locale} lang={page.lang} />

          {/* Keywords / secondary content block */}
          {!page.inlineLinks && page.secondaryKeywords && page.secondaryKeywords.length > 0 && (
            <section className="rounded-2xl bg-gray-light border border-border p-6">
              <h2 className="text-lg font-bold text-dark mb-3">Related Services</h2>
              <div className="flex flex-wrap gap-2">
                {page.secondaryKeywords.map((kw) => (
                  <span key={kw} className="rounded-full bg-white border border-border px-3.5 py-1.5 text-sm text-dark">
                    {kw}
                  </span>
                ))}
              </div>
            </section>
          )}

          {!page.inlineLinks && (
          <section className="rounded-2xl bg-gray-light border border-border p-6 md:p-8">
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
        </div>
      </Container>

      <FAQSection faqs={page.faqs.map((f) => ({ question: f.question, answer: f.answer }))} title={`${ui.faqTitle} – ${page.h1}`} />

      <section className="bg-white border-t border-gray-200 py-12 md:py-16">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Sparkles className="w-10 h-10 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{bookSection?.heading || "Book Your Cab in India Today"}</h2>
            <p className="text-gray-600 mt-3">
              {bookText && bookText.t === "p"
                ? bookText.text
                : "Book your private car with driver online, or talk to our team any time of day or night."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
              <a href="#top" className="rounded-xl bg-accent hover:bg-accent-dark text-white font-bold px-6 py-3 transition">{ui.searchBook}</a>
              <a href={`tel:${siteConfig.phone.booking1}`} className="rounded-xl border border-primary text-primary font-bold px-6 py-3 hover:bg-primary hover:text-white transition inline-flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" /> {siteConfig.phone.booking1}
              </a>
            </div>
          </div>
        </Container>
      </section>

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
