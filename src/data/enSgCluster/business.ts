import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO } from "@/src/data/enUsCluster/photos"
import { WA, localRatesTable } from "@/src/data/enUsCluster/shared"

export const business: ClusterPage = {
  slug: "delhi-business-travel-airport-transfer",
  navTitle: "Delhi business travel and airport transfer",
  navNote: "Terminal 3 pickups, Gurgaon and Noida meeting days, invoices and timing",
  metaTitle: "Delhi Airport Transfer & Business Car from ₹2,000",
  metaDescription: "Singapore business travellers: Delhi T3 transfers and chauffeur cars for Gurgaon and Noida. Day packages from ₹2,000, drive times and invoices.",
  h1: "Delhi Airport Transfer for Business Travellers",
  h1Tagline: "Meetings in Gurgaon, Noida and Central Delhi",
  ctaHeading: "Book your business travel car",
  primaryKeyword: "delhi airport transfer",
  intro: "A short work trip from Singapore leaves little room for transport problems. This guide is for the traveller who lands at Terminal 3 in the evening, has meetings across **Delhi NCR** next morning and flies home soon after. [Send your schedule](" + WA + ") and get one quote for all of it.",
  quick: {
    q: "What is the best way to get around Delhi on a business trip?",
    a: "Pre-book a **car with driver**. Arrange a flight-tracked pickup at **Terminal 3**, then an hourly package for meeting days: a sedan is **₹2,000 for 8 hours / 80 km** or ₹2,400 for 10 hours / 100 km, with an Innova Crysta from ₹3,500. The car waits between meetings. Tolls, parking and GST are extra where applicable.",
  },
  photos: [PHOTO.airportInnova, PHOTO.airportSign, PHOTO.indiaGateGroup],
  photoAt: [2, 9],
  sections: [
    {
      heading: "Who this is for",
      blocks: [
        p("Consultants, regional managers, engineers on site visits, conference delegates and small delegations travel between Singapore and Delhi all year. Their needs differ from a tourist's: punctuality matters more than scenery, receipts matter at the end, and the plan changes by the hour."),
        p("A chauffeured car solves three problems at once. You do not wait for a new ride after every meeting, your laptop bag and samples stay in one vehicle, and someone who knows the city deals with traffic and parking while you work."),
        p("If your visit is a single trip to one address and back, an app cab may be enough, and we would rather tell you so."),
      ],
    },
    {
      heading: "Arriving at Terminal 3",
      blocks: [
        ol(
          "Share the flight number when booking so the driver can follow delays.",
          "Complete the e-Arrival card within 72 hours before landing.",
          "Clear immigration with your printed e-Visa and collect bags.",
          "Message the driver while still on airport Wi-Fi or roaming.",
          "Meet at the agreed pillar or gate and check the car number."
        ),
        p("Allow 30 to 90 minutes from touchdown to the kerb. Long-haul arrivals cluster, and the e-Visa queue can be slow at night."),
        table(
          ["From T3 to", "Typical drive", "Peak-hour advice"],
          [
            ["Aerocity", "10–15 minutes", "Little affected"],
            ["Gurgaon Cyber City", "30–60 minutes", "Heavy in the morning"],
            ["Golf Course Road", "40–70 minutes", "Allow extra in the evening"],
            ["Connaught Place", "35–60 minutes", "Slow after office hours"],
            ["Noida Sector 62", "60–90 minutes", "Among the longest"],
            ["Greater Noida expo area", "75–120 minutes", "Leave very early for events"],
          ],
          "Traffic changes these figures daily."
        ),
      ],
    },
    {
      heading: "Visa: tourist or business?",
      blocks: [
        p("Meetings, negotiations and trade fairs are business activities. Apply for the **e-Business Visa** rather than the tourist version, and carry the invitation and company documents the official site asks for. Using the wrong category can cause trouble at immigration."),
        p("The official portal is indianvisaonline.gov.in. Apply at least four days before arrival, and much earlier if you can. Our [India visa guide for Singaporeans](/en-sg/india-visa-first-trip-guide-for-singaporeans) explains the process; check the fee for the business category on the portal, since it differs from the tourist fee."),
      ],
    },
    {
      heading: "Hourly packages for meeting days",
      blocks: [
        localRatesTable(),
        p("The package covers the car, fuel and driver for the stated hours and kilometres within Delhi NCR. A second state may mean entry tax: Delhi, Gurgaon (Haryana) and Noida (Uttar Pradesh) are three different jurisdictions, so ask how the quote treats crossing between them."),
        table(
          ["Your day", "Suggested booking"],
          [
            ["Two meetings in Gurgaon", "8 hours / 80 km"],
            ["Gurgaon morning, Noida afternoon", "10 hours / 100 km"],
            ["Expo at Greater Noida and client dinner", "10 hours / 100 km plus extra hours"],
            ["Airport drop only", "Point-to-point transfer"],
          ],
          "Send addresses and we will price the cheaper option."
        ),
        p("Longer explanations and worked budgets are in [private driver cost in India](/en-sg/private-driver-in-india-cost)."),
      ],
    },
    {
      heading: "Knowing the business districts",
      blocks: [
        table(
          ["District", "Typical visitors", "Note"],
          [
            ["Gurgaon: Cyber City, Udyog Vihar", "Tech, consulting, finance", "Building numbers can confuse; share a map pin"],
            ["Gurgaon: Golf Course Road", "Multinational offices", "Evening congestion"],
            ["Noida: Sectors 62, 63, 125–142", "IT and media", "Far from the airport"],
            ["Central Delhi: Connaught Place, Barakhamba", "Government affairs, law, banking", "Parking is limited"],
            ["Chanakyapuri", "Embassies and high commissions", "Security checks"],
            ["Aerocity", "Hotels and conferences", "Ideal for one-night visits"],
            ["Faridabad and Manesar", "Manufacturing", "Allow longer drives"],
          ],
          "Address style varies; a pin is safer than a building name."
        ),
        p("See [taxi service in Gurgaon](/taxi-service-in-gurgaon) and [cab service in Noida](/popular-routes/cab-service-in-noida) for local coverage."),
      ],
    },
    {
      heading: "Planning a day around Delhi traffic",
      blocks: [
        p("Visitors used to Singapore's predictable expressways often schedule meetings too tightly. In Delhi NCR, the same journey can take 35 minutes or 90."),
        ol(
          "Group meetings by district: Gurgaon one day, Noida another.",
          "Leave a 30 to 45 minute buffer between cross-city meetings.",
          "Avoid crossing the region between 8 and 11 AM and 5 and 9 PM.",
          "Schedule calls for the car journeys; keep a headset handy.",
          "Ask the driver each evening when to leave next morning."
        ),
        p("In winter, fog can slow early drives and air quality can be poor. In the monsoon, waterlogging closes some underpasses. Your driver will reroute, but the clock still moves."),
      ],
    },
    {
      heading: "A sample three-day visit",
      blocks: [
        table(
          ["Day", "Plan", "Booking"],
          [
            ["Monday night", "Land, drive to Gurgaon hotel", "Airport transfer"],
            ["Tuesday", "Three meetings in Gurgaon, client dinner", "10 hours / 100 km"],
            ["Wednesday", "Noida plant visit, central Delhi meeting", "10 hours / 100 km"],
            ["Wednesday night", "Drop at T3", "Within package or transfer"],
          ],
          "A pattern only; times depend on flights and addresses."
        ),
        p("In a sedan, two 10-hour packages come to ₹4,800 before transfers, extra km or hours, tolls, parking and GST. In an Innova Crysta, the same two days are ₹8,000."),
      ],
    },
    {
      heading: "Choosing a car for work travel",
      blocks: [
        table(
          ["Travellers", "Car", "Why"],
          [
            ["One executive", "Sedan", "Quiet, economical"],
            ["Senior guest or client host", "Innova Crysta", "Space and comfort"],
            ["Team of three or four", "Ertiga or Innova Crysta", "Room for laptops and cases"],
            ["Delegation of eight or more", "Tempo Traveller", "Arrive together"],
          ],
          "Tell us if you are hosting clients, so the choice suits the occasion."
        ),
        p("Ask for a driver with comfortable English and a quiet cabin if you will take calls. Confidential discussions are best kept for private rooms; a car is not a meeting room."),
      ],
    },
    {
      heading: "Invoices and expense claims",
      blocks: [
        p("Finance teams in Singapore usually want a clear invoice with the service dates and amounts."),
        ol(
          "Give the company name and address when booking.",
          "Ask for each day to be listed separately.",
          "Request tolls and parking to be itemised.",
          "Keep the payment record showing the Singapore-dollar charge.",
          "Note any personal legs so they can be separated."
        ),
        p("We bill in Indian rupees. A 15% advance confirms the booking and the balance is paid as agreed in your confirmation. Your card issuer sets the exchange rate and any foreign fee."),
      ],
    },
    {
      heading: "Safety and reliability",
      blocks: [
        ol(
          "Receive the driver's name, number and vehicle number before arrival.",
          "Match the number plate before you get in.",
          "Do not leave a laptop visible in a parked car.",
          "Keep the helpline saved in your phone and your assistant's.",
          "Report anything that concerns you during the trip, not after."
        ),
        p("Women travelling alone for work can ask about driver arrangements and share their live location with a colleague. It is a sensible habit on any late-night transfer."),
      ],
    },
    {
      heading: "Departing for Changi",
      blocks: [
        p("The return is where schedules fail. A meeting overruns, traffic builds and the flight does not wait. Arrive at Terminal 3 about three hours before an international departure, and count backwards from there."),
        table(
          ["Starting point", "Leave for the airport"],
          [
            ["Aerocity", "3.5 hours before departure"],
            ["Gurgaon", "4.5 hours before departure in peak traffic"],
            ["Central Delhi", "4.5 hours before departure in peak traffic"],
            ["Noida", "5 hours before departure in peak traffic"],
          ],
          "Includes a traffic buffer. Off-peak journeys need less."
        ),
        p("Put luggage in the car in the morning, check out of the hotel early and let the driver take you straight from the last meeting."),
      ],
    },
    {
      heading: "Executive assistants: booking for someone else",
      blocks: [
        p("Much business travel is arranged by an assistant in Singapore who never sees Delhi. A complete brief prevents late-night phone calls."),
        ol(
          "Traveller's name, mobile and WhatsApp number.",
          "Both flight numbers and dates.",
          "Hotel and every meeting address with map pins.",
          "Meeting times, marked with which are fixed.",
          "Vehicle preference and number of bags.",
          "Billing details and the person who approves extra hours."
        ),
        p("Ask for the driver's details the day before, forward them to the traveller and keep a copy. Remember that Delhi is two and a half hours behind Singapore when you schedule a check-in call."),
      ],
    },
    {
      heading: "Using the one free day",
      blocks: [
        p("If the schedule leaves a gap, the city and its surroundings repay it. A half day covers Humayun's Tomb, Qutub Minar or Old Delhi. A full day can reach Agra: our [Taj Mahal day trip guide](/en-sg/taj-mahal-day-trip-from-delhi) shows the hour-by-hour plan."),
        p("With a long weekend, consider [Jaipur and Rajasthan](/en-sg/jaipur-rajasthan-road-trip), or the [Golden Triangle](/en-sg/golden-triangle-tour-with-driver-from-singapore). Book leisure days as separate lines so that company and personal costs stay apart."),
      ],
    },
    {
      heading: "Conferences, exhibitions and delegations",
      blocks: [
        p("Large events at Greater Noida, Pragati Maidan, Aerocity and the Dwarka convention centre create their own traffic. Delegations work best with one person holding the schedule."),
        table(
          ["Need", "Arrangement"],
          [
            ["Different arrival flights", "Separate pickups or a shared vehicle by time slot"],
            ["Hotel to venue shuttle", "Fixed timings with a named contact"],
            ["VIP or speaker", "Dedicated Innova Crysta"],
            ["Evening networking", "Extended hours agreed in advance"],
            ["Departures", "Pickup list shared the night before"],
          ],
          "Vehicle availability is tighter during major shows; book early."
        ),
      ],
    },
    {
      heading: "Private car, app cab, metro or hotel car",
      blocks: [
        table(
          ["Option", "Strength", "Limit"],
          [
            ["Pre-booked car with driver", "Waits, predictable cost, one vehicle", "Pay for the block of hours"],
            ["App cab", "Cheap single rides", "Waiting and surge; pickup confusion"],
            ["Airport Express metro", "Fast to central Delhi", "Not for heavy bags or late nights"],
            ["Hotel car", "Convenient at the door", "Usually the highest price"],
          ],
          "Many travellers mix a transfer, a package day and the metro."
        ),
      ],
    },
    {
      heading: "Small things that save a working day",
      blocks: [
        h3("Connectivity"),
        p("Set up roaming before departure and keep WhatsApp working; drivers, hosts and reception desks use it. Carry a car charger cable for your phone."),
        h3("Security desks"),
        p("Many office parks require photo ID and pre-registration. Send your host your passport name a day ahead and keep the passport or a copy with you."),
        h3("Holidays"),
        p("India's public holidays differ from Singapore's and vary by state. Ask your host before booking flights around Holi, Deepavali and national holidays."),
        h3("Water and meals"),
        p("Keep sealed water in the car. On a packed day, ask the driver to stop for a quick meal near the next meeting rather than after it."),
      ],
    },
    {
      heading: "How to book",
      blocks: [
        ol(
          "Send flights, addresses and meeting times in one message.",
          "Receive a quote with each day listed.",
          "Confirm with the advance.",
          "Get driver and car details before departure from Changi.",
          "Message changes as soon as your schedule moves."
        ),
        p("General rates and family travel are covered on the main [Delhi taxi with driver for Singapore travellers](/en-sg/private-car-with-driver-delhi-india) page."),
      ],
    },
  ],
  faqs: [
    { question: "How much is a Delhi airport transfer?", answer: "It is quoted for your address, vehicle and time. Send the flight number and hotel for an exact figure." },
    { question: "Will the driver wait if my flight is late?", answer: "Share the flight number so arrival can be tracked. Ask about waiting terms when booking." },
    { question: "How much is a car for a full business day?", answer: "A sedan is ₹2,000 for 8 hours and 80 km or ₹2,400 for 10 hours and 100 km. An Innova Crysta is ₹3,500 or ₹4,000." },
    { question: "Can the car go from Gurgaon to Noida in the same day?", answer: "Yes. Choose the 10 hour package and ask how state entry tax is handled." },
    { question: "Which visa do I need for meetings?", answer: "The e-Business Visa. Apply on the official government portal with the documents it lists." },
    { question: "Can you provide a company invoice?", answer: "Yes. Send company details when booking." },
    { question: "Do drivers speak English?", answer: "Levels vary. Request an English-comfortable driver." },
    { question: "Can I book for a delegation?", answer: "Yes, with several cars or Tempo Travellers. Share arrival times and the event schedule." },
    { question: "How early should I leave for my flight?", answer: "Reach Terminal 3 about three hours before departure, and add a generous traffic buffer." },
    { question: "Can I add extra hours during the day?", answer: "Yes, at the published extra rates. Agree them before the day starts." },
    { question: "Is night pickup available?", answer: "Yes. Ask whether a night charge applies to your arrival time." },
    { question: "What if my meetings change?", answer: "Message us or the driver. The route can change, and any effect on the fare is explained." },
  ],
  related: [],
}
