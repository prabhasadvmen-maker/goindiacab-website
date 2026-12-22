import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER } from "./helpers"

export const SIGHTSEEING = mk({
  slug: "chandigarh-sightseeing-taxi",
  name: "Chandigarh sightseeing taxi",
  h1: "Chandigarh Sightseeing by Cab: Rock Garden, Sukhna and More",
  tagline: "A Planned Day Across the Tricity",
  metaTitle: "Chandigarh Sightseeing Cab: Half & Full-Day Plans",
  metaDescription: "Book a Chandigarh sightseeing taxi for Rock Garden, Sukhna Lake, Rose Garden and Sector 17. Choose a half-day or full-day plan with a driver who waits.",
  keywords: ["chandigarh sightseeing taxi", "chandigarh sightseeing cab", "chandigarh local sightseeing by car", "rock garden sukhna lake cab", "chandigarh one day tour taxi"],
  intro: "Chandigarh is a city that rewards a plan. The best places are spread over three towns, the early morning and the evening are the best hours for the lake and the gardens, and parking at the busiest spots decides how much walking you do. A sightseeing taxi solves the logistics: a driver who knows the order, who waits while you look around, and who keeps your bags and your water in the car. This page lays out the main sights, a half-day and a full-day route, the timings that work, and what to expect from a driver on a sightseeing booking.",
  quick: { q: "What should I see in Chandigarh in one day by taxi?", a: "A good one-day plan covers the **Rock Garden**, **Sukhna Lake** and the **Capitol Complex** in the morning, lunch near **Sector 17**, and the **Zakir Hussain Rose Garden** or **Pinjore Gardens** in the afternoon. Book a full-day car so that the driver waits at every stop." },
  cover: COVER.chd,
  mapFrom: "Rock+Garden+Chandigarh",
  mapTo: "Sukhna+Lake+Chandigarh",
  mapTitle: "Rock Garden to Sukhna Lake",
  ctaLabel: "Book a Sightseeing Taxi",
  serviceName: "Chandigarh sightseeing taxi",
  crumb: "Chandigarh sightseeing taxi",
  vehiclesTitle: "Cars for a Sightseeing Day",
  faqTitle: "Chandigarh sightseeing taxi: frequently asked questions",
  offers: ["Half-day sightseeing", "Full-day sightseeing", "Pinjore and Morni day trip", "Evening city tour"],
  photos: { 1: CP.guestsDriver, 8: CP.vanFront },
  links: ["local-taxi-service-in-chandigarh", "chandigarh-tricity-cab-service", "family-tour-cab-in-chandigarh", "chandigarh-to-kasauli-cab-service", "ertiga-on-rent-in-chandigarh", "chandigarh-railway-station-taxi"],
  sections: [
    { heading: "Why sightseeing in Chandigarh needs a plan", blocks: [
      p("Chandigarh was designed as a modern capital, and its sights reflect that. Instead of a single old centre, you have a set of separate places: a garden made of industrial scrap, a man-made lake, the Capitol Complex designed by Le Corbusier, a rose garden, and a handful of markets. Each is a short drive from the next, but the roads are wide and the walking distances inside the sights are long."),
      p("In summer the heat makes midday sightseeing hard. In winter the days are short. A planned route that visits the lake at dawn and the markets in the evening makes better use of the day than a random order. That is what a sightseeing taxi provides."),
    ]},
    { heading: "The main sights and what to expect", blocks: [
      table(["Sight", "Where", "Time to allow", "Good to know"], [
        ["Rock Garden", "Sector 1", "1.5 to 2 hours", "Sculptures from industrial and household waste; arrive early"],
        ["Sukhna Lake", "Sector 1", "1 to 1.5 hours", "Walk or boat; sunrise and sunset are best"],
        ["Capitol Complex", "Sector 1", "1 hour", "Access rules apply; check the current visiting process"],
        ["Zakir Hussain Rose Garden", "Sector 16", "1 hour", "Best in February and March when roses bloom"],
        ["Sector 17 Plaza", "Sector 17", "1.5 to 2 hours", "Pedestrian market; good for an evening"],
        ["Museums and art galleries", "Sector 10", "1 to 2 hours", "Check days and timings before you go"],
        ["Pinjore Gardens", "Near Panchkula", "1.5 to 2 hours", "A Mughal-style terraced garden, about 20 km away"],
        ["Morni Hills", "Panchkula district", "Half a day", "A quiet hill area, about 40 km away"],
      ], "Timings and access rules change; check before you travel."),
    ]},
    { heading: "A half-day sightseeing route", blocks: [
      p("A half-day booking of about four to five hours fits a traveler with a morning or an afternoon free. The route below keeps the driving short and the stops useful."),
      ol(
        "**Rock Garden.** Reach it when it opens, before the crowd and the heat.",
        "**Sukhna Lake.** A short drive from the Rock Garden; walk part of the promenade.",
        "**Capitol Complex view.** If you have permission, see the buildings; if not, the surrounding area still shows the architecture.",
        "**Breakfast or an early lunch in Sector 17.** The plaza has many places to eat."
      ),
      p("This route covers perhaps 15 to 20 km, so it is a gentle morning. Ask the driver to take you to the lake first if you prefer to walk in the cooler hours."),
    ]},
    { heading: "A full-day sightseeing route", blocks: [
      p("A full-day booking of eight to ten hours covers the city and one nearby destination."),
      ol(
        "**Morning:** Rock Garden and Sukhna Lake.",
        "**Midday:** Lunch in Sector 17 and a walk through the plaza.",
        "**Afternoon:** The Zakir Hussain Rose Garden and the museums, or a drive to Pinjore Gardens.",
        "**Evening:** Elante Mall in Industrial Area for shopping and dinner, or a stroll on the lakefront."
      ),
      p("The full day covers about 45 to 70 km, depending on the side trip. A full-day booking is better than several half-day rides, because the driver waits at each stop and you do not search for a car each time."),
    ]},
    { heading: "Tricity and nearby add-ons", blocks: [
      h3("Pinjore Gardens and Panchkula"),
      p("The gardens at Pinjore are a classic Mughal terraced layout with fountains and a small zoo. They are best in the morning or late afternoon. Panchkula also has the Chandimandir area, and the road continues to Kalka and the hills."),
      h3("Mohali and the cricket stadium"),
      p("Mohali has a major cricket stadium and the Phase 8 markets. Sports visitors sometimes add a stadium visit to their schedule, though access depends on events."),
      h3("Morni Hills"),
      p("Morni is a hill area in the Panchkula district with a lake and quiet forest roads. It suits a family that wants a calm half-day away from the city. The roads are narrower, so a smaller car is easier."),
      p("For a longer excursion, see our [Chandigarh to Kasauli cab service](/chandigarh-to-kasauli-cab-service) page, which covers a hill-station day trip."),
    ]},
    { heading: "Best time of day and year", blocks: [
      table(["When", "What works", "Tip"], [
        ["Early morning", "Sukhna Lake and the Rock Garden", "Cooler air and thinner crowds"],
        ["Late morning", "Capitol Complex and museums", "Check opening days before you go"],
        ["Afternoon", "Indoor places and the markets", "Avoid long outdoor walks in summer"],
        ["Evening", "Sector 17, the lakefront and Elante", "Good for dinner and shopping"],
      ], "General suggestions; opening hours change."),
      p("The best months are February to April and October to November. The Rose Garden is at its prettiest in February and March, and the Rose Festival is usually held around then. In winter, mornings can be foggy, so a slightly later start suits."),
    ]},
    { heading: "Sightseeing with children and elders", blocks: [
      p("Chandigarh is friendly for families because the sights are open, the roads are wide and the pace is easy. Children enjoy the sculptures at the Rock Garden and the boats on the lake. Elders enjoy the gardens, but the walking inside the Rock Garden is long, and a few steps are uneven."),
      p("Tell us at booking if anyone has trouble walking. We will suggest the shorter routes, the best drop-off points and a car with easy steps. Carry water and hats in summer, and a light jacket in winter."),
    ]},
    { heading: "Choosing a car for sightseeing", blocks: [
      table(["Car", "Suits", "Notes"], [
        ["Sedan", "1 to 3 people", "Easiest to park at crowded spots"],
        ["Ertiga or Carens", "A family of up to 6", "Space for bags, strollers and shopping"],
        ["Innova Crysta", "Elders and a long day", "Higher seat and easier entry"],
        ["Tempo Traveller", "Groups of 9 to 12", "School and family groups; confirm seats"],
      ], "We confirm the exact car when your booking is accepted."),
      p("For larger groups, see our [Tempo Traveller on rent in Chandigarh](/tempo-traveller-on-rent-in-chandigarh) page."),
    ]},
    { heading: "What the fare shows", blocks: [
      p("A sightseeing booking is usually priced on hours and kilometers. The quote shows these separately, so you can see what you are paying for."),
      ol(
        "**The base charge** for the hours or the plan you choose.",
        "**Extra kilometers or hours,** if you go beyond the plan.",
        "**Parking** at paid lots near the sights.",
        "**Entry tickets,** which are separate from the cab fare.",
        "**GST** as applicable."
      ),
      p("We do not print a sightseeing fare on this page, because it depends on the plan and the date. Enter your pickup in the search box and choose Hourly Rentals to see the fare."),
    ]},
    { heading: "How to book your sightseeing taxi", blocks: [
      ol(
        "Enter your pickup in the search box and choose Hourly Rentals.",
        "Pick a half-day or full-day plan and a car.",
        "Read the fare lines and pay the advance to confirm.",
        "Send your list of places and any special need.",
        "Receive the driver's name, phone number and car plate before the day."
      ),
      p("For the whole range of services, see the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page or our [local taxi service in Chandigarh](/local-taxi-service-in-chandigarh) page."),
    ]},
  ],
  faqs: [
    { question: "What is the best way to see Chandigarh in one day?", answer: "Book a full-day taxi and visit the Rock Garden and Sukhna Lake in the morning, lunch in Sector 17, and the Rose Garden or Pinjore Gardens in the afternoon." },
    { question: "How long does a Chandigarh sightseeing tour take?", answer: "A half-day tour takes four to five hours and a full-day tour takes eight to ten hours. The time depends on how many places you want to see and how long you stay at each." },
    { question: "Can I book a sightseeing taxi by the hour?", answer: "Yes. Choose the Hourly Rentals tab in the search box to compare plans for your date. An hourly car suits a day with several stops." },
    { question: "Is the Capitol Complex open to visitors?", answer: "Access to the Capitol Complex is controlled, so check the current visiting process before you go. Your driver can show you the surrounding area even if entry is not possible." },
    { question: "When is the best time to visit the Rose Garden?", answer: "February and March are the best months, when the roses bloom. The Rose Festival is usually held around that time." },
    { question: "Can I add Pinjore Gardens to the sightseeing plan?", answer: "Yes. Pinjore is about 20 km from Chandigarh and fits an afternoon on a full-day booking. Tell us when you book, so that the plan includes it." },
    { question: "Are entry tickets included in the taxi fare?", answer: "No. Entry tickets are separate from the cab fare, and parking is shown as its own line where it applies." },
    { question: "Which car is best for sightseeing with elders?", answer: "An Innova Crysta has a higher seat and easier entry, and an Ertiga also works. Tell us if anyone has trouble walking, and we will plan the drop points." },
    { question: "Can I book a sightseeing taxi for a school or family group?", answer: "Yes. A Tempo Traveller seats up to twelve. Send the number of people and the date, and we confirm the vehicle and the fare." },
    { question: "Do drivers wait at each stop?", answer: "Yes. On a sightseeing booking the driver waits while you look around and keeps your bags in the car. Agree a rough time for each stop at the start of the day." },
  ],
})
