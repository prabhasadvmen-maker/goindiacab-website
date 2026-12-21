// Destination photos. They are not presented as our guests: captions name the place only.
import type { GuestPhoto } from "@/src/data/intlPhotos";

type Item = { src: string; width: number; height: number; theme: number; ai?: boolean };

const PHOTOS: Item[] = [
  { src: "/rajasthan-photos/rajasthan-camels-two-travellers.jpg", width: 499, height: 375, theme: 0 },
  { src: "/rajasthan-photos/rajasthan-turban-portrait.jpg", width: 387, height: 516, theme: 0 },
  { src: "/rajasthan-photos/rajasthan-decorated-camels.jpg", width: 447, height: 447, theme: 0 },
  { src: "/rajasthan-photos/rajasthan-men-in-turbans.jpg", width: 678, height: 452, theme: 0 },
  { src: "/rajasthan-photos/holi-festival-colours-india.jpg", width: 455, height: 673, theme: 6 },
  { src: "/rajasthan-photos/jaipur-vintage-car-ride.jpg", width: 598, height: 450, theme: 1 },
  { src: "/rajasthan-photos/jaipur-hawa-mahal-travellers.jpg", width: 528, height: 580, theme: 1 },
  { src: "/rajasthan-photos/agra-fort-visitors.jpg", width: 515, height: 388, theme: 2 },
  { src: "/rajasthan-photos/thar-desert-jeep-safari.jpg", width: 248, height: 203, theme: 3 },
  { src: "/rajasthan-photos/thar-desert-camp-dinner.jpg", width: 678, height: 452, theme: 3 },
  { src: "/rajasthan-photos/thar-desert-camel.jpg", width: 415, height: 739, theme: 3 },
  { src: "/rajasthan-photos/thar-desert-tent-camp.jpg", width: 599, height: 333, theme: 3 },
  { src: "/rajasthan-photos/jaisalmer-rooftop-cafe-fort-view.jpg", width: 383, height: 288, theme: 4 },
  { src: "/rajasthan-photos/jodhpur-mehrangarh-rooftop-dinner-ai-illustration.jpg", width: 738, height: 348, theme: 5, ai: true },
];

const CAPTIONS: Record<string, string> = {
  "en": "Rajasthan|Jaipur|Agra Fort|Thar Desert|Jaisalmer|Jodhpur|Holi festival",
  "ar": "راجستان|جايبور|قلعة أغرا|صحراء ثار|جيسلمير|جودبور|مهرجان هولي",
  "cs": "Rádžasthán|Džajpur|Pevnost v Ágře|Poušť Thár|Džaisalmér|Džódhpur|Svátek holí",
  "da": "Rajasthan|Jaipur|Agra Fort|Thar-ørkenen|Jaisalmer|Jodhpur|Holi-festivalen",
  "de": "Rajasthan|Jaipur|Rotes Fort Agra|Wüste Thar|Jaisalmer|Jodhpur|Holi-Fest",
  "el": "Ρατζαστάν|Τζαϊπούρ|Φρούριο της Άγκρα|Έρημος Θαρ|Τζαϊσαλμέρ|Τζοντπούρ|Γιορτή Χόλι",
  "es": "Rajastán|Jaipur|Fuerte de Agra|Desierto de Thar|Jaisalmer|Jodhpur|Festival Holi",
  "fi": "Rajasthan|Jaipur|Agran linnoitus|Tharin autiomaa|Jaisalmer|Jodhpur|Holi-juhla",
  "fr": "Rajasthan|Jaipur|Fort d'Agra|Désert du Thar|Jaisalmer|Jodhpur|Fête de Holi",
  "he": "רג'סטאן|ג'איפור|מבצר אגרה|מדבר תאר|ג'ייסלמר|ג'ודפור|פסטיבל הולי",
  "hu": "Rádzsasztán|Dzsaipur|Agrai erőd|Thár-sivatag|Dzsaiszalmer|Dzsodhpur|Holi ünnep",
  "id": "Rajasthan|Jaipur|Benteng Agra|Gurun Thar|Jaisalmer|Jodhpur|Festival Holi",
  "it": "Rajasthan|Jaipur|Forte di Agra|Deserto del Thar|Jaisalmer|Jodhpur|Festa di Holi",
  "ja": "ラジャスタン|ジャイプール|アグラ城|タール砂漠|ジャイサルメール|ジョードプル|ホーリー祭",
  "ko": "라자스탄|자이푸르|아그라 요새|타르 사막|자이살메르|조드푸르|홀리 축제",
  "nb": "Rajasthan|Jaipur|Agra-fortet|Tharørkenen|Jaisalmer|Jodhpur|Holi-festivalen",
  "nl": "Rajasthan|Jaipur|Fort van Agra|Tharwoestijn|Jaisalmer|Jodhpur|Holi-festival",
  "pl": "Radżastan|Dźajpur|Fort w Agrze|Pustynia Thar|Dżajsalmer|Dźodhpur|Święto Holi",
  "pt": "Rajastão|Jaipur|Forte de Agra|Deserto de Thar|Jaisalmer|Jodhpur|Festival Holi",
  "ro": "Rajasthan|Jaipur|Fortul din Agra|Deșertul Thar|Jaisalmer|Jodhpur|Festivalul Holi",
  "ru": "Раджастхан|Джайпур|Форт Агры|Пустыня Тар|Джайсалмер|Джодхпур|Праздник Холи",
  "sv": "Rajasthan|Jaipur|Agrafortet|Tharöknen|Jaisalmer|Jodhpur|Holifestivalen",
  "th": "ราชสถาน|ชัยปุระ|ป้อมอัครา|ทะเลทรายธาร์|ไจแซลเมอร์|โชธปุระ|เทศกาลโฮลี",
  "tr": "Rajasthan|Jaipur|Agra Kalesi|Thar Çölü|Jaisalmer|Jodhpur|Holi festivali",
  "uk": "Раджастхан|Джайпур|Форт Агри|Пустеля Тар|Джайсалмер|Джодхпур|Свято Холі",
  "vi": "Rajasthan|Jaipur|Pháo đài Agra|Sa mạc Thar|Jaisalmer|Jodhpur|Lễ hội Holi"
};

