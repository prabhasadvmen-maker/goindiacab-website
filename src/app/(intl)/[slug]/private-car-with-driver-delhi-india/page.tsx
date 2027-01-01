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
import { enAeClusterPages, enAeClusterHref } from "@/src/data/enAeCluster";
import { enMyClusterPages, enMyClusterHref } from "@/src/data/enMyCluster";
import { jaJpClusterPages, jaJpClusterHref } from "@/src/data/jaJpCluster";
import { enLkClusterPages, enLkClusterHref } from "@/src/data/enLkCluster";
import { enIeClusterPages, enIeClusterHref } from "@/src/data/enIeCluster";
import { zhHkClusterPages, zhHkClusterHref } from "@/src/data/zhHkCluster";
import { enHkClusterPages, enHkClusterHref } from "@/src/data/enHkCluster";
import { enZaClusterPages, enZaClusterHref } from "@/src/data/enZaCluster";
import { ptBrClusterPages, ptBrClusterHref } from "@/src/data/ptBrCluster";
import { svSeClusterPages, svSeClusterHref } from "@/src/data/svSeCluster";
import { viVnClusterPages, viVnClusterHref } from "@/src/data/viVnCluster";
import { itItClusterPages, itItClusterHref } from "@/src/data/itItCluster"
import { chClusterPages, chClusterHref } from "@/src/data/chCluster";
import { enNpClusterPages, enNpClusterHref } from "@/src/data/enNpCluster";
import { saClusterPages, saClusterHref } from "@/src/data/arSaCluster";
import { ruClusterPages, ruClusterHref } from "@/src/data/ruRuCluster";
import { thClusterPages, thClusterHref } from "@/src/data/thThCluster";
import { frFrClusterPages, frFrClusterHref } from "@/src/data/frFrCluster";
import { enNzClusterPages, enNzClusterHref } from "@/src/data/enNzCluster";
import { nlNlClusterPages, nlNlClusterHref } from "@/src/data/nlNlCluster";
import { deDeClusterPages, deDeClusterHref } from "@/src/data/deDeCluster";
import { frMuClusterPages, frMuClusterHref } from "@/src/data/frMuCluster";
import { guestPhotos, type GuestPhoto } from "@/src/data/intlPhotos";
import { GuestPhotoFigure } from "@/src/components/common/GuestPhotoFigure";
import { photosForSections } from "@/src/data/placePhotos";
import { inline } from "@/src/components/agra/AgraClusterPage";
import { ClusterTripLinks } from "@/src/components/common/ClusterTripLinks";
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
          internationalPages.map((p) => [p.hreflang ?? p.locale, absolute(p.locale)])
        ),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.fullName,
      locale: (page.hreflang ?? page.locale).replace("-", "_"),
      type: "website",
      images: photosFor(page).map((p) => ({ url: `${siteConfig.url}${p.src}`, width: p.width, height: p.height, alt: p.alt })),
    },
    other: page.lang ? { "content-language": page.hreflang ?? page.locale } : {},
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
        if (b.t === "p") return <p key={i} className="text-gray-text text-base leading-relaxed mt-4 first:mt-0">{inline(b.text, `p${i}`)}</p>;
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
        if (b.t === "h3") return <h3 key={i} className="text-[17px] font-semibold text-dark mt-7">{b.text}</h3>;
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
/** "Indien mit Fahrer:" reads well above the coloured line, but not in breadcrumbs, FAQ titles or schema. */
const plainH1 = (h1: string) => h1.replace(/\s*:$/, "");

