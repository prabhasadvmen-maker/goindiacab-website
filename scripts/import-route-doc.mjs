// Converts the "Delhi to <destination> cab" content Google Doc (exported as
// Markdown) into src/data/routeDocContent.ts.
//
// Usage:
//   curl -sL -o route-doc.md "https://docs.google.com/document/d/<DOC_ID>/export?format=md"
//   node scripts/import-route-doc.mjs route-doc.md
//
// What it does per route:
//   - splits the doc on the "Delhi to <X> Cab Service – One Way ..." headings
//   - pulls distance, travel time and road route into structured fields
//   - turns the "Car Type" table into fare rows and the Q&A block into FAQs
//   - keeps headings, paragraphs and bullet lists; drops emoji/images
//   - drops the doc's sample "Customer Reviews" and "(INSERTED)" notes, which
//     are not verifiable and must not be published as reviews
//   - rewrites goindiacab.com links to live internal paths (see LINK_MAP)

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const input = process.argv[2];
if (!input) {
  console.error("Usage: node scripts/import-route-doc.mjs <doc.md>");
  process.exit(1);
}

// Doc destination name -> site slug under /delhi-to-<slug>.
const DEST_TO_SLUG = {
  Dalhousie: "dalhousie-cab-service",
  Kullu: "kullu-cab",
  McLeodganj: "mcleodganj-cab",
  Kasol: "kasol-cab-service",
  Chamba: "chamba-cab-service",
  Palampur: "palampur-cab-service",
  "Spiti Valley": "spiti-valley-cab-service",
  Haridwar: "haridwar-cab-service",
  Rishikesh: "rishikesh-cab",
  Dehradun: "dehradun-cab-service",
  Mussoorie: "mussoorie-cab-service",
  Nainital: "nainital-cab-service",
  "Jim Corbett": "jim-corbett-cab-service",
  Ranikhet: "ranikhet-cab-service",
  Kausani: "kausani-cab-service",
  Lansdowne: "lansdowne-cab-service",
  Auli: "auli-cab-service",
  Jaipur: "jaipur-cab",
  Udaipur: "udaipur-cab-service",
  Jodhpur: "jodhpur-cab-service",
  Jaisalmer: "jaisalmer-cab-service",
  Ajmer: "ajmer-cab-service",
  Pushkar: "pushkar-cab-service",
  Bikaner: "bikaner-cab-service",
  "Mount Abu": "mount-abu-cab-service",
  Chittorgarh: "chittorgarh-cab-service",
  "Khatu Shyam": "khatu-shyam-cab-service",
};

const STATE = {
  Dalhousie: "Himachal Pradesh", Kullu: "Himachal Pradesh", McLeodganj: "Himachal Pradesh", Kasol: "Himachal Pradesh",
  Chamba: "Himachal Pradesh", Palampur: "Himachal Pradesh", "Spiti Valley": "Himachal Pradesh",
  Haridwar: "Uttarakhand", Rishikesh: "Uttarakhand", Dehradun: "Uttarakhand", Mussoorie: "Uttarakhand",
  Nainital: "Uttarakhand", "Jim Corbett": "Uttarakhand", Ranikhet: "Uttarakhand", Kausani: "Uttarakhand",
  Lansdowne: "Uttarakhand", Auli: "Uttarakhand",
  Jaipur: "Rajasthan", Udaipur: "Rajasthan", Jodhpur: "Rajasthan", Jaisalmer: "Rajasthan", Ajmer: "Rajasthan",
  Pushkar: "Rajasthan", Bikaner: "Rajasthan", "Mount Abu": "Rajasthan", Chittorgarh: "Rajasthan", "Khatu Shyam": "Rajasthan",
};

const LINK_MAP = {
  "/": "/",
  "/taxi/delhi-to-himachal-taxi-service/": "/popular-routes/delhi-to-himachal-taxi-service",
};