// Themes a section's text asks for, matched across the page languages.
const MENTIONS: [number[], RegExp][] = [
  [[6], /\bholi\b|холи|ホーリー|홀리|โฮลี/i],
  [[4, 3], /jaisalmer|jaiszalmer|džaisalm|dżajsalm|\bthar\b|джайсалм|τζαϊσαλμ|ジャイサルメール|자이살메르|جيسلمير|ג'ייסלמר|ไจแซลเมอร์/i],
  [[5], /jodhpur|dźodhpur|džódhpur|dzsodhpur|джодхпур|τζοντπούρ|ジョードプル|조드푸르|جودبور|ג'ודפור|โชธปุระ/i],
  [[1], /jaipur|dźajpur|džajpur|dzsaipur|джайпур|τζαϊπούρ|ジャイプール|자이푸르|جايبور|ג'איפור|ชัยปุระ/i],
  [[2], /\bagr[ae]\b|agrze|ágř|агр[аеуы]|άγκρα|アグラ|아그라|أغرا|אגרה|อัครา/i],
];

const toPhoto = (p: Item, lang: string, heading: string): GuestPhoto => {
  const names = (CAPTIONS[lang.split("-")[0].toLowerCase()] ?? CAPTIONS.en).split("|");
  const caption = names[p.theme] + (p.ai ? " (AI)" : "");
  return { src: p.src, width: p.width, height: p.height, caption, alt: `${caption} – ${heading}` };
};

/**
 * Picks up to `max` photos, one per section text, matching the places that section mentions.
 * Sections that name no place get Rajasthan scenes. Neighbouring pages start at different photos.
 */
export function photosForSections(texts: { at: number; text: string }[], index: number, lang: string, heading: string, max = 3) {
  const used = new Set<string>();
  const out = new Map<number, GuestPhoto>();
  for (const { at, text } of texts) {
    if (out.size >= max) break;
    const wanted = MENTIONS.filter(([, re]) => re.test(text)).flatMap(([themes]) => themes);
    // Rotate which of the mentioned places leads, so one city does not take every page.
    const themes = wanted.length ? wanted.map((_, i) => wanted[(i + index + out.size) % wanted.length]) : [(index + out.size) % 2 ? 3 : 0];
    for (const theme of themes) {
      const pool = PHOTOS.filter((p) => p.theme === theme && !used.has(p.src));
      if (!pool.length) continue;
      const pick = pool[(index + out.size) % pool.length];
      used.add(pick.src);
      out.set(at, toPhoto(pick, lang, heading));
      break;
    }
  }
  return out;
}

export const galleryPhotos = (lang: string, heading: string) => PHOTOS.filter((p) => !p.ai).map((p) => toPhoto(p, lang, heading));