const PAGE_PHOTOS: Record<string, { hero?: GuestPhoto & { pos?: string }; airport?: GuestPhoto; section?: { heading: string; photo: GuestPhoto } }> = {
  "ar-SA": {
    hero: { src: "/guest-photos/senior-guests-garlands-bouquet-from-driver-innova.jpg", width: 1600, height: 1200, caption: "ضيوف مع السائق أمام سيارة إنوفا كريستا", alt: "سائق بقميص أبيض يقدم باقة ورد لأربعة ضيوف أمام تاكسي إنوفا كريستا أبيض في موقف سيارات" },
  },
  "ru-RU": {
    hero: { src: "/guest-photos/family-group-with-force-urbania-at-highway-dhaba.jpg", width: 1400, height: 946, caption: "Группа путешественников у микроавтобуса на трассе", alt: "Семь путешественников стоят перед белым микроавтобусом Force Urbania у придорожного кафе в Индии" },
  },
  "en-NP": {
    hero: { src: "/guest-photos/family-welcomed-with-marigold-garlands-tempo-traveller.jpg", width: 1600, height: 900, caption: "Families travelling together in one minibus", alt: "Six adults and three children in marigold garlands with a host in front of a tourist minibus" },
  },
  "id-ID": {
    hero: { src: "/guest-photos/family-with-white-innova-crysta-in-pine-forest.jpg", width: 1600, height: 1200, caption: "Keluarga bersama Innova Crysta di hutan pinus India", alt: "Tiga orang dewasa dan seorang anak kecil di depan Toyota Innova Crysta putih di hutan pinus" },
  },
  "th-TH": {
    hero: { src: "/uae/student-group-namaste-taj-mahal-agra.webp", width: 1400, height: 1000, caption: "กรุ๊ปนักเดินทางพนมมือหน้าทัชมาฮาล", alt: "กรุ๊ปนักเดินทางราวยี่สิบคนพนมมือทักทายบนลานหินหน้าทัชมาฮาล เมืองอักรา" },
  },
  "de-CH": {
    hero: { src: "/uae/travellers-palace-pavilion-hills.webp", width: 1400, height: 1000, caption: "Reisende in einem Palastpavillon", alt: "Fünf Reisende stehen in einem hellen Pavillon mit verzierten Bögen, dahinter trockene Hügel" },
  },
  "de-DE": {
    hero: { src: "/de/gaeste-goindiacab-schild-parkhaus.webp", width: 962, height: 962, caption: "Gäste neben ihrem Auto in Delhi", alt: "Junge Frau mit GoIndiaCab-Schild und älterer Mann mit blauem Schal neben einem weißen Auto im Parkhaus" },
  },
  "fr-FR": {
    hero: { src: "/fr/voyageurs-chauffeur-innova-crysta-inde.webp", width: 1340, height: 1340, caption: "Deux voyageurs et leur chauffeur en Inde", alt: "Une femme en robe rayée et un homme en marinière avec leur chauffeur devant une Innova Crysta blanche" },
  },
  "it-IT": {
    hero: { src: "/my/tour-group-great-gate-taj-mahal-agra.webp", width: 1200, height: 900, caption: "Un gruppo alla Grande Porta del Taj Mahal", alt: "Gruppo di viaggiatori in posa davanti alla Grande Porta di arenaria rossa del Taj Mahal ad Agra" },
  },
  "es-ES": {
    hero: { src: "/fr/couple-maison-bleue-jodhpur.webp", width: 1290, height: 860, caption: "Una casa azul de Rajastán", alt: "Pareja de viajeros en los escalones de una casa pintada de azul, ella con un vestido azul largo" },
  },
  "vi-VN": {
    hero: { src: "/guest-photos/taj-mahal-agra-group-tour.jpg", width: 1200, height: 900, caption: "Đoàn khách trước đền Taj Mahal, Agra", pos: "50% 60%", alt: "Một đoàn khách đông người chụp ảnh chung trên lối đi trước đền Taj Mahal ở Agra" },
  },
  "sv-SE": {
    hero: { src: "/guest-photos/couple-with-driver-go-india-cab-innova-rear.jpg", width: 960, height: 1280, caption: "Resenärer med chaufför och taxi", pos: "50% 45%", alt: "Kvinna och man bredvid en chaufför i ljusblå skjorta bakom en vit Toyota Innova med texten Go India Cab" },
  },
  "pt-BR": {
    hero: { src: "/guest-photos/couple-with-flower-bouquet-beside-white-innova-crysta.jpg", width: 1086, height: 1310, caption: "Casal ao lado do cab na Índia", pos: "50% 28%", alt: "Homem e mulher com um buquê de flores ao lado de um cab Innova Crysta branco em um estacionamento coberto" },
  },
  "ko-KR": {
    hero: { src: "/guest-photos/guests-with-flower-bouquet-beside-toyota-innova-taxi.jpg", width: 960, height: 1280, caption: "택시 앞에서 기사와 인사하는 여행객", pos: "50% 15%", alt: "나무 그늘 아래 노란 번호판의 도요타 이노바 택시 옆에서 꽃다발을 건네받는 여행객들" },
  },
  "en-ZA": {
    hero: { src: "/guest-photos/guests-with-driver-in-white-uniform-innova-crysta.jpg", width: 1200, height: 1500, caption: "Two guests with their driver and cab", pos: "50% 45%", alt: "Woman in a striped dress and man in a striped shirt with a driver in white in front of a white Innova Crysta taxi" },
  },
  "en-IE": {
    hero: { src: "/guest-photos/go-india-cab-guests-with-backpacks-and-suitcases.jpg", width: 960, height: 960, caption: "Two guests beside their taxi", pos: "50% 5%", alt: "Woman and man with backpacks and suitcases holding a GoIndiaCab sign beside a white taxi in a car park" },
  },
  "en-LK": {
    hero: { src: "/uae/women-in-saris-taj-mahal-agra.webp", width: 1080, height: 720, caption: "Visitors in saris at the Taj Mahal, Agra", alt: "Group of women in bright pink, blue and red saris standing on the garden path in front of the Taj Mahal" },
  },
  "ja-JP": {
    hero: { src: "/jp/friends-taj-mahal-garden.webp", width: 1400, height: 1050, caption: "タージ・マハルの庭園で", alt: "青空の下、芝生の庭とタージ・マハルを背に並ぶ4人の旅行者" },
  },
  "en-MY": {
    hero: { src: "/guest-photos/taj-mahal-agra-family-and-friends-group.jpg", width: 1200, height: 900, caption: "A group of travellers at the Taj Mahal, Agra", alt: "Large group of travellers of different ages in winter clothes standing and kneeling in front of the Taj Mahal" },
  },
  "ar-AE": {
    hero: { src: "/uae/visitors-humayuns-tomb-delhi.webp", width: 1400, height: 788, caption: "Visitors at Humayun's Tomb, Delhi", alt: "Group of six visitors beside the fountain at Humayun's Tomb during a day of sightseeing in Delhi" },
  },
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
    hero: { src: "/guest-photos/delhi-airport-guests-goindiacab-sign-agra-transfer.jpg", width: 946, height: 946, caption: "Guests meeting their cab at Delhi airport", pos: "50% 20%", alt: "Four smiling women with bags holding a car-shaped GoIndiaCab sign outside Delhi airport" },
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
  "ar-SA": {
    "تأجير سيارة مع سائق": { src: "/guest-photos/guest-receiving-bouquet-from-driver-innova-crysta.jpg", width: 1080, height: 1350, caption: "ضيف مع سائقه أمام السيارة", alt: "سائق بزي أزرق يسلّم باقة زهور لضيف أمام سيارة إنوفا كريستا بلوحة صفراء" },
    "تاكسي و cab مطار دلهي": { src: "/guest-photos/family-with-rose-bouquet-airport-taxi-pickup.jpg", width: 1064, height: 1330, caption: "عائلة عند الوصول إلى المطار", alt: "ثلاثة مسافرين يحملون باقة ورد في منطقة سيارات الأجرة أمام المطار" },
    "أماكن سياحية في نيودلهي": { src: "/tour-photos/jama-masjid-delhi-lit-up-at-dusk.jpg", width: 1400, height: 697, caption: "المسجد الجامع في دلهي مساءً", alt: "المسجد الجامع في دلهي بمئذنتيه وقبابه مضاءً بعد الغروب وساحته مليئة بالناس" },
    "تاج محل الهند": { src: "/tour-photos/taj-mahal-agra-family-on-the-garden-path.jpg", width: 1400, height: 1000, caption: "عائلة في حدائق تاج محل، أغرا", alt: "عائلة من خمسة أفراد بملابس بيضاء تبتسم أمام حدائق تاج محل في أغرا" },
    "جايبور وأجمير": { src: "/tour-photos/hawa-mahal-jaipur-pink-facade.jpg", width: 1400, height: 1000, caption: "قصر الرياح في جايبور", alt: "واجهة قصر الرياح الوردية بنوافذها الصغيرة الكثيرة في مدينة جايبور" },
    "شملا ومانالي": { src: "/tour-photos/shimla-hillside-town-under-blue-sky.jpg", width: 447, height: 447, caption: "مدينة شملا على سفح الجبل", alt: "بيوت شملا الملونة على سفح جبل أخضر تحت سماء زرقاء" },
    "قروبات سياحية": { src: "/guest-photos/families-with-children-garlands-tourist-tempo-traveller.jpg", width: 1200, height: 1065, caption: "عائلات مع أطفالها أمام فان سياحي", alt: "ستة بالغين وثلاثة أطفال بأطواق الزهور أمام فان سياحي أبيض" },
  },
  "ru-RU": {
    "Такси в аэропорту Дели": { src: "/guest-photos/airport-night-pickup-toyota-guests-with-garlands.jpg", width: 1135, height: 1070, caption: "Ночная встреча в аэропорту", alt: "Двое гостей в гирляндах из бархатцев и водитель у белой Toyota с жёлтым номером ночью в аэропорту" },
    "Дели: что посмотреть": { src: "/tour-photos/humayuns-tomb-delhi-friends-by-the-fountain.jpg", width: 1400, height: 788, caption: "У гробницы Хумаюна, Дели", alt: "Шестеро туристов у фонтана перед гробницей Хумаюна в Дели в солнечный день" },
    "Такси из Дели в Агру": { src: "/tour-photos/taj-mahal-agra-reflection-across-the-yamuna.jpg", width: 1400, height: 1000, caption: "Тадж-Махал со стороны реки Ямуна", alt: "Тадж-Махал и его отражение в реке Ямуна на закате" },
    "Дели – Джайпур": { src: "/tour-photos/amber-fort-jaipur-lit-up-at-night.jpg", width: 1400, height: 788, caption: "Форт Амбер вечером, Джайпур", alt: "Освещённые стены и башни форта Амбер на холме под Джайпуром вечером" },
    "Такси в Ришикеш": { src: "/tour-photos/evening-aarti-fire-lamps-at-the-river-rishikesh.jpg", width: 719, height: 479, caption: "Вечерняя церемония у Ганги, Ришикеш", alt: "Люди поднимают горящие светильники на берегу Ганги в сумерках, вокруг стоят зрители" },
    "Гималаи на такси": { src: "/tour-photos/manali-snow-valley-with-visitors-and-mountains.jpg", width: 738, height: 414, caption: "Снежная долина под Манали", alt: "Туристы на снежном склоне среди гор и хвойного леса рядом с Манали" },
    "Групповой тур": { src: "/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", width: 960, height: 1280, caption: "Группу встречают у микроавтобуса", alt: "Группа гостей в цветочных гирляндах ночью на парковке, позади стоят микроавтобусы" },
    "Какое такси выбрать": { src: "/guest-photos/guests-with-driver-in-white-uniform-innova-crysta.jpg", width: 1200, height: 1500, caption: "Гости и водитель у Innova Crysta", alt: "Двое туристов и водитель в белой форме стоят перед Toyota Innova Crysta с жёлтым номером" },
  },
  "en-NP": {
    "Delhi Airport taxi service": { src: "/guest-photos/delhi-airport-welcome-sign-guests-with-driver.jpg", width: 960, height: 1280, caption: "Meeting guests at the airport arrivals hall", alt: "Two arriving guests with a loaded trolley receive flowers from a Go India Cab host inside the airport" },
    "Cab from Anand Vihar": { src: "/guest-photos/family-with-suitcase-snack-basket-from-driver.jpg", width: 1200, height: 1600, caption: "A family with a suitcase at a roadside pickup in Delhi", alt: "Host in a blue shirt gives a snack basket to a family of four standing with a black suitcase on a Delhi pavement" },
    "Delhi to Haridwar taxi, Rishikesh": { src: "/guest-photos/haridwar-har-ki-pauri-ghat-and-clock-tower-crowds.jpg", width: 1400, height: 1000, caption: "Har Ki Pauri ghat, Haridwar", alt: "Crowds bathing in the Ganga beside the clock tower and red bridges at Har Ki Pauri in Haridwar" },
    "Taxi to Ayodhya": { src: "/tour-photos/ayodhya-ram-temple-at-sunset.jpg", width: 547, height: 365, caption: "Ram Mandir, Ayodhya", alt: "Ram temple in Ayodhya with flower-lined steps under an orange sunset sky" },
    "Delhi to Agra taxi": { src: "/tour-photos/taj-mahal-agra-family-on-the-garden-path.jpg", width: 1400, height: 1000, caption: "A family in the Taj Mahal gardens, Agra", alt: "Family of five in white clothes smiling in front of the Taj Mahal gardens" },
    "Which cab to book": { src: "/guest-photos/guests-with-flower-bouquet-beside-toyota-innova-taxi.jpg", width: 960, height: 1280, caption: "Four guests welcomed beside their Toyota Innova taxi", alt: "Driver in white hands a bouquet to four guests beside a dark Toyota Innova taxi under trees" },
    "Is a Delhi cab safe": { src: "/guest-photos/elderly-couple-garlands-bouquet-airport-taxi-pickup.jpg", width: 770, height: 1010, caption: "Older guests with their driver", alt: "Older couple in flower garlands receive a bouquet from a driver beside a white sedan" },
  },
  "id-ID": {
    "Taksi Bandara Delhi": { src: "/my/four-guests-goindiacab-sign-delhi-airport.webp", width: 946, height: 946, caption: "Tiba di Bandara Delhi", alt: "Empat penumpang dengan koper dan papan nama GoIndiaCab melambaikan tangan di luar bandara" },
    "Taksi New Delhi ke Taj Mahal": { src: "/jp/family-taj-mahal-agra.webp", width: 1400, height: 1000, caption: "Keluarga di taman Taj Mahal, Agra", alt: "Keluarga lima orang berbaju putih tersenyum di taman dengan Taj Mahal di belakangnya" },
    "Taksi untuk wisata Muslim": { src: "/tour-photos/jama-masjid-delhi-lit-up-at-dusk.jpg", width: 1400, height: 697, caption: "Masjid Jama Delhi saat senja", alt: "Masjid Jama di Delhi dengan dua menara dan kubah yang diterangi lampu saat senja" },
    "Taksi untuk tirtayatra": { src: "/guest-photos/haridwar-ganga-aarti-priests-with-flames-at-dusk.jpg", width: 719, height: 479, caption: "Upacara Ganga Aarti di tepi Sungai Gangga", alt: "Para pendeta mengangkat pelita berapi di tepi Sungai Gangga saat senja, disaksikan umat" },
    "Melihat salju": { src: "/tour-photos/manali-snow-valley-with-visitors-and-mountains.jpg", width: 738, height: 414, caption: "Lembah bersalju di dekat Manali", alt: "Banyak pengunjung bermain di lembah bersalju dengan pegunungan biru di belakangnya" },
    "Oleh-oleh khas India": { src: "/jp/couple-indian-bazaar.webp", width: 900, height: 600, caption: "Belanja di pasar India", alt: "Dua wisatawan berdiri di gang pasar dengan deretan toko gelang dan kerajinan merah" },
    "Taksi ke Jaipur": { src: "/tour-photos/amber-fort-jaipur-guests-beside-maota-lake.jpg", width: 1400, height: 788, caption: "Benteng Amber di atas Danau Maota, Jaipur", alt: "Dua wisatawan berdiri di pagar tepi Danau Maota dengan Benteng Amber di atas bukit" },
    "Seperti apa satu hari": { src: "/toyota-innova-crysta-taxi-with-driver-and-guests.jpg", width: 1200, height: 1200, caption: "Sopir bersama dua penumpangnya", alt: "Sopir berbaju putih berdiri di antara dua penumpang di depan Toyota Innova Crysta" },
    "Memilih mobil": { src: "/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", width: 960, height: 1280, caption: "Rombongan bersama minibus Tempo Traveller", alt: "Sekitar sepuluh orang berkalung bunga berdiri di depan minibus pada malam hari" },
  },
  "th-TH": {
    "รถรับส่งสนามบินเดลี": { src: "/tempo/airport-arrival-welcome-bouquet-go-india-cab-sign.jpg", width: 1200, height: 1600, caption: "ต้อนรับที่สนามบินด้วยป้ายและช่อดอกไม้", alt: "ชายสองคนยืนในอาคารสนามบิน คนหนึ่งถือช่อดอกไม้ อีกคนถือป้าย GoIndiaCab ข้างกระเป๋าเดินทาง" },
    "ที่เที่ยวอินเดียยอดนิยม": { src: "/my/tour-group-marble-wall-taj-mahal.webp", width: 1200, height: 900, caption: "พักหน้าผนังหินอ่อนของทัชมาฮาล", alt: "กรุ๊ปนักเดินทางนั่งและยืนหน้าผนังหินอ่อนแกะสลักของทัชมาฮาล" },
    "เช่ารถตู้หรือรถเก๋ง": { src: "/tempo/family-of-seven-beside-grey-group-van-hills.jpg", width: 1600, height: 1200, caption: "ครอบครัวข้างรถตู้สำหรับกรุ๊ป", alt: "ครอบครัวเจ็ดคนรวมเด็กสองคนยืนข้างรถตู้สีเทาคันยาวริมเนินเขา" },
  },
  "de-CH": {
    "Flug Zürich": { src: "/uae/travellers-garland-welcome-with-luggage.webp", width: 1400, height: 1000, caption: "Empfang mit Blumenketten in Indien", alt: "Vier Reisende mit orangen Blumenketten und Koffern vor einem indischen Flughafen" },
    "Delhi Sehensw": { src: "/uae/visitors-humayuns-tomb-delhi.webp", width: 1400, height: 788, caption: "Am Humayun-Mausoleum in Delhi", alt: "Sechs Reisende neben einem Brunnen vor dem Humayun-Mausoleum mit weisser Kuppel" },
    "Taj Mahal und Agra": { src: "/uae/couple-taj-mahal-agra-flower-garden.webp", width: 1400, height: 1000, caption: "Zu zweit am Taj Mahal, Agra", alt: "Ein Paar hält sich an den Händen, dahinter Blumenbeete und das Taj Mahal unter Wolken" },
    "Rajasthan Reise": { src: "/uae/friends-rooftop-cafe-old-city-rajasthan.webp", width: 1230, height: 820, caption: "Dachterrasse in einer Altstadt Rajasthans", alt: "Zwei Reisende auf einer Dachterrasse zwischen gelben Sandsteinhäusern" },
    "Rishikesh": { src: "/fr/voyageuses-mur-peint-rishikesh.webp", width: 1040, height: 694, caption: "Wandbild in Rishikesh", alt: "Zwei Reisende vor einem Wandbild mit Schmetterlingen und der Aufschrift We love Rishikesh" },
    "Holi Festival": { src: "/fr/voyageurs-fete-holi-inde.webp", width: 455, height: 673, caption: "Gäste beim Holi Festival", alt: "Mann und Frau voller Farbpulver mit bunten Tongefässen auf dem Kopf" },
    "Chauffeur in Indien": { src: "/de/reisende-aus-uebersee-mit-fahrer-indien.webp", width: 768, height: 700, caption: "Gäste mit ihrem Fahrer", alt: "Frau im geblümten Kleid, Fahrer mit grüner Weste und Mann im grauen T-Shirt auf einem Parkplatz" },
    "Indien Reise mit Kindern": { src: "/uae/family-with-doormen-heritage-gate-rajasthan.webp", width: 900, height: 1199, caption: "Vor einem historischen Tor in Rajasthan", alt: "Drei Reisende zwischen zwei Türstehern mit roten Turbanen vor einem grossen Holztor" },
  },
  "de-DE": {
    "Flughafen Delhi": { src: "/de/ankunft-flughafen-delhi-gaeste-mit-goindiacab-schild.webp", width: 946, height: 946, caption: "Ankunft am Flughafen Delhi", alt: "Vier lächelnde Frauen mit Gepäck und einem GoIndiaCab-Schild vor dem Flughafen Delhi" },
    "Nordindien: Sehensw": { src: "/de/reisegruppe-hawa-mahal-jaipur.webp", width: 528, height: 580, caption: "Vor dem Hawa Mahal in Jaipur", alt: "Fünf Frauen vor der rosafarbenen Fassade des Hawa Mahal in Jaipur" },
    "Goldenes Dreieck": { src: "/de/reisende-panch-mahal-fatehpur-sikri-selfie.webp", width: 1280, height: 960, caption: "Selfie vor dem Panch Mahal, Fatehpur Sikri", alt: "Zwei junge Reisende und ihr Guide bei einem Selfie vor dem Panch Mahal in Fatehpur Sikri" },
    "Indien-Gruppenreise": { src: "/de/reisegruppe-vor-dem-agra-fort.webp", width: 1032, height: 688, caption: "Eine Gruppe vor dem Agra Fort", alt: "Reisegruppe in Sommerkleidung vor den roten Mauern des Agra Fort" },
    "Indien-Reise mit Kindern": { src: "/de/familie-amber-fort-jaipur-maota-see.webp", width: 576, height: 1280, caption: "Amber Fort am Maota-See, Jaipur", alt: "Vier Reisende am Geländer vor dem Maota-See mit dem Amber Fort im Hintergrund" },
  },
  "fr-FR": {
    "Aéroport de Delhi": { src: "/fr/voyageurs-guirlandes-valises-inde.webp", width: 1400, height: 1000, caption: "Accueil avec des guirlandes à l'aéroport", alt: "Quatre voyageurs avec des guirlandes orange et des valises rouges à la sortie d'un aéroport indien" },
    "Que voir en Inde du Nord": { src: "/fr/amies-hawa-mahal-jaipur.webp", width: 528, height: 580, caption: "Devant le Hawa Mahal, Jaipur", alt: "Cinq jeunes femmes devant la façade rose du Hawa Mahal à Jaipur" },
    "Taj Mahal : prix": { src: "/fr/voyageuse-robe-rouge-taj-mahal.webp", width: 1400, height: 933, caption: "Face au Taj Mahal, Agra", alt: "Voyageuse en robe rouge assise de dos face au Taj Mahal" },
    "Voyage organisé en Inde": { src: "/fr/voyageurs-turbans-guirlandes-rajasthan.webp", width: 1200, height: 900, caption: "Un groupe en turbans et guirlandes", alt: "Sept voyageurs portant des turbans roses et jaunes et des guirlandes orange" },
    "Varanasi et Rishikesh": { src: "/fr/groupe-barque-gange-varanasi.webp", width: 1400, height: 935, caption: "En barque sur le Gange, Varanasi", alt: "Groupe de jeunes voyageurs dans une barque en bois devant les ghats de Varanasi" },
  },
  "it-IT": {
    "Un viaggio per ogni": { src: "/uae/tour-group-hawa-mahal-jaipur.webp", width: 720, height: 480, caption: "Un gruppo davanti all'Hawa Mahal, Jaipur", alt: "Gruppo di circa quindici viaggiatori davanti alla facciata rosa dell'Hawa Mahal a Jaipur" },
    "Rajasthan: cosa vedere": { src: "/uae/visitor-with-decorated-camel-rajasthan.webp", width: 1100, height: 800, caption: "Incontro con un cammello in Rajasthan", alt: "Viaggiatore in camicia bianca sorride accanto a un cammello con finimenti colorati" },
    "Taj Mahal": { src: "/fr/voyageuse-robe-rouge-taj-mahal.webp", width: 1400, height: 933, caption: "Davanti al Taj Mahal, Agra", alt: "Viaggiatrice con i capelli rossi e un vestito rosso, seduta di spalle davanti al Taj Mahal" },
    "Delhi: cosa vedere": { src: "/uae/friends-cycle-rickshaw-old-delhi-street.webp", width: 960, height: 640, caption: "In risciò nella vecchia Delhi", alt: "Amiche sorridenti su un risciò a pedali in una strada affollata della vecchia Delhi" },
    "Aeroporto di Delhi": { src: "/fr/voyageurs-guirlandes-valises-inde.webp", width: 1400, height: 1000, caption: "Benvenuto con ghirlande e valigie", alt: "Quattro viaggiatori con ghirlande di calendula arancioni e valigie rosse" },
    "Varanasi e Rishikesh": { src: "/my/travellers-boat-ganges-varanasi.webp", width: 1400, height: 935, caption: "In barca sul Gange, Varanasi", alt: "Gruppo di viaggiatori su una barca di legno con i ghat di Varanasi alle spalle" },
    "In coppia, in famiglia": { src: "/uae/couple-shopping-indian-bazaar.webp", width: 900, height: 600, caption: "Una coppia in un bazar indiano", alt: "Coppia di viaggiatori tra bancarelle di collane e bracciali in un bazar indiano" },
  },
  "es-ES": {
    "Llegada a Delhi": { src: "/fr/voyageuses-arrivee-aeroport-delhi.webp", width: 946, height: 946, caption: "Recién llegadas al aeropuerto de Delhi", alt: "Cuatro viajeras sonrientes con maletas y un cartel de GoIndiaCab con forma de coche a la salida del aeropuerto" },
    "Qué ver en Rajastán": { src: "/jp/travellers-amber-fort-lake.webp", width: 1400, height: 788, caption: "Frente al Fuerte Amber, en Jaipur", alt: "Dos viajeras junto a una barandilla de piedra rosa, con el lago Maota y el Fuerte Amber detrás" },
    "Taj Mahal": { src: "/uae/friends-taj-mahal-gardens-agra.webp", width: 1400, height: 1050, caption: "En los jardines del Taj Mahal, Agra", alt: "Cuatro amigos sobre el césped verde con el Taj Mahal al fondo bajo un cielo azul" },
    "Benarés y Rishikesh": { src: "/fr/groupe-barque-gange-varanasi.webp", width: 1400, height: 935, caption: "En barca por el Ganges, Varanasi", alt: "Grupo numeroso de viajeros jóvenes en una barca de madera con los ghats de Varanasi detrás" },
    "Holi 2027": { src: "/fr/voyageurs-fete-holi-inde.webp", width: 455, height: 673, caption: "Viajeros en la fiesta de Holi", alt: "Hombre y mujer cubiertos de polvos de colores con vasijas roja y amarilla sobre la cabeza" },
    "Viajes a India en grupo": { src: "/fr/voyageurs-turbans-guirlandes-rajasthan.webp", width: 1200, height: 900, caption: "Un grupo con turbantes y guirnaldas", alt: "Siete viajeros con turbantes rosas y amarillos y guirnaldas naranjas en una sala decorada" },
    "Comida típica": { src: "/fr/couple-diner-restaurant-hotel-inde.webp", width: 1400, height: 1000, caption: "Cena en un hotel de India", alt: "Pareja riendo en la mesa de un restaurante de hotel con una pequeña tarta entre los dos" },
  },
  "vi-VN": {
    "Đón taxi tại sân bay": { src: "/jp/four-guests-airport-sign.webp", width: 946, height: 946, caption: "Khách vừa đến sân bay Delhi", alt: "Bốn nữ du khách cầm bảng GoIndiaCab hình ô tô và hành lý trước nhà ga sân bay" },
    "Thuê xe cho tour đoàn": { src: "/guest-photos/eight-guests-with-marigold-garlands-beside-group-van.jpg", width: 1200, height: 900, caption: "Đoàn khách bên xe Tempo Traveller", alt: "Tám người đeo vòng hoa cúc vạn thọ đứng cạnh một chiếc xe khách nhỏ màu trắng" },
    "Tam giác vàng Ấn Độ": { src: "/jp/friends-hawa-mahal-jaipur.webp", width: 528, height: 580, caption: "Cung điện Hawa Mahal, Jaipur", alt: "Năm cô gái đứng trước mặt tiền màu hồng nhiều ô cửa sổ của Hawa Mahal ở Jaipur" },
    "Taxi Varanasi": { src: "/guest-photos/varanasi-ghats-boats-on-the-ganges.jpg", width: 720, height: 479, caption: "Bến sông Hằng ở Varanasi", alt: "Thuyền và những tòa nhà cổ dọc bờ sông Hằng ở Varanasi trong ánh nắng vàng" },
    "Taxi tham quan Delhi": { src: "/jp/friends-humayun-tomb.webp", width: 1400, height: 788, caption: "Lăng Humayun, Delhi", alt: "Sáu du khách bên đài phun nước trước lăng Humayun ở Delhi" },
  },
  "sv-SE": {
    "Flyg till Delhi": { src: "/guest-photos/overseas-couple-red-bouquet-international-arrivals.jpg", width: 1086, height: 1448, caption: "Mottagning i ankomsthallen", alt: "Två resenärer med blombukett och väskor på en vagn tillsammans med två indiska värdar i flygplatsens ankomsthall" },
    "Taj Mahal biljett": { src: "/guest-photos/agra-taj-mahal-guest-by-reflecting-pool.webp", width: 1920, height: 1440, caption: "Vid bassängen framför Taj Mahal", alt: "Kvinna med solglasögon och vit sjal på en marmorbänk framför Taj Mahal i Agra" },
    "Jaipur: den rosa": { src: "/tour-photos/hawa-mahal-jaipur-pink-facade.jpg", width: 1400, height: 1000, caption: "Hawa Mahal i Jaipur", alt: "Den rosa fasaden på Hawa Mahal i Jaipur med hundratals små fönster" },
    "Delhi sevärdheter": { src: "/tour-photos/delhi-cycle-rickshaw-two-travellers-under-trees.jpg", width: 1400, height: 1050, caption: "Cykelriksha i Delhi", alt: "Två kvinnor sitter leende i en röd cykelriksha på en trädkantad gata i Delhi" },
    "Yogaresa till": { src: "/tour-photos/evening-aarti-fire-lamps-at-the-river-rishikesh.jpg", width: 719, height: 479, caption: "Kvällsceremoni vid floden i Rishikesh", alt: "Människor håller upp brinnande lampor vid Ganges strand i skymningen i Rishikesh" },
    "Varanasi och": { src: "/tour-photos/varanasi-ghats-at-sunset-from-the-ganga.jpg", width: 1310, height: 874, caption: "Floden och trapporna i Varanasi", alt: "Båtar på Ganges och tempel längs stranden i Varanasi i orange kvällsljus" },
  },
  "pt-BR": {
    "Cab no aeroporto": { src: "/guest-photos/delhi-airport-welcome-guest-with-flowers-and-sign.jpg", width: 960, height: 1280, caption: "Recepção no aeroporto de Délhi", alt: "Motorista com flores e viajante segurando a placa da GoIndiaCab no aeroporto de Délhi" },
    "Taj Mahal: cab": { src: "/tour-photos/taj-mahal-agra-reflection-across-the-yamuna.jpg", width: 1400, height: 1000, caption: "Taj Mahal visto do outro lado do rio Yamuna", alt: "Taj Mahal e seu reflexo no rio Yamuna com o céu do fim da tarde" },
    "Rio Ganges": { src: "/tour-photos/varanasi-guests-on-a-boat-on-the-ganga.jpg", width: 1400, height: 934, caption: "Passeio de barco no Rio Ganges, Varanasi", alt: "Grupo de jovens viajantes em um barco no Rio Ganges com os prédios de Varanasi ao fundo" },
    "Rishikesh: cab": { src: "/guest-photos/rishikesh-laxman-jhula-bridge-over-the-ganga.jpg", width: 1250, height: 834, caption: "Ponte sobre o Ganges em Rishikesh", alt: "Ponte suspensa sobre o Rio Ganges verde em Rishikesh, com templos e montanhas ao fundo" },
    "Vrindavan e Mathura": { src: "/vrindavan-prem-mandir-at-sunset.jpg", width: 547, height: 365, caption: "Templo Prem Mandir em Vrindavan", alt: "Templo de mármore Prem Mandir em Vrindavan ao pôr do sol" },
    "Jaipur e Rajast": { src: "/tour-photos/amber-fort-jaipur-guests-golden-hour.jpg", width: 1100, height: 800, caption: "Duas viajantes no Forte Amber, Jaipur", alt: "Duas mulheres de óculos escuros com o Forte Amber ao fundo em Jaipur" },
    "Viagem em grupo": { src: "/guest-photos/family-group-with-force-urbania-at-highway-dhaba.jpg", width: 1400, height: 946, caption: "Grupo ao lado da van em uma parada na estrada", alt: "Sete viajantes em pé ao lado de uma van branca em uma parada de estrada na Índia" },
    "Himalaia: cab": { src: "/tour-photos/manali-snow-valley-with-visitors-and-mountains.jpg", width: 738, height: 414, caption: "Neve e montanhas perto de Manali", alt: "Visitantes em um vale coberto de neve com montanhas ao fundo perto de Manali" },
    "Nova Délhi: cab": { src: "/tour-photos/lotus-temple-delhi-couple-in-the-grounds.jpg", width: 1400, height: 1050, caption: "Casal no Templo de Lótus, Délhi", alt: "Casal de óculos escuros nos jardins com o Templo de Lótus branco ao fundo em Délhi" },
  },
  "ko-KR": {
    "델리 공항 택시": { src: "/guest-photos/three-guests-with-rose-bouquet-at-airport-night-pickup.jpg", width: 1200, height: 1600, caption: "밤에 도착한 여행객 공항 픽업", alt: "불이 켜진 공항 승차장에서 장미 꽃다발을 들고 서 있는 여행객 세 명" },
    "타지마할 택시 투어": { src: "/tour-photos/taj-mahal-agra-four-friends-on-the-lawn.jpg", width: 1400, height: 1050, caption: "아그라 타지마할 정원에서", alt: "푸른 잔디와 타지마할을 배경으로 나란히 선 여행객 네 명" },
    "바라나시와 갠지스강": { src: "/guest-photos/varanasi-ghats-boats-on-the-ganges.jpg", width: 720, height: 479, caption: "바라나시 가트와 갠지스강의 배", alt: "노을빛 하늘 아래 갠지스강 가트에 늘어선 배와 옛 건물들" },
    "인도 단체여행 미니버스": { src: "/guest-photos/eight-guests-with-marigold-garlands-beside-group-van.jpg", width: 1200, height: 900, caption: "단체 승합차 앞의 여행객", alt: "금잔화 꽃목걸이를 걸고 흰색 승합차 앞에 나란히 선 여덟 명" },
    "자이푸르와 라자스탄": { src: "/tour-photos/amber-fort-jaipur-two-travellers-by-maota-lake.jpg", width: 1400, height: 788, caption: "자이푸르 암베르 성과 마오타 호수", alt: "호수 난간에 기대어 선 여성 두 명과 언덕 위의 암베르 성" },
    "델리 여행 하루": { src: "/tour-photos/humayuns-tomb-delhi-friends-by-the-fountain.jpg", width: 1400, height: 788, caption: "델리 후마윤 묘", alt: "연못 옆에 선 여행객 여섯 명과 붉은 사암으로 지은 후마윤 묘" },
  },
  "en-HK": {
    "Taj Mahal by cab": { src: "/tour-photos/taj-mahal-agra-reflection-across-the-yamuna.jpg", width: 1400, height: 1000, caption: "The Taj Mahal from across the river, Agra", alt: "White marble Taj Mahal reflected in the Yamuna river in Agra" },
    "Jaipur and Rajasthan": { src: "/tour-photos/jal-mahal-jaipur-man-sagar-lake.jpg", width: 1400, height: 931, caption: "Jal Mahal, the water palace in Jaipur", alt: "Golden sandstone Jal Mahal palace standing in Man Sagar Lake with hills behind it in Jaipur" },
    "Varanasi and the Ganges": { src: "/tour-photos/varanasi-guests-on-a-boat-on-the-ganga.jpg", width: 1400, height: 934, caption: "On the Ganges in Varanasi", alt: "Travellers in a boat on the Ganges River in Varanasi" },
    "Rishikesh yoga": { src: "/guest-photos/rishikesh-laxman-jhula-bridge-over-the-ganga.jpg", width: 1250, height: 834, caption: "The upper Ganges at Rishikesh", alt: "Long footbridge over the green Ganges with temples and forested hills at Rishikesh" },
    "India group tour": { src: "/guest-photos/golden-triangle-group-van-sunset-private-driver.jpg", width: 1280, height: 960, caption: "A Tempo Traveller for group tours", alt: "White Tempo Traveller minibus with a yellow number plate parked at sunset" },
    "Delhi sightseeing": { src: "/guest-photos/india-gate-delhi-international-guests.jpg", width: 1200, height: 900, caption: "A small group at India Gate, New Delhi", alt: "Seven travellers standing on the avenue in front of India Gate in New Delhi" },
  },
  "en-ZA": {
    "Delhi airport taxi": { src: "/guest-photos/nri-family-welcome-delhi-t3.jpg", width: 1000, height: 1333, caption: "Guests arriving at Delhi airport", alt: "Four travellers with marigold garlands and suitcases in the arrivals hall at Delhi airport" },
    "Taj Mahal by taxi": { src: "/guest-photos/taj-mahal-agra-guests-in-sarees-namaste.jpg", width: 1200, height: 900, caption: "A group at the Taj Mahal, Agra", alt: "Large group of women in bright saris standing in a row in front of the Taj Mahal" },
    "Golden Triangle India": { src: "/tour-photos/hawa-mahal-jaipur-pink-facade.jpg", width: 1400, height: 1000, caption: "Hawa Mahal in Jaipur", alt: "Pink sandstone front of Hawa Mahal in Jaipur with its many small windows" },
    "Varanasi, Ayodhya": { src: "/guest-photos/varanasi-ganga-aarti-priests-with-brass-lamps.jpg", width: 1100, height: 800, caption: "Evening Ganga Aarti in Varanasi", alt: "Priests lifting tall brass lamps with flames during the evening Ganga Aarti in Varanasi" },
    "Haridwar, Rishikesh": { src: "/tour-photos/har-ki-pauri-haridwar-clock-tower-by-day.jpg", width: 1400, height: 1000, caption: "Har Ki Pauri in Haridwar", alt: "Large crowds of pilgrims, a bridge and the clock tower beside the Ganges at Har Ki Pauri in Haridwar" },
    "India group tours": { src: "/guest-photos/tour-group-with-garlands-beside-white-van.jpg", width: 1400, height: 1050, caption: "A group with their minibus and garlands", alt: "Eight travellers wearing marigold garlands in front of a white Tempo Traveller minibus" },
    "Cab hire in Delhi": { src: "/tour-photos/old-delhi-cycle-rickshaw-ride-guests.jpg", width: 1400, height: 1050, caption: "A cycle rickshaw ride where cars cannot go", alt: "Two women riding in a red cycle rickshaw on a street with trees and a parking sign" },
  },
  "en-IE": {
    "Dublin to Delhi flights": { src: "/ie/airport-welcome-sign-flowers.webp", width: 1200, height: 1600, caption: "Flowers and a name sign at the airport", alt: "Driver with a bouquet standing beside a guest with a suitcase and a GoIndiaCab sign in the airport hall" },
    "Delhi to Jaipur taxi": { src: "/guest-photos/amber-fort-jaipur-guests-with-go-india-cab-driver.jpg", width: 720, height: 960, caption: "Below Amber Fort, Jaipur", alt: "Man in a striped shirt beside another man holding a baby, with Amber Fort on the hill behind them in Jaipur" },
    "Rishikesh, Shimla": { src: "/guest-photos/rishikesh-laxman-jhula-bridge-over-the-ganga.jpg", width: 1250, height: 834, caption: "Footbridge over the Ganges in Rishikesh", alt: "Green Ganges river with a long footbridge, riverside temples and forested hills at Rishikesh" },
    "Travelling with a driver": { src: "/tour-photos/amber-fort-jaipur-guests-golden-hour.jpg", width: 1100, height: 800, caption: "Two travellers in front of Amber Fort", alt: "Two women in sunglasses smiling in front of the long walls of Amber Fort near Jaipur" },
  },
  "en-LK": {
    "Colombo to Delhi": { src: "/uae/travellers-garland-welcome-with-luggage.webp", width: 1400, height: 1000, caption: "Garlands after landing in India", alt: "Four travellers with marigold garlands and suitcases standing outside an Indian airport terminal" },
    "Varanasi and Sarnath": { src: "/uae/travellers-group-boat-ride-river-ghats.webp", width: 1400, height: 934, caption: "On the Ganga at Varanasi", alt: "Large group of young travellers smiling in a wooden boat with the ghats of Varanasi behind them" },
    "Travelling as a temple": { src: "/uae/student-group-namaste-taj-mahal-agra.webp", width: 1400, height: 1000, caption: "A large group travelling together", alt: "Large tour group with hands joined in greeting on the terrace in front of the Taj Mahal" },
    "Delhi trip": { src: "/my/couple-colourful-indian-market.webp", width: 900, height: 600, caption: "Browsing an Indian market", alt: "Smiling man and woman in a bazaar lane lined with bangles, beads and souvenirs" },
    "Practical tips for Sri Lankans": { src: "/my/four-guests-suitcases-beside-car-delhi.webp", width: 960, height: 1200, caption: "Bags packed, ready to go", alt: "Four guests with suitcases giving a thumbs up beside a white car under a clear blue sky" },
  },
  "ja-JP": {
    "インドでの移動は": { src: "/jp/guests-guide-car-park.webp", width: 768, height: 1024, caption: "ガイドと待ち合わせた旅行者", alt: "木の茂る駐車場で、ガイドをはさんで立つ女性と男性の旅行者、後ろに白い車" },
    "デリー空港到着時の流れ": { src: "/jp/night-arrival-garlands.webp", width: 1400, height: 1000, caption: "夜の到着を花輪でお出迎え", alt: "明かりのともる夜の駐車場で、オレンジ色の花輪をかけて立つ4人の旅行者" },
    "運転手さんと過ごす": { src: "/jp/family-garlands-car.webp", width: 788, height: 1400, caption: "車のそばで出発前の一枚", alt: "晴れた空の下、黄色い花輪をかけて白い車の横に立つ4人の旅行者" },
    "食事と体調管理": { src: "/jp/visitors-gurudwara-kitchen.webp", width: 1400, height: 933, caption: "シク教寺院の台所を見学", alt: "頭を布で覆った男女が、大きな鉄板と働く人たちの並ぶ寺院の台所に立つ様子" },
  },
  "en-MY": {
    "Travelling around North India": { src: "/my/couple-ramp-agra-fort.webp", width: 1400, height: 1050, caption: "On the ramp of Agra Fort", alt: "Young couple in light clothes leaning on the wall of the red sandstone ramp at Agra Fort under a blue sky" },
    "Delhi Airport pickup": { src: "/my/four-guests-goindiacab-sign-delhi-airport.webp", width: 946, height: 946, caption: "Four guests with our sign at Delhi Airport", alt: "Four smiling women with bags holding a GoIndiaCab sign shaped like a car in front of a glass airport building" },
    "Popular destinations": { src: "/my/five-friends-hawa-mahal-jaipur.webp", width: 528, height: 580, caption: "Five friends in front of Hawa Mahal, Jaipur", alt: "Five young women standing side by side before the pink honeycomb facade of Hawa Mahal in Jaipur" },
    "Muslim-friendly travel tips": { src: "/my/travellers-salim-chishti-tomb-fatehpur-sikri.webp", width: 1024, height: 768, caption: "Beside the tomb of Salim Chishti in Fatehpur Sikri", alt: "Seven people standing on red sandstone paving with the white marble tomb of Salim Chishti behind them in Fatehpur Sikri" },
    "Safety and comfort": { src: "/my/two-guests-driver-innova-crysta.webp", width: 1340, height: 1340, caption: "Guests with their driver and an Innova Crysta", alt: "Woman in a striped dress and man in a striped shirt on either side of a driver in white, in front of a white Innova Crysta" },
  },
  "ar-AE": {
    "Taj Mahal tour": { src: "/uae/friends-taj-mahal-gardens-agra.webp", width: 1400, height: 1050, caption: "Friends in the Taj Mahal gardens, Agra", alt: "Four friends in the gardens of the Taj Mahal in Agra on a day trip from Delhi" },
    "Delhi Agra tour": { src: "/uae/couple-agra-fort-entrance.webp", width: 1400, height: 1050, caption: "At the entrance to Agra Fort", alt: "Couple on the ramp in front of the red sandstone walls of Agra Fort" },
    "A weekend India trip": { src: "/uae/travellers-on-bench-taj-mahal-agra.webp", width: 961, height: 1264, caption: "A short stop at the Taj Mahal, Agra", alt: "Four people sitting on a bench with the Taj Mahal behind them in Agra" },
    "Delhi to Jaipur": { src: "/uae/travellers-amber-fort-maota-lake-jaipur.webp", width: 1400, height: 788, caption: "Amber Fort above Maota Lake, Jaipur", alt: "Two travellers beside Maota Lake with Amber Fort on the hill behind them near Jaipur" },
    "Places to visit in Delhi": { src: "/uae/cycle-rickshaw-ride-old-bazaar.webp", width: 1400, height: 1050, caption: "A cycle rickshaw ride in a busy bazaar", alt: "Two travellers sitting in a red cycle rickshaw on a busy bazaar street in India" },
  },
  "en-SG": {
    "Short trips": { src: "/guest-photos/guests-with-guide-at-car-park-india.jpg", width: 768, height: 1024, caption: "Guests beside their car in India", alt: "Two guests with their guide next to a white car – car with driver in Delhi for Singapore travellers" },
    "Long-weekend ideas": { src: "/guest-photos/hawa-mahal-jaipur-guests-golden-triangle-car-tour.jpg", width: 528, height: 580, caption: "Guests at the Hawa Mahal, Jaipur", alt: "Group of guests in front of the Hawa Mahal in Jaipur on a weekend trip from Delhi by car" },
  },
};

