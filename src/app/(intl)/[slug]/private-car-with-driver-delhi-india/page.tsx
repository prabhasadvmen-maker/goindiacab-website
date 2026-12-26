import { Fragment } from "react";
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
import { zhCnClusterPages, zhClusterHref } from "@/src/data/zhCnCluster";
import { EMAIL, MAIL } from "@/src/data/zhCnCluster/shared";
import { enSgClusterPages, enSgClusterHref } from "@/src/data/enSgCluster";
import { enGbClusterPages, enGbClusterHref } from "@/src/data/enGbCluster";
import { enCaClusterPages, enCaClusterHref } from "@/src/data/enCaCluster";
import { enAuClusterPages, enAuClusterHref } from "@/src/data/enAuCluster";
import { enNzClusterPages, enNzClusterHref } from "@/src/data/enNzCluster";
import { nlNlClusterPages, nlNlClusterHref } from "@/src/data/nlNlCluster";
import { frMuClusterPages, frMuClusterHref } from "@/src/data/frMuCluster";
import { guestPhotos, type GuestPhoto } from "@/src/data/intlPhotos";
import { GuestPhotoFigure } from "@/src/components/common/GuestPhotoFigure";
import { photosForSections } from "@/src/data/placePhotos";
import { inline } from "@/src/components/agra/AgraClusterPage";
import { FxAmount, FxNote, hasRupees } from "@/src/lib/fx";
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
            <Fragment key={i}>
            <div className="overflow-x-auto rounded-2xl border border-border mt-5">
              <table className="w-full text-sm">
                {b.caption && <caption className="text-start text-xs text-gray-500 px-4 pt-3">{b.caption}</caption>}
                <thead className="bg-primary text-white">
                  <tr>{b.head.map((h) => <th key={h} scope="col" className="px-4 py-3 text-start font-semibold">{h}<FxAmount text={h} className="text-white/80" /></th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {b.rows.map((r, j) => (
                    <tr key={j} className="even:bg-gray-50">
                      {r.map((c, k) => <td key={k} className={`px-4 py-3 ${k === 0 ? "font-semibold text-dark" : "text-gray-text"}`}>{inline(c, `t${i}-${j}-${k}`)}<FxAmount text={c} /></td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {[...b.head, ...b.rows.flat()].some(hasRupees) && <FxNote />}
            </Fragment>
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
  "en-KY": {
    hero: { src: "/guest-photos/taj-mahal-agra-guests-on-bench-golden-triangle-car-tour.jpg", width: 960, height: 1280, caption: "Guests at the Taj Mahal, Agra", alt: "Four guests seated in front of the Taj Mahal in Agra on a tour by private car" },
  },
  "en-IS": {
    hero: { src: "/guest-photos/agra-taj-mahal-couple-on-green-bench.webp", width: 1500, height: 2000, caption: "Two travellers at the Taj Mahal, Agra", alt: "Two travellers on a green bench with the Taj Mahal behind them in Agra" },
  },
  "en-GG": {
    hero: { src: "/guest-photos/fatehpur-sikri-palace-courtyard-guests.jpg", width: 1024, height: 768, caption: "Guests at Fatehpur Sikri, near Agra", alt: "Guests in the palace courtyard at Fatehpur Sikri with the Panch Mahal behind" },
  },
  "ar-QA": {
    hero: { src: "/guest-photos/delhi-airport-guests-goindiacab-sign-agra-transfer.jpg", width: 946, height: 946, caption: "استقبال ضيوفنا في مطار دلهي", alt: "ضيوف يحملون لافتة GoIndiaCab عند الوصول إلى مطار دلهي" },
  },
  "en-JE": {
    hero: { src: "/guest-photos/varanasi-ganga-boat-ride-group-of-travellers.jpg", width: 1600, height: 1068, caption: "Travellers on the Ganges at Varanasi", alt: "A group of travellers on a boat ride on the Ganges at Varanasi" },
  },
  "en-FO": {
    hero: { src: "/guest-photos/buland-darwaza-fatehpur-sikri-guests-peace-sign.jpg", width: 768, height: 1024, caption: "Guests at Buland Darwaza, Fatehpur Sikri", alt: "Guests on the steps of the Buland Darwaza gate at Fatehpur Sikri" },
  },
  "en-MO": {
    hero: { src: "/guest-photos/guests-with-guide-beside-car-india.jpg", width: 900, height: 1200, caption: "Guests beside their car in India", alt: "Two guests with their guide beside a white car in India" },
  },
  "it-SM": {
    hero: { src: "/guest-photos/fatehpur-sikri-salim-chishti-tomb-guests.jpg", width: 1024, height: 768, caption: "Ospiti a Fatehpur Sikri, vicino ad Agra", alt: "Gruppo di ospiti davanti alla tomba di Salim Chishti a Fatehpur Sikri" },
  },
  "en-GL": {
    hero: { src: "/guest-photos/fatehpur-sikri-buland-darwaza-guests-selfie.jpg", width: 1024, height: 792, caption: "A group selfie at Fatehpur Sikri", alt: "Travellers taking a selfie before the Buland Darwaza at Fatehpur Sikri" },
  },
  "en-HK": {
    hero: { src: "/guest-photos/agra-taj-mahal-family-group-tour.jpg", width: 1280, height: 960, caption: "A group at the Taj Mahal, Agra", alt: "Large family group in front of the Taj Mahal in Agra" },
  },
  "es-AD": {
    hero: { src: "/guest-photos/fatehpur-sikri-jama-masjid-tour-group.jpg", width: 1200, height: 900, caption: "Viajeros en Fatehpur Sikri, cerca de Agra", alt: "Grupo de viajeros en el patio de la mezquita de Fatehpur Sikri" },
  },
  "en-MT": {
    hero: { src: "/guest-photos/guests-with-guide-at-car-park-india.jpg", width: 768, height: 1024, caption: "Guests setting out with their guide", alt: "Two guests with their guide beside cars in India" },
  },
  "en-CY": {
    hero: { src: "/guest-photos/us-guests-rajasthan-turbans-garlands.jpg", width: 1200, height: 900, caption: "A Rajasthani welcome", alt: "Guests wearing turbans and marigold garlands in Rajasthan" },
  },
  "en-BS": {
    hero: { src: "/guest-photos/guest-with-guide-fatehpur-sikri-courtyard.jpg", width: 900, height: 1200, caption: "A guest with their guide at Fatehpur Sikri", alt: "Guest and guide in a red sandstone courtyard at Fatehpur Sikri" },
  },
  "en-AW": {
    hero: { src: "/guest-photos/fatehpur-sikri-red-sandstone-palace-group.jpg", width: 900, height: 1200, caption: "Guests at a sandstone palace, Fatehpur Sikri", alt: "Group of guests before a red sandstone palace at Fatehpur Sikri" },
  },
  "en-SI": {
    hero: { src: "/guest-photos/amber-fort-jaipur-steps-group.jpg", width: 960, height: 1280, caption: "Guests on the steps of Amber Fort, Jaipur", alt: "Large group of guests seated on the steps of Amber Fort in Jaipur" },
  },
  "en-TW": {
    hero: { src: "/guest-photos/taj-mahal-agra-youth-group.jpg", width: 1200, height: 900, caption: "A group visit to the Taj Mahal", alt: "Large group of young travellers in front of the Taj Mahal" },
  },
  "en-BN": {
    hero: { src: "/guest-photos/taj-mahal-agra-guests-in-sarees.jpg", width: 1200, height: 900, caption: "Guests in saris at the Taj Mahal", alt: "Row of guests wearing colourful saris in front of the Taj Mahal" },
  },
  "ar-KW": {
    hero: { src: "/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", width: 960, height: 1280, caption: "استقبال بالورود في مطار دلهي", alt: "ضيوف يرتدون أطواق الزهور بجوار حافلة صغيرة في مطار دلهي" },
  },
  "en-EE": {
    hero: { src: "/guest-photos/fatehpur-sikri-panch-mahal-guests-selfie.jpg", width: 1200, height: 900, caption: "At the Panch Mahal, Fatehpur Sikri", alt: "Two guests taking a selfie with their guide at the Panch Mahal" },
  },
  "en-GY": {
    hero: { src: "/guest-photos/taj-mahal-agra-family-group.jpg", width: 1200, height: 900, caption: "A family group at the Taj Mahal", alt: "Large family group with children in front of the Taj Mahal" },
  },
  "ar-BH": {
    hero: { src: "/guest-photos/agra-taj-mahal-four-guests-on-bench.jpg", width: 960, height: 1280, caption: "ضيوف أمام تاج محل في أغرا", alt: "أربعة ضيوف جالسون أمام تاج محل في أغرا" },
  },
  "en-LT": {
    hero: { src: "/guest-photos/amber-fort-jaipur-ganesh-pol-group.jpg", width: 960, height: 1280, caption: "At the Ganesh Pol gate, Amber Fort", alt: "Large tour group on the steps of the painted Ganesh Pol gate at Amber Fort" },
  },
  "en-SK": {
    hero: { src: "/guest-photos/india-gate-delhi-international-guests.jpg", width: 1200, height: 900, caption: "Guests at India Gate, Delhi", alt: "Group of guests standing before India Gate in Delhi" },
  },
  "en-HR": {
    hero: { src: "/guest-photos/taj-mahal-marble-wall-tour-group.jpg", width: 1200, height: 900, caption: "Resting beside the Taj Mahal", alt: "Guests seated on the marble platform of the Taj Mahal" },
  },
  "es-UY": {
    hero: { src: "/guest-photos/india-gate-delhi-guests-with-driver.jpg", width: 576, height: 920, caption: "Viajeras con su chofer en la Puerta de la India", alt: "Tres viajeras junto a su chofer frente a la Puerta de la India en Delhi" },
  },
  "en-LV": {
    hero: { src: "/guest-photos/fatehpur-sikri-buland-darwaza-tour-group.jpg", width: 768, height: 1024, caption: "At Buland Darwaza, Fatehpur Sikri", alt: "Tour group standing before the Buland Darwaza gateway at Fatehpur Sikri" },
  },
  "en-BB": {
    hero: { src: "/guest-photos/delhi-airport-innova-guests.jpg", width: 960, height: 1200, caption: "Airport arrival in Delhi", alt: "Guests with luggage beside an Innova at Delhi airport" },
  },
  "en-AG": {
    hero: { src: "/guest-photos/india-gate-delhi-tour-group.jpg", width: 1200, height: 900, caption: "A morning at India Gate", alt: "Group of visitors posing before India Gate in Delhi" },
  },
  "en-KN": {
    hero: { src: "/guest-photos/taj-mahal-agra-group-tour.jpg", width: 1200, height: 900, caption: "A large party at the Taj Mahal", alt: "Large tour group gathered on the lawns with the Taj Mahal behind" },
  },
  "ar-OM": {
    hero: { src: "/guest-photos/rajasthan-turban-garland-welcome.jpg", width: 1200, height: 900, caption: "ضيوف بالعمائم وأطواق الزهور في راجستان", alt: "مجموعة من الضيوف يرتدون العمائم الراجستانية وأطواق الزهور" },
  },
  "en-TT": {
    hero: { src: "/guest-photos/varanasi-sadhus-with-traveller-namaste.jpg", width: 1400, height: 1000, caption: "A traveller greets sadhus", alt: "Traveller seated with three sadhus, hands joined in greeting" },
  },
  "es-PA": {
    hero: { src: "/guest-photos/taj-mahal-agra-international-tour-group.jpg", width: 1200, height: 900, caption: "Grupo internacional ante el Taj Mahal", alt: "Gran grupo de viajeros posando frente al Taj Mahal en Agra" },
  },
  "en-SC": {
    hero: { src: "/guest-photos/rajasthan-traditional-dress-guests.jpg", width: 576, height: 1170, caption: "Guests in Rajasthani prints", alt: "Two guests in printed Rajasthani dress beside a palace wall" },
  },
  "en-BG": {
    hero: { src: "/guest-photos/taj-mahal-gate-agra-tour-group.jpg", width: 1200, height: 900, caption: "At the great gate of the Taj", alt: "Tour group in front of the red sandstone gateway to the Taj Mahal" },
  },
  "es-CR": {
    hero: { src: "/guest-photos/rajasthan-camel-ride-guest.jpg", width: 576, height: 1050, caption: "Paseo en camello en Rajastán", alt: "Viajera montada en un camello durante su recorrido por Rajastán" },
  },
  "es-CL": {
    hero: { src: "/guest-photos/haridwar-ghantaghar-clock-tower-evening-visitors.jpg", width: 899, height: 599, caption: "Al atardecer en Haridwar", alt: "Dos visitantes junto a la torre del reloj de Haridwar al caer la tarde" },
  },
  "en-LC": {
    hero: { src: "/guest-photos/haridwar-hilltop-temple-viewpoint-sadhu-and-visitor.jpg", width: 1400, height: 1000, caption: "At a hilltop temple in Haridwar", alt: "Visitor standing with a costumed sadhu at a hilltop viewpoint in Haridwar" },
  },
  "es-AR": {
    hero: { src: "/guest-photos/taj-mahal-agra-guests-on-bench.jpg", width: 960, height: 1280, caption: "Frente al Taj Mahal", alt: "Cuatro viajeros sentados en un banco con el Taj Mahal detrás" },
  },
  "zh-CN": {
    hero: { src: "/guest-photos/taj-mahal-gate-agra-large-group.jpg", width: 1200, height: 900, caption: "泰姬陵大门前的旅行团", alt: "游客团队在泰姬陵红砂岩大门前合影" },
  },
  "en-GD": {
    hero: { src: "/guest-photos/travellers-selfie-red-sandstone-monument-india.jpg", width: 1024, height: 792, caption: "A selfie by red sandstone walls", alt: "Travellers taking a selfie at a red sandstone monument in India" },
  },
  "en-MN": {
    hero: { src: "/guest-photos/taj-mahal-agra-large-tour-group.jpg", width: 1200, height: 900, caption: "A large party at the Taj Mahal", alt: "Large group of visitors posing together with the Taj Mahal behind" },
  },
  "es-DO": {
    hero: { src: "/guest-photos/taj-mahal-agra-guests-in-sarees-namaste.jpg", width: 1200, height: 900, caption: "Saludo con saris ante el Taj Mahal", alt: "Viajeras con sari saludando con las manos juntas en el Taj Mahal" },
  },
  "es-PE": {
    hero: { src: "/guest-photos/india-gate-delhi-guests-golden-triangle-private-car.jpg", width: 1280, height: 960, caption: "Visita a la Puerta de la India", alt: "Viajeros frente a la Puerta de la India en Delhi" },
  },
  "es-CO": {
    hero: { src: "/guest-photos/hawa-mahal-jaipur-guests-golden-triangle-car-tour.jpg", width: 528, height: 580, caption: "Ante el Palacio de los Vientos, Jaipur", alt: "Viajeros frente al Hawa Mahal de Jaipur" },
  },
  "fr-MC": {
    hero: { src: "/guest-photos/agra-taj-mahal-guest-by-reflecting-pool.webp", width: 1920, height: 1440, caption: "Une voyageuse au Taj Mahal, Agra", alt: "Voyageuse près du bassin du Taj Mahal à Agra – voiture avec chauffeur en Inde" },
  },
  "de-LI": {
    hero: { src: "/guest-photos/couple-at-taj-mahal-agra-reflecting-pool.jpg", width: 900, height: 1200, caption: "Gäste am Taj Mahal in Agra", alt: "Paar am Wasserbecken vor dem Taj Mahal in Agra – Auto mit Fahrer in Indien" },
  },
  "en-LU": {
    hero: { src: "/guest-photos/hawa-mahal-jaipur-guests-golden-triangle-car-tour.jpg", width: 528, height: 580, caption: "Guests at the Hawa Mahal, Jaipur", alt: "Guests in front of the Hawa Mahal in Jaipur during a tour by car with driver" },
  },
  "en-BM": {
    hero: { src: "/guest-photos/delhi-airport-welcome-sign-guests-with-driver.jpg", width: 960, height: 1280, caption: "A welcome at Delhi Airport", alt: "Guests with their driver and a welcome sign at Delhi Airport" },
  },
  "en-IM": {
    hero: { src: "/guest-photos/india-gate-delhi-guests-golden-triangle-private-car.jpg", width: 1280, height: 960, caption: "Guests at India Gate, Delhi", alt: "Guests at India Gate in Delhi on a tour by private car" },
  },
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

// Hand-picked photos for named sections of a page, matched by the start of the heading.
const SECTION_PHOTOS: Record<string, Record<string, GuestPhoto>> = {
  "en-SG": {
    "Short trips": { src: "/guest-photos/guests-with-guide-at-car-park-india.jpg", width: 768, height: 1024, caption: "Guests beside their car in India", alt: "Two guests with their guide next to a white car – car with driver in Delhi for Singapore travellers" },
    "Long-weekend ideas": { src: "/guest-photos/hawa-mahal-jaipur-guests-golden-triangle-car-tour.jpg", width: 528, height: 580, caption: "Guests at the Hawa Mahal, Jaipur", alt: "Group of guests in front of the Hawa Mahal in Jaipur on a weekend trip from Delhi by car" },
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
            {page.locale === "en-SG" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">India travel guides for Singapore travellers</h2>
                <p className="text-gray-600 mb-4">Visa, routes, pilgrimages, costs and business travel, each explained in its own guide.</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {enSgClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enSgClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "en-GB" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Taxi and tour guides for UK travellers</h2>
                <p className="text-gray-600 mb-4">Visa, airport, Punjab, Agra, the hills, Delhi by the day and the golden triangle, each explained in its own guide.</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {enGbClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enGbClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "en-AU" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">India travel guides for Australians</h2>
                <p className="text-gray-600 mb-4">Visa, the Golden Triangle and the drive to Punjab, each explained in its own guide.</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {enAuClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enAuClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "nl-NL" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Reisgidsen voor Nederlanders</h2>
                <p className="text-gray-600 mb-4">Taxi naar Agra, de Gouden Driehoek, Rajasthan en het visum, elk in een eigen gids.</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {nlNlClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={nlNlClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "fr-MU" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Guides pour les voyageurs mauriciens</h2>
                <p className="text-gray-600 mb-4">Varanasi, Ayodhya, Haridwar, Agra et le visa, chacun dans son propre guide.</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {frMuClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={frMuClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "en-NZ" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">India travel guides for New Zealanders</h2>
                <p className="text-gray-600 mb-4">Visa, the Golden Triangle, the drive to Punjab and Rishikesh, each explained in its own guide.</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {enNzClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enNzClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "en-CA" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">India travel and taxi guides for Canadians</h2>
                <p className="text-gray-600 mb-4">NRI taxi to Punjab, airport arrivals, visa, the Golden Temple and the Golden Triangle, each explained in its own guide.</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {enCaClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enCaClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "zh-CN" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">中国游客印度出行指南</h2>
                <p className="text-gray-600 mb-4">签证、路线、出差、安全和朝圣，各有一篇详细指南。WhatsApp 在中国大陆无法直接使用，请发邮件到 <a href={MAIL} className="font-semibold text-primary hover:underline">{EMAIL}</a>。</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {zhCnClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={zhClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {body.map((s, i) => <Section key={`${s.kind}-${i}`} s={s} autoLinks={!page.inlineLinks} photo={Object.entries(SECTION_PHOTOS[page.locale] ?? {}).find(([h]) => s.heading.startsWith(h))?.[1] ?? (own?.section && s.heading.startsWith(own.section.heading) ? own.section.photo : undefined) ?? placed.get(i) ?? scenes.get(i)} />)}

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
                  <Link href="/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists" lang="en" className="flex items-start gap-2 text-gray-700 hover:text-primary">
                    <ArrowRight className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> Cabs for NRIs and Foreign Tourists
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
