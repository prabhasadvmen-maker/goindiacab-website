// Blog posts that live in the website code. Admin panel posts come from the API;
// the /blogs and /blog/[slug] pages show both.
import delhiToAgraByRoad from "./delhiToAgraByRoad";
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
}

export const localBlogs: LocalBlog[] = [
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
