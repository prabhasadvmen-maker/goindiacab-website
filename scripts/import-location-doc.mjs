// Converts the "Go India Cab Location Content" Google Doc (exported as Markdown)
// into src/data/locationDocContent.ts.
//
// Usage:
//   curl -sL -o location-doc.md "https://docs.google.com/document/d/<DOC_ID>/export?format=md"
//   node scripts/import-location-doc.mjs location-doc.md
//
// What it does per locality:
//   - splits the doc on the "Cab Service in <Area> | ..." headings
//   - keeps headings, paragraphs and bullet lists; drops bold/emoji/images
//   - turns the fare table into structured rows and the Q&A block into FAQs
//   - rewrites goindiacab.com links to live internal paths (see LINK_MAP)
//   - reports anything it could not map, so broken links never reach the site

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const input = process.argv[2];
if (!input) {
  console.error("Usage: node scripts/import-location-doc.mjs <doc.md>");
  process.exit(1);
}

// Doc link -> live internal path. null = keep the text, drop the link.
const LINK_MAP = {
  "/": "/",
  "/contact-us/": "/contact-us",
  "/cab-service-in-delhi/": "/cab-service-in-delhi",
  "/tour-package/delhi-same-day/": "/cab-service-in-delhi",
  "/tempo-traveller-on-rent-in-delhi/": "/tempo-traveller-on-rent-in-delhi",
  "/popular-routes/cab-service-in-agra/": "/popular-routes/cab-service-in-agra",
  "/cab-service-in-jaipur/": "/cab-service-in-jaipur",
  "/cab-service-in-haridwar/": "/popular-routes/cab-service-in-haridwar",
  "/tour-package/shimla-taxi-tour-package-from-delhi/": "/delhi-to-shimla-cab",
  "/taxi-package/agra-taxi-package-from-delhi/": "/delhi-to-agra-cab-service",
  "/delhi-to-jaipur-cab/": "/delhi-to-jaipur-cab",
  "/popular-routes/best-cab-service-in-haridwar/": "/popular-routes/best-cab-service-in-haridwar",
  "/delhi-to-rishikesh-cab/": "/delhi-to-rishikesh-cab",
  "/delhi-to-shimla-cab/": "/delhi-to-shimla-cab",
  "/taxi-package/manali-taxi-tour-package-from-delhi/": "/delhi-to-manali-cab",
};

// Doc heading name -> site slug, where slugify() alone is not right.
const NAME_TO_SLUG = {
  "Connaught Place (CP)": "connaught-place",
};

// Sections the doc repeats or that have no page on the site.
const SKIP = new Set(["daryaganj-sector-18"]);

