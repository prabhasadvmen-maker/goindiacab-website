import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Phone, MessageCircle, Car as CarIcon, Star, ShieldCheck, Headphones, MapPin } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { BookingForm } from "@/src/components/booking/BookingForm"
import { Button } from "@/src/components/common/Button"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { BlockView, inline } from "@/src/components/agra/AgraClusterPage"
import type { Section } from "@/src/data/agraCluster/types"

const PATH = "/agra-to-fatehpur-sikri-taxi"
const URL = `${siteConfig.url}${PATH}`
const UPDATED = "2026-12-24"
const WA = "https://wa.me/919792000555"
const HERO = "/guest-photos/fatehpur-sikri-buland-darwaza-guests-selfie.jpg"
const API = process.env.NEXT_PUBLIC_API_URL || "https://api.goindiacab.com"

type Car = "sedan" | "ertiga" | "crysta"
type Fares = Record<"oneway" | "roundtrip" | "day", Record<Car, number>>

// Used only if the booking API cannot be reached (values checked on 24 Dec 2026).
const FALLBACK: Fares = {
  oneway: { sedan: 3150, ertiga: 3465, crysta: 4095 },
  roundtrip: { sedan: 3728, ertiga: 4515, crysta: 5828 },
  day: { sedan: 2200, ertiga: 2500, crysta: 3300 },
}
const CARS: Car[] = ["sedan", "ertiga", "crysta"]