const unescape = (s) => s.replace(/\\([\\`*_{}[\]()#+\-.!|<>~=:'"])/g, "$1");
const unmapped = new Set();

function cleanInline(raw, keepBold = false) {
  let s = raw;
  s = s.replace(/!\[[^\]]*\]\[[^\]]*\]/g, "").replace(/!\[[^\]]*\]\([^)]*\)/g, "");
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => {
    const label = unescape(text).replace(/\*\*/g, "").trim();
    const m = url.match(/^https?:\/\/(?:www\.)?goindiacab\.com(\/.*)?$/);
    if (m) {
      const p = m[1] || "/";
      const key = p.endsWith("/") ? p : p + "/";
      if (!(key in LINK_MAP)) {
        unmapped.add(url);
        return label;
      }
      return `[${label}](${LINK_MAP[key]})`;
    }
    return label;
  });
  s = unescape(s);
  if (!keepBold) s = s.replace(/\*\*/g, "");
  s = s.replace(/[⭐✔✅👉📍📞🌐]/gu, "").replace(/️/g, "");
  s = s.replace(/ {2,}/g, " ").replace(/\s+([,.!?])/g, "$1").trim();
  return s;
}

/** A line that is only **bold text**, used as a heading in parts of the doc. */
function boldOnly(line) {
  const m = line.match(/^\*\*(.+?)\*\*\s*$/);
  if (!m || m[1].includes("**")) return null;
  const t = cleanInline(m[1]);
  if (t.length > 110 || /[.!:]$/.test(t)) return null;
  return t;
}

const headingText = (line) => cleanInline(line.replace(/^#+\s*/, ""));

// Titles of the main sections every route uses. These become H2s; other
// headings become H3s, so each page gets one clean outline even though the
// doc mixes #, ## and bold lines for the same level.
const MAIN_SECTION = /^(why choose|why .*go india cab|helpful travel tips|top (tourist )?(places|attractions)|benefits of booking|(reliable|trusted) safety|comfortable & secure|your safety|adventure activities|best vehicles for|delhi to .+ (distance|cab fare|taxi fare)|popular routes?|fare breakdown|fare includes|additional charges|(car|vehicle) (rental )?options|car rental options|one way vs|which .+ option|best time|travel tips|cab booking benefits|top places|nearby destinations|safety|reliable travel care|estimated .+ fare)/i;
const isQuestion = (t) => /\?$/.test(t) || /^Q\d+\./i.test(t);

const md = fs.readFileSync(input, "utf8").replace(/\r\n/g, "\n");
const lines = md.split("\n").filter((l) => !/^\[image\d+\]:/.test(l));

// --- split into route blocks --------------------------------------------------
const startRe = /^(?:#+\s*)?\*\*\s*(?:Book\s+)?Delhi to (.+?) Cab Service\s*[–-]\s*(.+?)\*\*\s*$/i;
const blocks = [];
let pendingMeta = {};
for (const raw of lines) {
  const line = raw.trim();
  if (/^#+\s*\**SEO Details/i.test(line)) break; // the next page in the doc is a city page
  const mt = line.match(/^\*\*Meta Title:\*\*\s*(.+)$/);
  if (mt) { pendingMeta.metaTitle = cleanInline(mt[1]); continue; }
  const md2 = line.match(/^\*\*Meta Description:\*\*\s*(.+)$/);
  if (md2) { pendingMeta.metaDescription = cleanInline(md2[1]); continue; }
  const m = line.match(startRe);
  if (m) {
    const dest = cleanInline(m[1]).replace(/\b\w/g, (c) => c.toUpperCase()).replace(/^Mcleodganj$/i, "McLeodganj");
    blocks.push({ dest, tagline: cleanInline(m[2]), lines: [], meta: pendingMeta });
    pendingMeta = {};
  } else if (blocks.length) {
    blocks[blocks.length - 1].lines.push(raw);
  }
}

// --- parse one block ------------------------------------------------------------
const SKIP_SECTION = /customer reviews|\(INSERTED\)|^primary keyword|^secondary keyword/i;

function parseBlock(block) {
  const intro = [];
  const sections = [];
  const fareTable = [];
  const faqs = [];
  let distance = "";
  let travelTime = "";
  const roads = [];

  let current = null;
  let skipping = false;
  let inFaq = false;
  let question = null;
  let para = [];
  let lastWasBullet = false;
  let pendingTitle = false;

  const flush = () => {
    if (!para.length) return;
    const text = para.join("\n");
    para = [];
    if (!text.trim() || skipping) return;
    if (inFaq) {
      if (question && !question.answer) question.answer = text.replace(/^• /gm, "").replace(/\n/g, " ");
      return; // anything after an answer (keyword notes etc.) is dropped
    }
    if (current) current.body.push(text);
    else intro.push(text);
  };

  const startSection = (title, level) => {
    flush();
    if (/FAQ|Frequently Asked Questions/i.test(title)) {
      inFaq = true;
      skipping = false;
      current = null;
      return;
    }
    if (inFaq) {
      question = { question: title.replace(/^Q\d+\.\s*/i, ""), answer: "" };
      faqs.push(question);
      return;
    }
    skipping = SKIP_SECTION.test(title);
    if (skipping) { current = null; return; }
    current = { title, level, body: [], fareTable: false };
    sections.push(current);
  };

  for (const raw0 of block.lines) {
    const raw = raw0.replace(/^(\s*)\*\*\*(.+?)\*\*\*(\s*)$/, "$1**$2**$3"); // ***Q?*** -> **Q?**
    const line = raw.trim();
    if (!line || /^!\[/.test(line) || /^-{3,}$|^(\\_)+$|^\**(\\_)+\**$/.test(line)) {
      flush();
      lastWasBullet = false;
      continue;
    }
    if (/^(Primary|Secondary) Keywords?:?/i.test(line)) { flush(); skipping = true; continue; }

    if (/^#+\s/.test(line)) {
      const title = headingText(line);
      lastWasBullet = false;
      if (/:$/.test(title) && !inFaq) {
        // "Benefits:" / "Popular Route:" are lead-ins, not sections
        flush();
        if (!skipping) para.push(`**${title}**`);
        flush();
        continue;
      }
      startSection(title, MAIN_SECTION.test(title) ? 2 : 3);
      continue;
    }
    const bold = boldOnly(line);
    if (bold && !lastWasBullet) {
      if (MAIN_SECTION.test(bold) || /FAQ|Frequently Asked/i.test(bold) || /^(One Way|Round Trip) (Cab|Taxi)/i.test(bold) || (inFaq && isQuestion(bold))) {
        startSection(bold, MAIN_SECTION.test(bold) ? 2 : 3);
      } else {
        // "**Base Fare**" followed by its description: render as a list item
        flush();
        para.push(`• **${bold}**`);
        lastWasBullet = true;
        pendingTitle = true;
      }
      continue;
    }

    // structured facts
    const dm = line.match(/Distance:\*\*\s*(.+)$/);
    if (dm && !distance) distance = cleanInline(dm[1]).replace(/^Approx\.?\s*/i, "").replace(/\s*\(.*\)$/, "");
    const tm = line.match(/(?:Travel|Journey) (?:Time|Duration):\*\*\s*(.+)$/);
    if (tm && !travelTime) travelTime = cleanInline(tm[1]).replace(/^Around\s*/i, "").replace(/\s+depending on.*$/i, "");
    if (/^Delhi\s*→/.test(line)) roads.push(cleanInline(line));

    if (line.startsWith("|")) {
      flush();
      const cells = line.split("|").slice(1, -1).map((c) => cleanInline(c));
      if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
      if (/^(Car Type|Fare Category)$/i.test(cells[0])) continue;
      if (cells.length === 5 && cells[0]) {
        fareTable.push({ carType: cells[0], capacity: cells[1], oneWay: cells[2], roundTrip: cells[3], extraKm: cells[4] });
        if (current) current.fareTable = true;
      } else if (cells.length === 3 && current) {
        current.body.push(`• **${cells[0]}**: ${cells[1]} ${cells[2]}`);
      }
      continue;
    }

    if (/^[*•✔-]\s*/.test(line) && !/^\*\*/.test(line)) {
      const item = line.replace(/^[*•✔-]\s*/, "");
      // "* **Title**" with its description on the next line(s)
      const titleOnly = item.match(/^\*\*(.+?)\*\*\s*$/);
      para.push("• " + (titleOnly ? `**${cleanInline(titleOnly[1])}**` : cleanInline(item, true).replace(/^\*\*(.+?)\*\*/, "**$1**")));
      lastWasBullet = true;
      continue;
    }
    if (pendingTitle && para.length) {
      pendingTitle = false;
      para[para.length - 1] += " – " + cleanInline(line);
      flush();
      lastWasBullet = false;
      continue;
    }
    if (lastWasBullet && para.length) {
      // continuation of the previous bullet
      para[para.length - 1] += (para[para.length - 1].endsWith("**") ? " – " : " ") + cleanInline(line);
      continue;
    }
    para.push(cleanInline(line));
  }
  flush();

  const cleanBold = (s) => s.replace(/\*\*(?=\s*$)/g, "").replace(/\*\*([^*]+)\*\*/g, (m, t) => (m.startsWith("• ") ? m : `**${t}**`));
  return {
    destination: block.dest,
    state: STATE[block.dest] ?? "",
    tagline: block.tagline,
    metaTitle: block.meta.metaTitle,
    metaDescription: block.meta.metaDescription,
    intro: intro.join("\n\n").replace(/\*\*/g, ""),
    distance,
    travelTime,
    roads,
    sections: sections
      .filter((s, i, all) => s.body.length || s.fareTable || (s.level === 2 && all[i + 1]?.level === 3))
      .map((s) => ({ title: s.title, level: s.level, content: cleanBold(s.body.join("\n\n")), ...(s.fareTable ? { fareTable: true } : {}) })),
    fareTable,
    faqs: faqs.filter((f) => f.question && f.answer).map((f) => ({ question: f.question, answer: f.answer.replace(/\*\*/g, "") })),
  };
}

const out = {};
const report = [];
for (const block of blocks) {
  const slug = DEST_TO_SLUG[block.dest];
  if (!slug) {
    report.push(`NO SLUG for "${block.dest}" – skipped`);
    continue;
  }
  const parsed = parseBlock(block);
  out[slug] = parsed;
  report.push(
    `${slug.padEnd(26)} dist=${(parsed.distance || "?").padEnd(22)} time=${(parsed.travelTime || "?").slice(0, 18).padEnd(18)} sections=${String(parsed.sections.length).padStart(2)} fares=${parsed.fareTable.length} faqs=${parsed.faqs.length}`,
  );
}

const ts = `// AUTO-GENERATED by scripts/import-route-doc.mjs from the Delhi-to-destination
// route content Google Doc. Do not edit by hand: update the doc and re-run the script.

import type { RouteDocContent } from "@/src/types";

export const routeDocContent: Record<string, RouteDocContent> = ${JSON.stringify(out, null, 2)};
`;

const dest = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "routeDocContent.ts");
fs.writeFileSync(dest, ts);
console.log(report.join("\n"));
if (unmapped.size) {
  console.log("\nUNMAPPED goindiacab.com links (text kept, link dropped):");
  for (const u of unmapped) console.log("  " + u);
}
console.log(`\nWrote ${Object.keys(out).length} routes -> ${dest}`);

// --- city pages ("Cab Service in <City>") after the routes -------------------
// The doc ends with a city page: an "SEO Details" block, then the page copy,
// then keyword/image/schema notes for the editor (not published).
const CITY_STOP = /^(Secondary Keywords|Semantic|Suggested Image|Recommended Schema|Primary Keyword)/i;

function parseCity(cityLines) {
  const seo = {};
  let i = 0;
  // SEO block: "**Label:**" followed by its value on the next non-blank line
  for (; i < cityLines.length; i++) {
    const line = cityLines[i].trim();
    const m = line.match(/^\*\*(SEO Title|Meta Description|Recommended URL|H1):\*\*/);
    if (m) {
      let j = i + 1;
      while (j < cityLines.length && !cityLines[j].trim()) j++;
      seo[m[1]] = cleanInline(cityLines[j]);
      i = j;
      continue;
    }
    if (/^#\s/.test(line) && /Cab Service in/i.test(line)) break;
  }
  const h1 = headingText(cityLines[i]);
  const city = h1.match(/Cab Service in ([A-Za-z ]+?)\s*[–-]/)?.[1] ?? "";
  const intro = [];
  const sections = [];
  const faqs = [];
  let current = null;
  let inFaq = false;
  let question = null;
  let para = [];
  let stopped = false;
  let seenTop = false; // "##" before the first "#" is still a main section
  const flush = () => {
    if (!para.length) return;
    const text = para.join("\n");
    para = [];
    if (inFaq) {
      if (question && !question.answer) question.answer = text.replace(/\*\*/g, "").replace(/\n/g, " ");
      return;
    }
    (current ? current.body : intro).push(text);
  };
  for (const raw of cityLines.slice(i + 1)) {
    const line = raw.trim();
    if (!line || /^!\[/.test(line)) { flush(); continue; }
    if (/^\*\*Call( Go India Cab)?:/i.test(line)) { flush(); continue; } // the page has its own call buttons
    if (/^#+\s/.test(line)) {
      flush();
      const title = headingText(line);
      if (CITY_STOP.test(title)) { stopped = true; break; }
      const depth = line.match(/^#+/)[0].length;
      if (/Frequently Asked/i.test(title)) { inFaq = true; current = null; continue; }
      if (inFaq && depth >= 2) { question = { question: title, answer: "" }; faqs.push(question); continue; }
      inFaq = false;
      if (depth === 1) seenTop = true;
      current = { title, level: depth === 1 || !seenTop ? 2 : 3, body: [] };
      sections.push(current);
      continue;
    }
    if (/^[*•-]\s+/.test(line)) { para.push("• " + cleanInline(line.replace(/^[*•-]\s+/, ""), true)); continue; }
    // "**A | B | C**" lists of areas / services become chips
    if (/^\*\*.+\|.+\*\*$/.test(line)) { flush(); para.push("chips: " + cleanInline(line)); flush(); continue; }
    para.push(cleanInline(line, true));
  }
  flush();
  if (!stopped) console.warn("city page: editor notes not found; check the end of the doc");
  const slug = (seo["Recommended URL"] ?? "").match(/cab-service-in-([a-z-]+)/)?.[1] ?? city.toLowerCase().replace(/\s+/g, "-");
  return [slug, {
    city,
    seoTitle: seo["SEO Title"],
    metaDescription: seo["Meta Description"],
    h1: seo["H1"] || h1,
    intro: intro.join("\n\n"),
    sections: sections.filter((s, k, all) => s.body.length || (s.level === 2 && all[k + 1]?.level === 3)).map((s) => ({ title: s.title, level: s.level, content: s.body.join("\n\n") })),
    faqs: faqs.filter((f) => f.answer),
  }];
}

const seoIdx = lines.findIndex((l) => /^#+\s*\**SEO Details/i.test(l.trim()));
const cities = seoIdx >= 0 ? Object.fromEntries([parseCity(lines.slice(seoIdx + 1))]) : {};
const cityDest = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "cityDocContent.ts");
fs.writeFileSync(cityDest, `// AUTO-GENERATED by scripts/import-route-doc.mjs from the city page at the end of
// the route content Google Doc. Do not edit by hand: update the doc and re-run the script.

import type { CityDocContent } from "@/src/types";

export const cityDocContent: Record<string, CityDocContent> = ${JSON.stringify(cities, null, 2)};
`);
for (const [slug, c] of Object.entries(cities)) console.log(`city ${slug}: sections=${c.sections.length} faqs=${c.faqs.length}`);