const slugify = (s) => s.toLowerCase().replace(/\(.*?\)/g, "").trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const unescape = (s) => s.replace(/\\([\\`*_{}[\]()#+\-.!|<>~=:])/g, "$1");

const unmapped = new Set();

function cleanInline(raw) {
  let s = raw;
  // images
  s = s.replace(/!\[[^\]]*\]\[[^\]]*\]/g, "").replace(/!\[[^\]]*\]\([^)]*\)/g, "");
  // links: [text](url)
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => {
    const label = unescape(text).replace(/\*\*/g, "").trim();
    // phone links in the doc point at a Google search; make them tel: links
    if (/^0?\d[\d\s]{8,}$/.test(label)) return `[${label}](tel:+919792000555)`;
    let m = url.match(/^https?:\/\/(?:www\.)?goindiacab\.com(\/.*)?$/);
    if (m) {
      const p = m[1] || "/";
      const key = p.endsWith("/") ? p : p + "/";
      if (!(key in LINK_MAP)) {
        unmapped.add(url);
        return label;
      }
      const target = LINK_MAP[key];
      if (!target) return label;
      const text2 = /goindiacab\.com/i.test(label) ? "goindiacab.com" : label;
      return `[${text2}](${target})`;
    }
    // google search / share.google short links: keep text only
    return label;
  });
  s = unescape(s);
  s = s.replace(/\*\*/g, "").replace(/(^|\s)\*(\S[^*]*\S)\*(?=\s|$|[.,])/g, "$1$2");
  s = s.replace(/[📞🌐✅👉📍]/gu, "");
  s = s.replace(/ {2,}/g, " ").replace(/\s+([,.!?])/g, "$1").trim();
  // spacing glitches like "used-no", "worry about-as"
  s = s.replace(/([a-z])-(no|as|go) /g, "$1 – $2 ");
  return s;
}

function headingText(line) {
  return cleanInline(line.replace(/^#+\s*/, "")).replace(/\s*[-–]\s*Go India Cab\s*$/i, "").trim();
}

const md = fs.readFileSync(input, "utf8").replace(/\r\n/g, "\n");
const lines = md.split("\n").filter((l) => !/^\[image\d+\]:/.test(l));

// --- split into locality blocks ---------------------------------------------
const startRe = /^#+\s*\**\s*Cab Service in (.+?)\s*\\?\|/;
const blocks = [];
for (const line of lines) {
  const m = line.match(startRe);
  if (m) {
    blocks.push({ name: unescape(m[1]).replace(/\*\*/g, "").trim(), lines: [line] });
  } else if (blocks.length) {
    blocks[blocks.length - 1].lines.push(line);
  }
}

// --- parse one block ----------------------------------------------------------
function parseFareRow(cells) {
  const [veh, p80, p100, extra] = cells;
  const m = veh.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return {
    vehicle: m ? m[1].trim() : veh,
    capacity: m ? m[2].trim() : "",
    pkg80km: p80,
    pkg100km: p100,
    extraKm: extra.replace(/\s*\/\s*KM/i, "/km"),
  };
}

function parseBlock(block) {
  const [first, ...rest] = block.lines;
  // Patel Nagar's H1 has the intro paragraph glued onto it.
  let h1Raw = first.replace(/^#+\s*/, "");
  let glued = "";
  const glue = h1Raw.match(/^(.*?Taxi Service in [A-Za-z ]+?)\s{2,}(.+)$/);
  if (glue && !/Go India Cab/.test(glue[1])) {
    h1Raw = glue[1];
    glued = glue[2];
  }
  const h1 = headingText(h1Raw);

  const intro = [];
  const sections = [];
  const fareTable = [];
  const faqs = [];
  const closing = [];
  let current = null; // section being filled
  let inFaq = false;
  let faqOpen = false;
  let para = [];

  const flush = () => {
    if (!para.length) return;
    const text = para.join("\n");
    para = [];
    if (!text.trim()) return;
    if (inFaq) {
      closing.push(text);
    } else if (current) {
      current.body.push(text);
    } else {
      intro.push(text);
    }
  };

  if (glued) intro.push(cleanInline(glued));

  for (let i = 0; i < rest.length; i++) {
    const raw = rest[i];
    const line = raw.trim();
    if (!line || /^!\[/.test(line)) {
      flush();
      faqOpen = false;
      continue;
    }
    if (/^#+\s/.test(line)) {
      flush();
      const title = headingText(line);
      if (!title) continue;
      if (/FAQ|Frequent(ly)? (Asked )?Questions/i.test(title)) {
        inFaq = true;
        current = null;
        continue;
      }
      inFaq = false;
      const level = (line.match(/^#+/)[0].length <= 2) ? 2 : 3;
      current = { title, level, body: [] };
      sections.push(current);
      continue;
    }
    if (line.startsWith("|")) {
      flush();
      const cells = line.split("|").slice(1, -1).map((c) => cleanInline(c));
      if (cells.length >= 4 && !/^:?-+:?$/.test(cells[0]) && !/^Vehicle/i.test(cells[0])) {
        fareTable.push(parseFareRow(cells));
      }
      continue;
    }
    if (inFaq) {
      const q = line.match(/^\*\*\s*Q\d+\.?\s*(.+?)\s*\*\*\s*(.*)$/);
      if (q) {
        flush();
        faqs.push({ question: cleanInline(q[1]), answer: cleanInline(q[2] || "") });
        faqOpen = true;
        continue;
      }
      // an answer is the text right under its question (no blank line between)
      const last = faqs[faqs.length - 1];
      if (last && faqOpen) {
        last.answer = (last.answer + " " + cleanInline(line)).trim();
        continue;
      }
      para.push(cleanInline(line));
      continue;
    }
    if (/^[*-]\s+/.test(line)) {
      para.push("• " + cleanInline(line.replace(/^[*-]\s+/, "")));
    } else {
      para.push(cleanInline(line));
    }
  }
  flush();

  // drop sections that ended up empty (heading-only)
  const finalSections = sections.filter((s) => s.body.length).map((s) => ({ title: s.title, level: s.level, content: s.body.join("\n\n") }));

  return {
    h1,
    intro: intro.join("\n\n"),
    sections: finalSections,
    fareTable,
    faqs: faqs.filter((f) => f.question && f.answer),
    closing: closing.join("\n\n"),
  };
}

// --- build output ---------------------------------------------------------------
const out = {};
const report = [];
for (const block of blocks) {
  const slug = NAME_TO_SLUG[block.name] || slugify(block.name);
  if (SKIP.has(slug)) {
    report.push(`skipped  ${block.name} (${slug})`);
    continue;
  }
  const parsed = parseBlock(block);
  const words = [parsed.intro, ...parsed.sections.map((s) => s.content), ...parsed.faqs.map((f) => f.answer), parsed.closing].join(" ").split(/\s+/).length;
  if (out[slug]) {
    // the doc has some areas twice: keep the longer version
    if (words <= out[slug]._words) {
      report.push(`duplicate ${block.name}: kept earlier (longer) version`);
      continue;
    }
    report.push(`duplicate ${block.name}: kept later (longer) version`);
  }
  out[slug] = { area: block.name.replace(/\s*\(CP\)/, ""), ...parsed, _words: words };
}

const entries = Object.entries(out).map(([slug, v]) => {
  const { _words, ...rest } = v;
  report.push(`${slug.padEnd(22)} words=${String(_words).padStart(5)} sections=${rest.sections.length} fares=${rest.fareTable.length} faqs=${rest.faqs.length}`);
  return [slug, rest];
});

const ts = `// AUTO-GENERATED by scripts/import-location-doc.mjs from the
// "Go India Cab Location Content" Google Doc. Do not edit by hand:
// update the doc and re-run the script instead.

import type { LocationDocContent } from "@/src/types";

export const locationDocContent: Record<string, LocationDocContent> = ${JSON.stringify(Object.fromEntries(entries), null, 2)};
`;

const dest = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "locationDocContent.ts");
fs.writeFileSync(dest, ts);
console.log(report.join("\n"));
if (unmapped.size) {
  console.log("\nUNMAPPED goindiacab.com links (text kept, link dropped):");
  for (const u of unmapped) console.log("  " + u);
}
console.log(`\nWrote ${entries.length} localities -> ${dest}`);