/** Same prices the booking system charges, refreshed hourly. */
async function getFares(): Promise<Fares> {
  try {
    const hourly = { next: { revalidate: 3600 } }
    const get = async (path: string, body?: object) => {
      const res = await fetch(`${API}${path}`, body ? { ...hourly, method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : hourly)
      if (!res.ok) throw new Error(`${path} failed with ${res.status}`)
      return res.json()
    }
    const from = "Agra, Uttar Pradesh"
    const to = "Fatehpur Sikri, Uttar Pradesh"
    const { distanceKm } = await get(`/api/distance?${new URLSearchParams({ from, to })}`)
    const { vehicles } = await get("/api/fare/vehicles")
    const out: Fares = { oneway: { ...FALLBACK.oneway }, roundtrip: { ...FALLBACK.roundtrip }, day: { ...FALLBACK.day } }
    await Promise.all(
      CARS.map(async (id) => {
        for (const tripType of ["oneway", "roundtrip"] as const) {
          out[tripType][id] = (await get("/api/fare/calculate", { vehicleType: id, distanceKm, tripType, days: 1, from, to })).total
        }
        const pack = vehicles.find((v: { id: string }) => v.id === id)?.packages?.find((p: { km: number }) => p.km === 80)
        if (pack) out.day[id] = pack.price
      }),
    )
    return out
  } catch {
    return FALLBACK
  }
}

const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`

const TITLE = "Agra to Fatehpur Sikri Taxi: Fare, Cab Booking & Guide"
const describe = (f: Fares) =>
  `Agra to Fatehpur Sikri taxi: 36 km, about 55 minutes. Day package from ${rs(f.day.sedan)}, one-way from ${rs(f.oneway.sedan)}. Sedan, Ertiga or Innova with driver.`

export async function generateMetadata(): Promise<Metadata> {
  const description = describe(await getFares())
  return {
    title: TITLE,
    description,
    keywords: ["agra to fatehpur sikri taxi", "agra to fatehpur sikri cab", "agra to fatehpur sikri taxi fare", "agra to fatehpur sikri distance", "taxi from agra to fatehpur sikri and back", "fatehpur sikri day trip from agra", "agra to fatehpur sikri by road", "agra fatehpur sikri car rental with driver"],
    alternates: { canonical: URL },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: { type: "website", title: TITLE, description, url: URL, siteName: siteConfig.fullName, locale: "en_IN", images: [{ url: `${siteConfig.url}${HERO}`, alt: "Travellers below the Buland Darwaza at Fatehpur Sikri" }] },
    twitter: { card: "summary_large_image", title: TITLE, description, images: [`${siteConfig.url}${HERO}`] },
  }
}

function sections(f: Fares): Section[] {
  return [
    {
      id: "quick-answer",
      h2: "Agra to Fatehpur Sikri by Taxi: The Quick Answer",
      blocks: [
        { t: "p", text: `**Fatehpur Sikri is about 36 km from Agra, roughly 55 minutes by car.** For a visit and return on the same day, book the **8 hour / 80 km package**: ${rs(f.day.sedan)} in a sedan, ${rs(f.day.ertiga)} in an Ertiga and ${rs(f.day.crysta)} in an Innova Crysta. A one-way drop starts at ${rs(f.oneway.sedan)}, because one-way outstation trips carry a minimum billing distance that is far longer than this short route.` },
        { t: "table", head: ["Car", "8 h / 80 km package", "One-way drop", "Outstation round trip"], rows: [["Sedan (Dzire / Etios), 4 seats", rs(f.day.sedan), rs(f.oneway.sedan), rs(f.roundtrip.sedan)], ["Ertiga, 6 seats", rs(f.day.ertiga), rs(f.oneway.ertiga), rs(f.roundtrip.ertiga)], ["Innova Crysta, 6 seats", rs(f.day.crysta), rs(f.oneway.crysta), rs(f.roundtrip.crysta)]], caption: "Fares from our booking system, refreshed hourly. Tolls, parking and monument tickets are extra; your written quote lists what is included." },
        { t: "note", text: "**Our advice:** if you are going and coming back, take the day package. It costs less than a one-way drop, and the car waits while you explore." },
      ],
    },
    {
      id: "distance-route",
      h2: "What Is the Distance from Agra to Fatehpur Sikri by Road?",
      blocks: [
        { t: "p", text: "The road distance from Agra city to Fatehpur Sikri is about **36 km**. From hotels around Taj Ganj or Fatehabad Road, on the far side of the city, expect a few kilometres more. The drive heads west and south-west out of Agra on the Fatehpur Sikri road, which continues towards Bharatpur and Jaipur." },
        { t: "p", text: "The open highway part is quick. Most of the delay happens inside Agra, near markets, crossings and school traffic. An early start avoids much of it and gets you to the monument before the large tour groups." },
        { t: "stops", title: "Agra to Fatehpur Sikri in driving order", stops: [{ name: "Agra pickup", km: "0 km", note: "Your hotel, home, Agra Cantt, Agra Fort station or the airport." }, { name: "Leaving the city", km: "first 10 km", note: "The slowest stretch, with city traffic and crossings." }, { name: "Kiraoli area", km: "about 23 km", note: "Villages and fields along the highway, with a few tea stops." }, { name: "Fatehpur Sikri", km: "about 36 km", note: "Parking below the ridge, then a short ride or walk up to the monuments." }] },
      ],
    },
    {
      id: "fare",
      h2: "Agra to Fatehpur Sikri Taxi Fare: Which Option Should You Book?",
      blocks: [
        { t: "p", text: "There are three ways to price this trip, and the right one depends only on your plan. Because 36 km is a short journey, the cheapest-sounding option is not always the cheapest." },
        { t: "h3", text: "1. The 8 hour / 80 km package" },
        { t: "p", text: `This suits almost every visitor. It covers the drive there and back (about 72 km), and the car and driver wait for you. It starts at ${rs(f.day.sedan)} for a sedan. If you also want to see the Taj Mahal or Agra Fort on the same day, the distance will pass 80 km, so ask for the 10 hour / 100 km or 12 hour / 120 km package instead.` },
        { t: "h3", text: "2. One-way drop" },
        { t: "p", text: `Choose this only if you are not returning to Agra and have no further travel with us. The one-way fare begins at ${rs(f.oneway.sedan)} and is billed on a minimum distance of 150 km, not on the 36 km you actually travel.` },
        { t: "h3", text: "3. Stop on the way to Jaipur or Bharatpur" },
        { t: "p", text: "Fatehpur Sikri lies on the road to Jaipur. If Jaipur is your next city, do not book two separate trips. Take an [Agra to Jaipur taxi](/agra-to-jaipur-taxi) and ask for a halt of two hours at Fatehpur Sikri." },
        { t: "h3", text: "What the fare does and does not include" },
        { t: "ul", items: ["**Usually part of the fare:** the car, the driver, fuel and the kilometres in your package or trip.", "**Paid extra:** parking at Fatehpur Sikri, any tolls, monument tickets, the shuttle from the parking area and a guide.", "**Check before paying:** driver allowance, GST, extra hour and extra kilometre rates, and night charges for very early or late trips.", "**Payment:** you can book with a 15% advance and pay the rest as shown on your booking."] },
      ],
    },
    {
      id: "vehicles",
      h2: "Choosing a Car: Sedan, Ertiga, Innova Crysta or Tempo Traveller",
      blocks: [
        { t: "table", head: ["Your group", "Suggested car", "Why"], rows: [["1 to 3 adults", "Sedan", "Lowest fare and enough room for a day bag each"], ["4 or 5 people", "Ertiga", "Third row gives breathing space"], ["Family with elders, or 5 to 6 people", "Innova Crysta", "Higher seats that are easier to get in and out of"], ["9 people or more", "Tempo Traveller", "One vehicle keeps the group together"]] },
        { t: "p", text: "Tell us if you carry large suitcases. A sedan boot holds about two, so travellers going straight from the railway station with more luggage should pick a bigger car. For groups, see our [Tempo Traveller hire](/tempo-traveller-on-rent-in-delhi) page or ask for a quote from Agra." },
      ],
    },
    {
      id: "what-to-see",
      h2: "What to See at Fatehpur Sikri",
      blocks: [
        { t: "p", text: "Fatehpur Sikri was built by the Mughal emperor **Akbar** from about 1571 and served as his capital for only around fourteen years. It is a **UNESCO World Heritage Site** (listed in 1986), built mostly in red sandstone. The visit has two parts: the religious complex, with the mosque and the tomb, and the palace complex, with the royal courtyards." },
        { t: "h3", text: "Buland Darwaza" },
        { t: "p", text: "The great southern gateway of the mosque rises about 54 metres from the ground. Akbar added it to mark his victory in Gujarat. Stand at the bottom of the steps first to take in its height, then look back from the top over the plain." },
        { t: "h3", text: "Jama Masjid and the Tomb of Salim Chishti" },
        { t: "p", text: "Inside the gateway is a vast courtyard with one of India's large Mughal mosques. In it stands the white marble tomb of the Sufi saint **Salim Chishti**, who foretold the birth of Akbar's son. Its carved marble screens are among the finest work at the site, and many visitors tie a thread there and make a wish. Cover your head and remove your shoes." },
        { t: "h3", text: "Panch Mahal" },
        { t: "p", text: "A light, open pavilion of five storeys, each smaller than the one below. It was designed to catch the breeze, and it is the most recognisable building in the palace area." },
        { t: "h3", text: "Diwan-i-Khas, Diwan-i-Am and Anup Talao" },
        { t: "p", text: "The Diwan-i-Am is where the emperor heard the public. The Diwan-i-Khas is famous for its single carved central pillar, topped by a platform with walkways to the corners. Anup Talao is an ornamental tank with a seat in the middle, linked with music at Akbar's court." },
        { t: "h3", text: "Jodha Bai's Palace and Birbal's House" },
        { t: "p", text: "The largest residential palace, known as Jodha Bai's Palace, mixes Rajput and Islamic styles around a broad courtyard. The nearby building called Birbal's House is small but covered in detailed carving." },
      ],
    },
    {
      id: "plan-visit",
      h2: "How Much Time Do You Need at Fatehpur Sikri?",
      blocks: [
        { t: "p", text: "Allow **two to three hours** at the site. With the drive both ways, the whole outing takes about four to five hours from Agra, which leaves part of the 8 hour package for lunch or one stop in the city." },
        { t: "table", head: ["Time", "A relaxed half-day plan"], rows: [["7:30 AM", "Pickup from your hotel in Agra"], ["8:30 AM", "Arrive, park and go up to the monuments"], ["8:45 to 10:00 AM", "Palace complex: Diwan-i-Khas, Panch Mahal, Jodha Bai's Palace"], ["10:00 to 11:00 AM", "Jama Masjid, Salim Chishti's tomb and Buland Darwaza"], ["11:30 AM", "Drive back to Agra"], ["12:30 PM", "Lunch, then Agra Fort or your hotel"]], caption: "A sample plan; traffic and your pace change the timings." },
        { t: "h3", text: "Timings and tickets" },
        { t: "p", text: "The monuments are generally open from sunrise to sunset. The palace complex needs a ticket from the Archaeological Survey of India, while the mosque and the saint's tomb are places of worship with free entry. Ticket prices change, so check the current rate before you go. Unlike the Taj Mahal, which is closed on Fridays, Fatehpur Sikri can be visited on a Friday, though the mosque is busy around afternoon prayers." },
        { t: "h3", text: "Practical tips" },
        { t: "ol", items: ["Wear shoes that slip off easily, and carry socks because the stone gets very hot or very cold.", "Dress modestly and keep a scarf or cap for the religious area.", "Carry water, especially from April to June.", "Hire only a licensed guide and agree the fee before you start.", "Politely refuse unofficial guides and sellers who offer to lead you, and do not hand them your ticket.", "Ask your driver where he will wait, and save his number before you walk up."] },
      ],
    },
    {
      id: "with-agra",
      h2: "Can You Cover the Taj Mahal and Fatehpur Sikri in One Day?",
      blocks: [
        { t: "p", text: "Yes, if you start early. See the Taj Mahal at sunrise, have breakfast, then drive to Fatehpur Sikri and return by mid-afternoon for Agra Fort. Because the total distance usually goes beyond 80 km, book a 10 or 12 hour package. Remember that the Taj Mahal is closed every Friday." },
        { t: "table", head: ["Plan", "What it covers", "Package to ask for"], rows: [["Half day", "Fatehpur Sikri only", "8 h / 80 km"], ["Full day", "Taj Mahal and Fatehpur Sikri", "10 h / 100 km"], ["Long day", "Taj Mahal, Agra Fort and Fatehpur Sikri", "12 h / 120 km"], ["Moving on", "Fatehpur Sikri on the way to Jaipur", "One-way Agra to Jaipur"]] },
        { t: "p", text: "For local rides inside the city before or after the trip, see our [cab service in Agra](/popular-routes/cab-service-in-agra). Coming from the capital for the day? Start with a [Delhi to Agra cab](/delhi-to-agra-cab-service) and add Fatehpur Sikri, or spread it over a [Golden Triangle tour with Fatehpur Sikri](/golden-triangle-with-fatehpur-sikri-cab)." },
      ],
    },
    {
      id: "best-time",
      h2: "Best Time to Visit Fatehpur Sikri from Agra",
      blocks: [
        { t: "table", head: ["Season", "Months", "What to expect"], rows: [["Winter", "October to March", "The most comfortable time to walk. Fog can slow early drives in December and January."], ["Summer", "April to June", "Very hot on open stone. Go at opening time and finish before 11 AM."], ["Monsoon", "July to September", "Fewer crowds and clear skies between showers. Steps can be slippery."]] },
        { t: "p", text: "In any season, morning is better than noon. The red stone looks warm in early light and the courtyards are quieter. Weekends and holidays draw larger crowds." },
      ],
    },
    {
      id: "other-options",
      h2: "Taxi, Bus, Train or Auto: How to Reach Fatehpur Sikri",
      blocks: [
        { t: "table", head: ["Way to travel", "Good for", "Limit"], rows: [["Private taxi", "Families, elders and fixed plans; door to door and the car waits", "Costs more than public transport"], ["Bus from Agra", "Solo travellers on a tight budget", "You must reach the bus stand and follow the timetable"], ["Train", "Travellers who enjoy rail trips", "Few services and a transfer at both ends"], ["Auto-rickshaw", "Very short city rides", "Tiring and slow for a 36 km highway drive each way"]] },
        { t: "p", text: "For one person with plenty of time, the bus is the cheapest. For two or more people who want to leave when they like, a taxi shared between you is comfortable and predictable." },
      ],
    },
    {
      id: "families",
      h2: "Travelling with Children, Elders or as a Solo Woman",
      blocks: [
        { t: "ul", items: ["**Elders:** there are steps and uneven stone. Take the Innova Crysta for easier boarding and plan a shorter walk through the main courtyards.", "**Children:** carry snacks, water and a cap. Keep hold of small children near the high steps of the Buland Darwaza.", "**Wheelchair users:** parts of the site are stepped. Tell us in advance so that we can plan the drop point and pace.", "**Solo and women travellers:** you receive the driver's name, phone number and car number before the trip. Share them with someone you trust.", "**Foreign visitors:** carry some cash in rupees for tickets, the shuttle and small purchases, and keep your passport copy safe."] },
      ],
    },
    {
      id: "booking",
      h2: "How to Book Your Agra to Fatehpur Sikri Cab",
      blocks: [
        { t: "ol", items: ["Send your travel date, pickup address in Agra, number of people and bags by phone, the form above or [WhatsApp](" + WA + ").", "Say whether you want a half day, a full day with the Taj Mahal, a one-way drop or a halt on the way to Jaipur.", "Read the written fare: car type, hours and kilometres included, extra rates, tolls, parking and tax.", "Pay the advance to confirm.", "Receive the driver and vehicle details before pickup, and meet at the agreed time."] },
        { t: "p", text: "Changes and cancellations follow our [Terms & Conditions](/terms-conditions)." },
      ],
    },
    {
      id: "why-us",
      h2: "Why Book This Trip with Go India Cab",
      blocks: [
        { t: "ul", items: ["The fares on this page come from the same system that prices your booking.", "Sedan, Ertiga, Innova Crysta and larger vehicles for groups.", "Pickup from hotels, homes, railway stations and the airport in Agra.", "One car and one driver for the whole outing, so your bags stay with you.", "Phone and WhatsApp support, with the fare confirmed in writing."] },
        { t: "p", text: "Go India Cab is run from WZ-69, First Floor, Todapur, New Delhi 110012. You can call us on " + siteConfig.phone.booking1 + " or write to " + siteConfig.email + "." },
      ],
    },
  ]
}

function faqs(f: Fares) {
  return [
    { question: "How far is Fatehpur Sikri from Agra?", answer: "About 36 km by road from Agra city, which takes roughly 55 minutes by car. Hotels near the Taj Mahal add a few kilometres." },
    { question: "What is the taxi fare from Agra to Fatehpur Sikri and back?", answer: `The 8 hour / 80 km package is ${rs(f.day.sedan)} for a sedan, ${rs(f.day.ertiga)} for an Ertiga and ${rs(f.day.crysta)} for an Innova Crysta. Parking, tolls and tickets are extra.` },
    { question: "How much is a one-way taxi from Agra to Fatehpur Sikri?", answer: `One-way fares start at ${rs(f.oneway.sedan)} in a sedan, because a minimum billing distance applies. If you are returning, the day package is cheaper.` },
    { question: "How much time is enough for Fatehpur Sikri?", answer: "Two to three hours at the site, or four to five hours including the drive both ways from Agra." },
    { question: "Is Fatehpur Sikri open on Friday?", answer: "Yes. It can be visited on Friday, when the Taj Mahal is closed. The mosque is busier around afternoon prayers." },
    { question: "Is there an entry ticket for Fatehpur Sikri?", answer: "The palace complex is ticketed. The Jama Masjid and the tomb of Salim Chishti are places of worship with free entry. Check the current ticket price before you visit." },
    { question: "Can I visit the Taj Mahal and Fatehpur Sikri on the same day?", answer: "Yes. Start with the Taj Mahal at sunrise and book a 10 or 12 hour package. The Taj Mahal is closed on Fridays." },
    { question: "Can I stop at Fatehpur Sikri on the way from Agra to Jaipur?", answer: "Yes. It is on the Jaipur road. Book an Agra to Jaipur taxi and ask for a two hour halt." },
    { question: "Will the driver wait while I visit?", answer: "Yes, with a day package or round trip the car waits at the parking area. Save the driver's number before you go up." },
    { question: "Can you arrange a guide at Fatehpur Sikri?", answer: "You can hire a licensed guide at the site. Agree the fee first. Guide charges are not part of the cab fare." },
    { question: "Which car is best for a family of five?", answer: "An Ertiga or Innova Crysta. The Crysta is easier for older passengers to get in and out of." },
    { question: "How do I book a cab from Agra to Fatehpur Sikri?", answer: `Call ${siteConfig.phone.booking1} or message us on WhatsApp with your date, pickup point and group size. You get the fare in writing before you confirm.` },
  ]
}

function jsonLd(f: Fares) {
  const description = describe(f)
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${siteConfig.url}#organization`, name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1, email: siteConfig.email, sameAs: Object.values(siteConfig.social) },
      { "@type": "WebPage", "@id": `${URL}#webpage`, url: URL, name: TITLE, description, inLanguage: "en-IN", dateModified: UPDATED, about: { "@id": `${URL}#attraction` }, speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "#quick-answer p"] } },
      {
        "@type": "TaxiService",
        "@id": `${URL}#service`,
        name: "Agra to Fatehpur Sikri Taxi",
        serviceType: "Taxi with driver",
        url: URL,
        provider: { "@id": `${siteConfig.url}#organization` },
        areaServed: [{ "@type": "City", name: "Agra" }, { "@type": "City", name: "Fatehpur Sikri" }],
        offers: CARS.map((c) => ({ "@type": "Offer", name: `8 hour / 80 km package, ${c}`, price: f.day[c], priceCurrency: "INR", url: URL })),
      },
      { "@type": "TouristAttraction", "@id": `${URL}#attraction`, name: "Fatehpur Sikri", address: { "@type": "PostalAddress", addressLocality: "Fatehpur Sikri", addressRegion: "Uttar Pradesh", addressCountry: "IN" }, image: `${siteConfig.url}${HERO}` },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url }, { "@type": "ListItem", position: 2, name: "Agra to Fatehpur Sikri Taxi", item: URL }] },
    ],
  }
}

