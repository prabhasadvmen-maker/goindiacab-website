// Price lists, vehicle lists and extra sections added below admin panel posts.
import { faqsOf, toHtml } from "@/src/data/localBlogs/markdown";
import chandigarh from "./chandigarh";
import khatuShyam from "./khatuShyam";
import topCompanies from "./topCompanies";
import bestCab from "./bestCab";
import bestTaxi from "./bestTaxi";
import oneWay from "./oneWay";
import outstation from "./outstation";

interface BlogExtra {
  title: string;
  metaTitle: string;
  excerpt: string;
  html: string;
  faqs: { question: string; answer: string }[];
}

const extra = (title: string, metaTitle: string, excerpt: string, source: string): BlogExtra => ({
  title,
  metaTitle,
  excerpt,
  html: toHtml(source),
  faqs: faqsOf(source),
});

export const blogExtras: Record<string, BlogExtra> = {
  "places-to-visit-in-chandigarh": extra(
    "Places to Visit in Chandigarh, Delhi Cab from ₹3,000",
    "Chandigarh Places to Visit: Delhi Cab ₹3,000",
    "Chandigarh sights with a Delhi to Chandigarh cab price list: sedan one way from ₹3,000, round trip from ₹5,500, plus vehicle list and day plans.",
    chandigarh,
  ),
  "delhi-to-khatu-shyam-road-trip-by-cab": extra(
    "Delhi to Khatu Shyam Ji Cab from ₹11/km: Distance and Price",
    "Delhi to Khatu Shyam Cab Price from ₹11/km",
    "Delhi to Khatu Shyam Ji is about 260 to 300 km. See the cab price list from ₹11 per km, vehicle options, darshan planning and answers to common questions.",
    khatuShyam,
  ),
  "top-10-cab-company-in-delhi": extra(
    "Top 10 Cab Companies in Delhi: Compare with Fares from ₹11/km",
    "Top 10 Cab Companies in Delhi, Fare ₹11/km",
    "How to compare Delhi cab companies, with Go India Cab price list from ₹11 per km, local packages from ₹1,600 and the full vehicle list.",
    topCompanies,
  ),
  "best-cab-service-in-delhi": extra(
    "Best Cab Service in Delhi: Fare from ₹11/km, Packages ₹1,600",
    "Best Cab Service in Delhi from ₹11/km",
    "Delhi cab price list for local, airport and outstation trips: ₹11 per km onward and 8 hour packages from ₹1,600, with every vehicle listed.",
    bestCab,
  ),
  "best-taxi-service-in-delhi-24x7-affordable-cabs": extra(
    "24x7 Taxi Service in Delhi from ₹1,600: Price and Car List",
    "24x7 Taxi Service in Delhi from ₹1,600",
    "Affordable Delhi taxi, day or night. 8 hour packages from ₹1,600, airport rides and outstation from ₹11 per km, with vehicle and price lists.",
    bestTaxi,
  ),
  "one-way-cab-booking-india": extra(
    "One Way Cab Booking in India: Route Price List from ₹2,500",
    "One Way Cab Booking: Price from ₹2,500",
    "One way cab fares from Delhi starting around ₹2,500, route price list, vehicle choice, how one way billing works and clear answers.",
    oneWay,
  ),
  "outstation-cab-services-india": extra(
    "Outstation Cab Service from Delhi at ₹11/km: Price and Car List",
    "Outstation Cab from Delhi at ₹11/km",
    "Outstation cab price list from Delhi: sedan ₹11, Ertiga ₹14, Innova Crysta ₹16 per km, Tempo Traveller from ₹20, with routes, billing and vehicle list.",
    outstation,
  ),
};