// Pages that show only their hand-picked photos; no automatic ones are added.
const OWN_PHOTOS_ONLY = new Set(["de-DE", "de-CH", "fr-FR", "ar-AE", "en-MY", "ja-JP", "en-LK", "es-ES", "it-IT", "th-TH", "id-ID", "en-NP", "ru-RU", "ar-SA", "en-IE", "en-ZA", "sv-SE", "vi-VN", "ko-KR", "pt-BR", "en-HK"]);

const photosFor = (page: { locale: string; lang?: string; h1: string }) => {
  if (OWN_PHOTOS_ONLY.has(page.locale)) return [PAGE_PHOTOS[page.locale]?.hero, ...Object.values(SECTION_PHOTOS[page.locale] ?? {})].filter((x): x is GuestPhoto => Boolean(x));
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
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{s.heading}</h2>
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
  const heroPhoto: GuestPhoto & { pos?: string } = own?.hero ?? photos[1];
  const ownOnly = OWN_PHOTOS_ONLY.has(page.locale);
  const placed = ownOnly ? new Map<number, GuestPhoto>() : placePhotos(body, own?.hero ? photos : [photos[0], undefined as unknown as GuestPhoto, photos[2]]);
  // Destination photos go beside the other sections; tables need the full width, so those are skipped.
  const free = body.map((s, at) => ({ at, s })).filter(({ s, at }) => !placed.has(at) && !s.blocks.some((b) => b.t === "table"));
  const scenes = ownOnly ? new Map<number, GuestPhoto>() : photosForSections(
    free.map(({ at, s }) => ({ at, text: JSON.stringify(s) })),
    internationalPages.findIndex((p) => p.locale === page.locale), page.lang || "en", page.h1,
  );

  const title = page.metaTitle || `${page.h1} | GoIndiaCab`;
  const description = page.metaDescription || `Safe, reliable cab service in India for ${page.short} travellers.`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: plainH1(page.h1),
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
    inLanguage: page.hreflang ?? page.locale,
    isPartOf: { "@type": "WebSite", name: siteConfig.fullName, url: siteConfig.url },
    about: { "@type": "Service", name: plainH1(page.h1) },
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
  const formText = enquiryText(page.locale === "pt-BR" ? "pt-BR" : page.lang);
  const FACTS: [string, string][] = [
    ["Google rating", "4.9, 500+ reviews"],
    ["Booking advance", "15% to confirm"],
    ["Cars", "Sedan, Ertiga, Innova Crysta, Tempo Traveller"],
    ["Quote", "Written, on WhatsApp"],
  ];
  return (
    <div className={`bg-white min-h-screen${page.lang === "ko" ? " break-keep" : ""}`} lang={page.lang || "en"} dir={page.dir || "ltr"}>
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
              { label: plainH1(page.h1) },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className={`${["th-TH", "id-ID", "en-NP", "ru-RU", "en-IE", "en-ZA", "sv-SE", "vi-VN", "ko-KR", "pt-BR", "en-HK"].includes(page.locale) ? "text-[22px]" : "text-2xl"} sm:text-3xl ${["ko-KR", "pt-BR", "en-HK"].includes(page.locale) ? "" : "lg:text-4xl "}font-semibold text-gray-900 leading-tight${ownOnly ? " text-balance" : ""}`}>
                {page.h1}
                {page.h1Tagline && (page.h1Stacked
                  ? <> <span className="block text-primary">{page.h1Tagline}</span></>
                  : <> – <span className="text-primary">{page.h1Tagline}</span></>)}
              </h1>
              <p className="text-gray-600 text-base sm:text-base leading-relaxed">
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
                  <Phone className="w-4 h-4" aria-hidden="true" /> <bdi dir="ltr">{siteConfig.phone.booking1}</bdi>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative w-full aspect-[3/2] rounded-2xl overflow-hidden border border-gray-200 bg-gray-100">
              <Image src={heroPhoto.src} alt={heroPhoto.alt} title={heroPhoto.caption} fill priority unoptimized sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" style={{ objectPosition: heroPhoto.pos ?? (heroPhoto.height > heroPhoto.width ? "50% 35%" : "50% 40%") }} />
            </div>
          </div>
          {isEn && (
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
              {FACTS.map(([k, v]) => (
                <div key={k} className="rounded-xl border border-primary-100 bg-primary-50 px-4 py-3">
                  <dt className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{k}</dt>
                  <dd className="text-sm sm:text-base font-semibold text-gray-900 mt-0.5">{v}</dd>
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
                <h2 className="text-xl font-semibold text-gray-900 mb-2">India travel guides for Singapore travellers</h2>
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
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Taxi and tour guides for UK travellers</h2>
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
                <h2 className="text-xl font-semibold text-gray-900 mb-2">India travel guides for Australians</h2>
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
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Reisgidsen voor Nederlanders</h2>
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
            {page.locale === "de-DE" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Reiseratgeber für Reisende aus Deutschland</h2>
                <p className="text-gray-600 mb-4">Route, Kosten und Reisezeit ausführlich erklärt.</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {deDeClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={deDeClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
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
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Guides pour les voyageurs mauriciens</h2>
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
            {page.locale === "ar-AE" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">India travel guides for UAE residents</h2>
                <p className="text-gray-600 mb-4">Each guide answers one question about your India trip in detail.</p>
                <ul className={`grid grid-cols-1 gap-3 ${enAeClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {enAeClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enAeClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "en-MY" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">India travel guides for Malaysians</h2>
                <p className="text-gray-600 mb-4">Visa, Taj Mahal, Golden Triangle, Delhi, temple yatra and the hills: one detailed guide for each.</p>
                <ul className={`grid grid-cols-1 gap-3 ${enMyClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {enMyClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enMyClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "en-NP" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Delhi taxi routes and fares for Nepal travellers</h2>
                <p className="text-gray-600 mb-4">Border roads, group tours, pilgrimages, hospitals and Agra: one page for each, with 2027 cab fares in NPR.</p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {enNpClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enNpClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "ru-RU" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Такси из Дели: подробные страницы для туристов из России</h2>
                <p className="text-gray-600 mb-4">Цены 2027 года, порядок встречи и советы по каждому маршруту.</p>
                <ul className={`grid grid-cols-1 gap-3 ${ruClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {ruClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={ruClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "ar-SA" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">رحلات بالـ cab من دلهي: صفحات مفصلة للمسافرين من السعودية</h2>
                <p className="text-gray-600 mb-4">أسعار 2027 بالريال ونصائح لكل رحلة في صفحة مستقلة.</p>
                <ul className={`grid grid-cols-1 gap-3 ${saClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  <li>
                    <Link href="/en-sa/delhi-airport-to-punjab-lucknow-taxi" className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                      <span dir="ltr" className="block font-semibold text-primary text-start">Delhi Airport to Punjab and Lucknow taxi</span>
                      <span className="block text-sm text-gray-600 mt-1">بالإنجليزية: أسعار الـ cab بالريال للمقيمين الهنود العائدين إلى بلدهم</span>
                    </Link>
                  </li>
                  {saClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={saClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "en-LK" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">India travel guides for Sri Lankans</h2>
                <p className="text-gray-600 mb-4">Dambadiva, visa, Delhi, the Taj Mahal, the hills and your budget: one detailed guide for each.</p>
                <ul className={`grid grid-cols-1 gap-3 ${enLkClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {enLkClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enLkClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "en-IE" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">India travel guides for Irish visitors</h2>
                <p className="text-gray-600 mb-4">Detailed help with your visa and the drive from Delhi airport.</p>
                <ul className={`grid grid-cols-1 gap-3 ${enIeClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {enIeClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enIeClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "pt-BR" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Páginas de cab na Índia para brasileiros</h2>
                <p className="text-gray-600 mb-4">Taj Mahal, Jaipur, Rio Ganges, yoga, Krishna, grupos, visto e roteiros com preço: uma página completa para cada assunto.</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ptBrClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={ptBrClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "en-HK" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">India cab guides for Hong Kong travellers</h2>
                <p className="text-gray-600 mb-4">India visa and the Consulate, Delhi airport cab, Taj Mahal tour and Rajasthan trip: one detailed page for each, with fares in HK$.</p>
                <ul className={`grid grid-cols-1 gap-3 ${enHkClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {enHkClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enHkClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div lang="zh-HK">
                  <h3 className="text-base font-semibold text-gray-900 mt-6 mb-3">中文版印度 Cab 指南（繁體）</h3>
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {zhHkClusterPages.map((g) => (
                      <li key={g.slug}>
                        <Link href={zhHkClusterHref(g.slug)} hrefLang="zh-HK" className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                          <span className="block font-semibold text-primary">{g.navTitle}</span>
                          <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
            {page.locale === "en-ZA" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">India taxi guides for South African travellers</h2>
                <p className="text-gray-600 mb-4">Visa, Delhi airport taxi, India tours, Taj Mahal, Golden Triangle, Rajasthan, Varanasi and Ayodhya, Vrindavan to Rishikesh, and a minibus for your group: one detailed page for each.</p>
                <ul className={`grid grid-cols-1 gap-3 ${enZaClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {enZaClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={enZaClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "sv-SE" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Reseguider om Indien för svenskar</h2>
                <p className="text-gray-600 mb-4">Läs mer inför resan: visum, taxi från Delhi flygplats, Taj Mahal, gyllene triangeln, Rajasthan, Rishikesh och yoga, väder månad för månad och minibuss för grupper.</p>
                <ul className={`grid grid-cols-1 gap-3 ${svSeClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {svSeClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={svSeClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "vi-VN" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Các trang taxi và du lịch Ấn Độ cho người Việt</h2>
                <p className="text-gray-600 mb-4">Chọn tuyến taxi của bạn: Taj Mahal, Tam giác vàng, sân bay Delhi, Varanasi, hành hương tứ động tâm, Ladakh và Kashmir. Có thêm trang về xe cho tour đoàn, thời tiết từng tháng và visa.</p>
                <ul className={`grid grid-cols-1 gap-3 ${viVnClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {viVnClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={viVnClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "ja-JP" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">日本の方のためのインド旅行ガイド</h2>
                <p className="text-gray-600 mb-4">出張、タージ・マハル、仏跡、ビザ、デリー、ジャイプール、費用と治安。テーマごとに一冊ずつまとめました。</p>
                <ul className={`grid grid-cols-1 gap-3 ${jaJpClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {jaJpClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={jaJpClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "th-TH" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">แท็กซี่จากเดลี ปี 2570: เส้นทาง ราคา และวิธีเตรียมตัว</h2>
                <p className="text-gray-600 mb-4">อ่านแยกตามเรื่องที่คุณกำลังวางแผน ทุกหน้ามีตารางราคารถเป็นเงินบาท</p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {thClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={thClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "de-CH" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Indien Ratgeber: Visum, Wetter, Rundreise und Gruppen</h2>
                <p className="text-gray-600 mb-4">Vier ausführliche Beiträge für Gäste aus der Schweiz, mit Preisen in Franken.</p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {chClusterPages.de.map((g) => (
                    <li key={g.slug}>
                      <Link href={chClusterHref("de", g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "fr-CH" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Guides pour l'Inde : visa et circuit en Inde du Nord</h2>
                <p className="text-gray-600 mb-4">Deux guides détaillés pour les voyageurs de Suisse romande, avec les prix en francs.</p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {chClusterPages.fr.map((g) => (
                    <li key={g.slug}>
                      <Link href={chClusterHref("fr", g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "it-IT" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Guide per il viaggio in India</h2>
                <p className="text-gray-600 mb-4">Viaggi di gruppo, Triangolo d'Oro, Rajasthan, India del Nord, Delhi, Varanasi, periodo migliore e visto: ogni guida approfondisce un argomento.</p>
                <ul className={`grid grid-cols-1 gap-3 ${itItClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {itItClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={itItClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                        <span className="block font-semibold text-primary">{g.navTitle}</span>
                        <span className="block text-sm text-gray-600 mt-1">{g.navNote}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {page.locale === "fr-FR" && (
              <section className="mb-12 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Nos guides pour votre voyage en Inde</h2>
                <p className="text-gray-600 mb-4">Circuits, saison, budget et visa : chaque guide traite un sujet en détail.</p>
                <ul className={`grid grid-cols-1 gap-3 ${frFrClusterPages.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {frFrClusterPages.map((g) => (
                    <li key={g.slug}>
                      <Link href={frFrClusterHref(g.slug)} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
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
                <h2 className="text-xl font-semibold text-gray-900 mb-2">India travel guides for New Zealanders</h2>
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
                <h2 className="text-xl font-semibold text-gray-900 mb-2">India travel and taxi guides for Canadians</h2>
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
                <h2 className="text-xl font-semibold text-gray-900 mb-2">中国游客印度出行指南</h2>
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

            <ClusterTripLinks path={internationalHref(page.locale)} />

            {/* Golden Triangle cluster: heading and intro in the page language, links to the English pages */}
            <div className="mb-12"><GoldenTriangleIntlLinks locale={page.locale} lang={page.lang} /></div>

            {!page.inlineLinks && page.secondaryKeywords && page.secondaryKeywords.length > 0 && (
              <section className="mb-12 rounded-2xl bg-gray-light border border-border p-6">
                <h2 className="text-lg font-semibold text-dark mb-3">Related Services</h2>
                <div className="flex flex-wrap gap-2">
                  {page.secondaryKeywords.map((kw) => (
                    <span key={kw} className="rounded-full bg-white border border-border px-3.5 py-1.5 text-sm text-dark">{kw}</span>
                  ))}
                </div>
              </section>
            )}

            {!page.inlineLinks && (
              <section className="mb-12 rounded-2xl bg-gray-light border border-border p-6 md:p-8">
                <h2 className="text-lg md:text-xl font-semibold text-dark mb-4">{ui.moreWays}</h2>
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
              <h2 className="text-xl font-semibold text-gray-900 text-center">{bookSection?.heading || "Book Your Cab in India Today"}</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto text-center">
                {bookText && bookText.t === "p"
                  ? bookText.text
                  : "Book your private car with driver online, or talk to our team any time of day or night."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href="#top" className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">{ui.searchBook}</a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> <bdi dir="ltr">{siteConfig.phone.booking1}</bdi>
                </a>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">
                {siteConfig.fullName} · {siteConfig.url.replace(/^https?:\/\//, "")} · {siteConfig.email} · WZ-69, First Floor, Todapur Periphery Rd, Todapur, New Delhi 110012
              </p>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div id="book" className="rounded-2xl border border-primary-100 bg-primary-50 p-6 scroll-mt-24">
              <p className="text-base font-semibold text-gray-900">{formText.title}</p>
              <p className="text-sm text-gray-600 mt-1 mb-4">{formText.sub}</p>
              <GoldenTriangleEnquiry trip="Custom plan" topic={`${page.short} travellers`} lang={page.locale === "pt-BR" ? "pt-BR" : page.lang} />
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

      <FAQSection faqs={page.faqs.map((f) => ({ question: f.question, answer: f.answer }))} title={`${ui.faqTitle} – ${plainH1(page.h1)}`} />

      <section className="bg-gray-light border-t border-border py-10">
        <Container>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-lg font-semibold text-dark flex items-center gap-2 mb-4">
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