/** Same numbered badge the Delhi to Agra page uses. */
const Num = ({ n }: { n: number }) => <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{n}</span>

/** Text before the first sub-heading, then one grey card per sub-heading, as on the Delhi to Agra page. */
function SectionBody({ section, k }: { section: Section; k: string }) {
  const groups: Section["blocks"][] = [[]]
  for (const b of section.blocks) {
    if (b.t === "h3") groups.push([b])
    else groups[groups.length - 1].push(b.t === "ul" ? { ...b, t: "ol" } : b)
  }
  const [lead, ...cards] = groups
  return (
    <>
      {lead.map((b, i) => <BlockView key={i} b={b} k={`${k}b${i}`} />)}
      {cards.length > 0 && (
        <div className="mt-6 space-y-5">
          {cards.map(([head, ...rest], ci) => (
            <div key={ci} className="bg-gray-50 p-6 rounded-xl border border-border">
              {head.t === "h3" && <h3 className="text-xl font-black text-dark mb-3">{head.text}</h3>}
              <div className="text-sm">{rest.map((b, i) => <BlockView key={i} b={b} k={`${k}c${ci}-${i}`} />)}</div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

const FLEET: { car: Car; badge: string; badgeColor: string; btnColor: string; photo: string; zoom: string; title: string; sub: string; specs: string[] }[] = [
  { car: "sedan", badge: "Economy / Executive", badgeColor: "bg-primary-100 text-primary", btnColor: "bg-primary hover:bg-primary-dark text-white", photo: "/vehicles/sedan.png", zoom: "", title: "Sedan Cab", sub: "Dzire, Etios or equivalent", specs: ["4 Passengers", "2 Luggage Bags", "Full AC"] },
  { car: "ertiga", badge: "Family / Spacious", badgeColor: "bg-accent-100 text-accent-ink", btnColor: "bg-accent hover:bg-accent-dark text-white", photo: "/vehicles/ertiga.png", zoom: "scale-150", title: "SUV / Ertiga", sub: "Ertiga, Carens or equivalent", specs: ["6 Passengers", "4 Luggage Bags", "Dual AC"] },
  { car: "crysta", badge: "Premium / Group", badgeColor: "bg-primary-100 text-primary-dark", btnColor: "bg-primary-dark hover:bg-primary text-white", photo: "/vehicles/innova-crysta-cab.png", zoom: "", title: "Innova Crysta", sub: "Innova Crysta", specs: ["6 to 7 Passengers", "Extra Luggage", "Comfort Seats"] },
]

export default async function AgraToFatehpurSikriTaxiPage() {
  const f = await getFares()
  const list = sections(f)
  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(f)) }} />
      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-white py-12 md:py-16 text-gray-900 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Agra to Fatehpur Sikri Taxi" }]} />
          <div className="mt-6">
            <div className="max-w-3xl space-y-5">
              <span className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                <CarIcon className="w-4 h-4" /> Go India Cab – Agra
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight">Agra to Fatehpur Sikri Taxi: Fare, Distance and Same-Day Cab Booking</h1>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl">{inline(`Book an **Agra to Fatehpur Sikri taxi** with a driver for the 36 km, 55 minute drive to Akbar's red sandstone city. A sedan for the visit and return starts at **${rs(f.day.sedan)}** on an 8 hour / 80 km package, with pickup from your hotel, Agra Cantt or the airport.`, "intro")}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                {[{ Icon: Star, text: "4.8 / 5 Rated" }, { Icon: ShieldCheck, text: "Transparent Fares" }, { Icon: Headphones, text: "24/7 Support" }].map(({ Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 bg-primary-50 px-3.5 py-2 rounded-xl border border-primary-100">
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold text-gray-800">{text}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="#book">
                  <Button size="lg" variant="accent">Get Fatehpur Sikri Cab Fare</Button>
                </Link>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary font-bold text-sm px-5 py-3 rounded-xl hover:bg-primary hover:text-white transition">
                  <Phone className="w-4 h-4" /> {siteConfig.phone.booking1}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-primary text-primary font-bold text-sm px-5 py-3 rounded-xl hover:bg-primary hover:text-white transition">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
              <p className="text-xs text-gray-500">Updated 24 December 2026 by the Go India Cab booking team.</p>
            </div>
          </div>
        </Container>
      </div>

      {/* Fleet cards */}
      <div className="bg-gray-50 border-b border-border py-10">
        <Container>
          <h2 className="text-xl font-black text-dark mb-6">Vehicle Options for Agra to Fatehpur Sikri</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FLEET.map((c) => (
              <div key={c.car} className="bg-white rounded-2xl border border-border p-5 shadow-sm space-y-3 flex flex-col justify-between">
                <div>
                  <span className={`${c.badgeColor} text-[10px] font-black px-2.5 py-1 rounded-full uppercase`}>{c.badge}</span>
                  <div className="relative h-36 mt-3">
                    <Image src={c.photo} alt={`${c.title} for Agra to Fatehpur Sikri trip`} fill sizes="(max-width: 768px) 90vw, 30vw" className={`object-contain ${c.zoom}`} />
                  </div>
                  <h3 className="text-base font-black text-dark mt-2">{c.title}</h3>
                  <p className="text-xs text-gray-text font-medium">{c.sub}</p>
                  <p className="text-sm font-black text-primary mt-2">{rs(f.day[c.car])} <span className="text-xs font-semibold text-gray-text">/ 8 h, 80 km</span></p>
                  <ul className="mt-3 space-y-1.5 text-xs text-dark">
                    {c.specs.map((x, i) => <li key={x} className="flex items-center gap-2 font-bold"><Num n={i + 1} /> {x}</li>)}
                  </ul>
                </div>
                <a href={`tel:${siteConfig.phone.booking1}`} className={`w-full py-2.5 ${c.btnColor} font-extrabold text-xs text-center rounded-xl transition block`}>Book {c.title}</a>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12 min-w-0 text-gray-text leading-relaxed">
            <section className="scroll-mt-20">
              <h2 className="text-2xl sm:text-3xl font-black text-dark mb-5">Agra to Fatehpur Sikri Route Map</h2>
              <div className="h-[320px] sm:h-[420px] rounded-2xl overflow-hidden border border-border">
                <iframe title="Driving route from Agra to Fatehpur Sikri on Google Maps" src="https://maps.google.com/maps?saddr=Agra,+Uttar+Pradesh&daddr=Fatehpur+Sikri,+Uttar+Pradesh&dirflg=d&output=embed" className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <a href="https://www.google.com/maps/dir/?api=1&origin=Agra,+Uttar+Pradesh&destination=Fatehpur+Sikri,+Uttar+Pradesh&travelmode=driving" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-primary hover:underline">
                <MapPin className="w-4 h-4" /> Open route in Google Maps
              </a>
            </section>

            {list.map((s, si) => (
              <section key={s.id} id={s.id} className="scroll-mt-20">
                <h2 className="text-2xl sm:text-3xl font-black text-dark mb-5">{s.h2}</h2>
                <SectionBody section={s} k={`s${si}`} />
              </section>
            ))}

            <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6 space-y-3">
              <h3 className="font-black text-dark text-base">Related Routes &amp; Services</h3>
              <ul className="space-y-2 text-sm">
                {[
                  ["/popular-routes/cab-service-in-agra", "Cab Service in Agra", "Local taxi, sightseeing and transfers"],
                  ["/delhi-to-agra-cab-service", "Delhi to Agra Cab", "Reach Agra from the capital"],
                  ["/agra-to-jaipur-taxi", "Agra to Jaipur Taxi", "Stop at Fatehpur Sikri on the way"],
                  ["/golden-triangle-with-fatehpur-sikri-cab", "Golden Triangle with Fatehpur Sikri", "A five-day tour by private car"],
                ].map(([href, label, note]) => (
                  <li key={href}>
                    <Link href={href} className="text-primary hover:underline font-semibold">{label} →</Link>
                    <span className="text-gray-text ml-2">{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-border">
              <FAQSection faqs={faqs(f)} title="Agra to Fatehpur Sikri Taxi: FAQs" />
            </div>
          </div>

          <div className="lg:col-span-1" id="book">
            <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:[scrollbar-width:thin] space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-primary rounded-2xl p-6 text-white text-center space-y-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <Phone className="w-6 h-6" />
                </div>
                <p className="font-black text-lg">Need Instant Booking?</p>
                <p className="text-xs text-primary-100 leading-relaxed">Call our team for a fare estimate and quick driver assignment.</p>
                <a href={`tel:${siteConfig.phone.booking1}`} className="block w-full py-3 bg-white text-primary font-black text-sm uppercase rounded-xl hover:bg-gray-100 transition">Call {siteConfig.phone.booking1}</a>
              </div>
              <div className="bg-gray-50 p-5 rounded-2xl border border-border space-y-3">
                <h4 className="font-extrabold text-sm text-dark">Why Go India Cab?</h4>
                <ul className="space-y-2 text-xs text-dark font-semibold">
                  {["Instant WhatsApp & Call Booking", "Multiple payment options (Cash/UPI/Cards)", "Clean & sanitized AC vehicles", "Doorstep pickup & drop-off"].map((item, i) => (
                    <li key={item} className="flex items-center gap-2"><Num n={i + 1} /> <span>{item}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
