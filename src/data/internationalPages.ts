// AUTO-GENERATED from the "Go Cab India" content document (one entry per country).
// Each country is served at /<locale>/private-car-with-driver-delhi-india, e.g. /en-us/private-car-with-driver-delhi-india.

export type CityItem = { name: string; note: string };
export type PageBlock =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "cities"; items: CityItem[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][]; caption?: string };
export type SectionKind = "intro" | "why" | "airport" | "city" | "outstation" | "corporate" | "book" | "other";
export type PageSection = { kind: SectionKind; heading: string; blocks: PageBlock[] };

export interface InternationalPage {
  locale: string;
  code: string;
  country: string;
  short: string;
  flag: string;
  h1: string;
  h1Tagline: string;
  /** Tagline on its own coloured line that continues the H1 (no dash). */
  h1Stacked?: boolean;
  metaTitle: string;
  metaDescription: string;
  metaDescriptionShort: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  sections: PageSection[];
  faqs: { question: string; answer: string }[];
  dir?: "ltr" | "rtl";
  lang?: string;
  /** Set when the text language differs from the locale in the address (default: locale). */
  hreflang?: string;
  /** Text under the H1 (defaults to an English sentence). */
  intro?: string;
  /** Translated page chrome; English defaults are used for anything missing. */
  ui?: Partial<IntlUi>;
  /** Locales to suggest under "travelling from another country" (default: all). */
  related?: string[];
  /** New pages put their links inline, so the generic English section links are skipped. */
  inlineLinks?: boolean;
}

export type IntlUi = {
  hub: string;
  relatedServices: string;
  moreWays: string;
  searchBook: string;
  otherCountries: string;
  allCountries: string;
  faqTitle: string;
};

export const DEFAULT_UI: IntlUi = {
  hub: "International Travellers",
  relatedServices: "Related Services",
  moreWays: "More ways to travel with us",
  searchBook: "Search & Book a Cab",
  otherCountries: "Travelling from another country?",
  allCountries: "All countries",
  faqTitle: "FAQs",
};

export const INTERNATIONAL_PATH = "private-car-with-driver-delhi-india";

import { tierAPages } from "./intl";
import { legacyPages } from "./intl/legacy";
import { tierBPages } from "./intl/tierB";
import { regionalPages } from "./intl/regional";
import { wealthyPages } from "./intl/wealthy";

export const internationalPages: InternationalPage[] = [...legacyPages, ...tierAPages, ...tierBPages, ...regionalPages, ...wealthyPages];

export const getInternationalPage = (locale: string) => internationalPages.find((p) => p.locale.toLowerCase() === locale.toLowerCase());
export const internationalHref = (locale: string) => `/${locale.toLowerCase()}/${INTERNATIONAL_PATH}`;
