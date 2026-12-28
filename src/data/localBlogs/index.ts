// Blog posts that live in the website code. Admin panel posts come from the API;
// the /blogs and /blog/[slug] pages show both.
import delhiToAgraByRoad from "./delhiToAgraByRoad";
import indiaEArrivalCard from "./indiaEArrivalCard";
import tempoTravellerSeating from "./tempoTravellerSeating";
import { faqsOf, toHtml } from "./markdown";

export interface LocalBlog {
  _id: string;
  title: string;
  slug: string;
  metaTitle: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  tags: string[];
  publishedAt: string;
  createdAt: string;
  faqs: { question: string; answer: string }[];
  route: { from: string; to: string; facts: [string, string][] };
  /** Shows the links to all Tempo Traveller pages below the article. */
  tempo?: boolean;
  coverBeside?: boolean;
  /** Shows the links to the main cab pages and country guides below the article. */
  visitor?: boolean;
}

export const localBlogs: LocalBlog[] = [
  {
    _id: "local-india-e-arrival-card",
    slug: "india-e-arrival-card",
    title: "India e-Arrival Card: How to Fill It Before You Fly",
    metaTitle: "India e-Arrival Card: How to Fill It Free",
    excerpt:
      "India e-Arrival Card step by step: who needs it, the 72 hour rule, the free official form, the Air Suvidha health form and what happens at Delhi Airport.",
    content: toHtml(indiaEArrivalCard),
    coverImage: "/guest-photos/delhi-airport-arrival-guests-with-goindiacab-sign.jpg",
    author: "GoIndiaCab Team",
    tags: ["india e-arrival card", "air suvidha", "delhi airport", "first trip to india"],
    route: {
      from: "Your flight",
      to: "Delhi",
      facts: [["Fee", "Free"], ["When", "Within 72 hours before arrival"], ["Who", "Foreigners and OCI holders"], ["Second form", "Air Suvidha, also free"]],
    },
    publishedAt: "2026-12-28",
    createdAt: "2026-12-28",
    faqs: faqsOf(indiaEArrivalCard),
    coverBeside: true,
    visitor: true,
  },
  {
    _id: "local-tempo-traveller-seating",
    slug: "tempo-traveller-seating-capacity",
    title: "Tempo Traveller Seating Capacity: How Many Seats Do You Need?",
    metaTitle: "Tempo Traveller Seating Capacity: 9 to 26 Seats",
    excerpt:
      "How many seats are in a Tempo Traveller? Compare 9, 12, 16, 20, 22 and 26 seater capacity, luggage space, interior and rate per km, and find your size.",
    content: toHtml(tempoTravellerSeating),
    coverImage: "/tempo/grey-group-van-side-view-parked.jpg",
    author: "GoIndiaCab Team",
    tags: ["tempo traveller", "seating capacity", "group travel", "9 to 26 seater"],
    route: {
      from: "9 Seater",
      to: "26 Seater",
      facts: [["Sizes", "9, 12, 16, 20, 22, 26"], ["Rate", "₹24 to ₹34 per km"], ["Driver", "Not counted in seats"], ["With luggage", "Take one size up"]],
    },
    publishedAt: "2026-12-28",
    createdAt: "2026-12-28",
    faqs: faqsOf(tempoTravellerSeating),
    tempo: true,
    coverBeside: true,
  },
  {
    _id: "local-delhi-to-agra-by-road",
    slug: "delhi-to-agra-by-road-guide",
    title: "Delhi to Agra by Car: Distance, Travel Time and Cab Price",
    metaTitle: "Delhi to Agra by Car: Distance, Time & Cab Price",
    excerpt:
      "Delhi to Agra is about 230 km and 3 to 4 hours by road. See cab fares, tolls, a one day plan, Taj Mahal rules and answers to common questions.",
    content: toHtml(delhiToAgraByRoad),
    coverImage: "/tour-photos/taj-mahal-agra-reflection-across-the-yamuna.jpg",
    author: "GoIndiaCab Team",
    tags: ["agra", "delhi to agra cab", "taj mahal", "road trip", "one day trip", "family travel"],
    route: {
      from: "Delhi",
      to: "Agra",
      facts: [["Distance", "About 230 km"], ["Drive time", "3 to 4 hours"], ["Sedan one way", "About ₹2,500"], ["Taj closed", "Friday"]],
    },
    publishedAt: "2026-12-25",
    createdAt: "2026-12-25",
    faqs: faqsOf(delhiToAgraByRoad),
  },
];
