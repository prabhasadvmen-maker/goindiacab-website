import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enMV: InternationalPage = {
  locale: "en-MV",
  code: "mv",
  country: "Maldives",
  short: "Maldives",
  flag: "🇲🇻",
  lang: "en",
  inlineLinks: true,
  related: ["en-LK", "en-MY", "en-NP", "ar-SA"],
  h1: "Car with Driver in Delhi for Travellers from the Maldives",
  h1Tagline: "Airport, Hospital & Sightseeing Transfers",
  metaTitle: "Car with Driver in Delhi for Maldives Travellers – Airport & Hospital",
  metaDescription:
    "Travelling from Malé to Delhi for treatment, study or a holiday? Book a car with driver for airport pickup, hospital visits and day trips. Fixed INR fares, 24x7 help.",
  metaDescriptionShort: "Airport and hospital transfers in Delhi for Maldivian travellers",
  primaryKeyword: "car with driver in Delhi",
  secondaryKeywords: ["Delhi airport pickup", "hospital transfer Delhi", "private car Delhi for medical visit"],
  intro:
    "Many Maldivian families come to Delhi for hospital treatment, follow-up visits or study, and stay for weeks. Book an airport pickup, a car for hospital days, or a weekend trip to the Taj Mahal, with the fare agreed in advance. [Message us on WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Getting around Delhi when you come from the Maldives",
      blocks: [
        p("For many people in the Maldives, Delhi is the city of hospitals and specialists. A typical trip includes an airport arrival with a patient who may be tired or unwell, several days of appointments across the city, tests at different centres, and sometimes a hotel or apartment far from the hospital. Public transport and app taxis can work, but they are hard to rely on when you have a fixed appointment time or are travelling with an elderly parent."),
        p("**Go India Cab** is a Delhi taxi company that provides cars with professional drivers by the trip, by the day or by the week. We do not arrange medical treatment or hospital admissions, and we have no partnership with any hospital. What we do is make sure you reach the hospital, the pharmacy and the airport on time, in a clean car, at a price you know in advance."),
      ],
    },
    {
      kind: "why",
      heading: "Why a pre-booked car helps on a medical trip",
      blocks: [
        ul(
          "**Arrival without stress** – the driver meets you at the airport and helps with bags; you go straight to your hotel or the hospital.",
          "**Waiting time included** – on a day package the car waits while you see the doctor or complete tests.",
          "**Space for a wheelchair or walker** – tell us in advance and we send a larger car such as an Ertiga or Innova.",
          "**Same driver for several days** – on request, so the patient sees a familiar face.",
          "**Known price** – fares in Indian rupees, with tolls and parking shown before you confirm.",
          "**24x7 support** by phone and WhatsApp in English."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Airport pickup at Delhi IGI",
      blocks: [
        p("Flights from Malé arrive at **Indira Gandhi International Airport (IGI)**; international arrivals normally use **Terminal 3**. Send us your flight number and the number of passengers and bags. If a patient needs help walking, mention it so the driver can wait close to the exit and help with luggage."),
        ol(
          "Complete immigration and customs. Keep hospital letters and prescriptions in your hand luggage.",
          "Switch on your phone and message us on WhatsApp; the driver's number is in your confirmation.",
          "Meet the driver at the arrivals pickup area outside the terminal.",
          "Travel time to south Delhi hospitals or hotels is usually 30 to 60 minutes depending on traffic."
        ),
        p("For the return journey, we suggest leaving for the airport at least three and a half hours before an international departure, more if you are travelling with a patient who needs assistance at the airport."),
      ],
    },
    {
      kind: "city",
      heading: "Hospital days and city travel",
      blocks: [
        p("Delhi's large private hospitals are spread across south Delhi, Saket, Okhla, Gurgaon and Noida. A single day can include a consultation in one place, a scan in another and a pharmacy visit near your hotel. Booking a **local package** is the simplest way to handle this: the car is yours for 8 hours and 80 km, or 10 hours and 100 km, and waits between stops."),
        h3("How Maldivian families usually plan"),
        ul(
          "**Arrival day:** one-way airport pickup.",
          "**Appointment days:** a full-day local package, so the car waits through long OPD queues.",
          "**Rest days:** no booking, or a short one-way ride to a market.",
          "**Departure day:** one-way airport drop timed around your flight."
        ),
        p("If your hospital is in Gurgaon or Noida, see our [taxi service in Gurgaon](/taxi-service-in-gurgaon) and [cab service in Noida](/popular-routes/cab-service-in-noida) pages for local details. For general city travel, see [cab service in Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Where to stay: choosing a base close to your hospital",
      blocks: [
        p("Delhi traffic can turn a 10 km ride into an hour, so where you stay matters as much as which car you book. Families on a medical trip usually choose a guest house, service apartment or hotel within a short drive of the hospital rather than a central tourist area."),
        ul(
          "**South Delhi (Saket, Malviya Nagar, Sheikh Sarai, Okhla):** close to several large private hospitals, with many service apartments and markets.",
          "**Lajpat Nagar and Jangpura:** central, well connected, with grocery shops and eateries used to long-stay visitors.",
          "**Gurgaon:** a good base if your hospital is there; roads are wide but peak-hour traffic on NH-48 is heavy.",
          "**Near the airport (Aerocity, Mahipalpur):** convenient for very short visits or overnight stays before an early flight."
        ),
        p("If you are unsure, tell us your hospital and the hotel you are considering. We can tell you roughly how long the drive takes at appointment time, which is often more useful than the distance."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling with an elderly or recovering patient",
      blocks: [
        p("Long flights, medication schedules and Delhi's weather can make a hospital trip tiring. A few simple arrangements help:"),
        ul(
          "Book the car to arrive 15 minutes before you need to leave, so nobody has to rush down the stairs or lift.",
          "Ask for the air-conditioning to be set gently; patients recovering from surgery may feel cold quickly.",
          "Carry water, a light snack and any medicines in a small bag in the car, not in the boot.",
          "For long drives, ask the driver to stop every hour or so for a short break.",
          "Keep a copy of prescriptions and hospital contact numbers on your phone and on paper."
        ),
        p("The driver is there to drive safely and help with bags. He is not a medical attendant, so please travel with a family member or carer if the patient needs physical support."),
      ],
    },
    {
      kind: "other",
      heading: "Everyday errands during a long stay",
      blocks: [
        p("A long stay in Delhi also means groceries, pharmacies, money exchange and the occasional break from hospital routine. A short local package covers several of these in one outing. Families from the Maldives often like Delhi's large markets, such as Lajpat Nagar, Sarojini Nagar and Karol Bagh, for clothes and household items to take home, and the malls in Saket and Vasant Kunj for an air-conditioned afternoon."),
        p("If you are flying home with extra luggage, mention it when booking the airport drop so we send a car with enough boot space."),
      ],
    },
    {
      kind: "other",
      heading: "Local package prices",
      blocks: [
        p("These are our published rates in Indian rupees. The booking box at the top of the page shows the exact amount for your date and car."),
        localRates(EN_RATES),
        p("Hospital parking is usually paid by the hour and is added to the bill at actual cost. Night charges apply only when you keep the car late, and they are listed in your quote."),
      ],
    },
    {
      kind: "outstation",
      heading: "Short trips out of Delhi between appointments",
      blocks: [
        p("Treatment often comes with a few free days, and many families use one of them for a trip. Choose something that suits the patient's energy: a long day on the road is tiring, so start early and keep plans flexible."),
        table(
          ["Trip", "Approx. distance", "Suitable as", "Notes"],
          [
            ["[Agra – Taj Mahal](/delhi-to-agra-cab-service)", "230 km each way", "Long day trip", "Closed on Fridays; ask at the entrance about wheelchair access"],
            ["[Jaipur](/delhi-to-jaipur-cab)", "280 km each way", "Overnight trip", "Amber Fort has steep ramps; jeeps go up to the fort"],
            ["[Rishikesh and Haridwar](/delhi-to-rishikesh-cab)", "240 km", "Two-day trip", "Cooler air and the Ganga riverside"],
            ["Gurgaon malls / Noida", "30–40 km", "Half day", "Easy outing with air-conditioning throughout"],
          ],
          "Distances are approximate. Check opening days and accessibility at each site before you go."
        ),
        outstationRates(EN_RATES),
        p("Read the [Delhi to Agra one-day trip guide](/delhi-to-agra-one-day-trip-guide) for a timetable that leaves room for rest."),
      ],
    },
    {
      kind: "other",
      heading: "Choosing a vehicle for patients and families",
      blocks: [
        ul(
          "**Sedan:** one patient and one attendant with two bags. The front seat slides back for more legroom.",
          "**Ertiga:** easier to get in and out of than a low sedan; room for a folded wheelchair.",
          "**Innova or Innova Crysta:** higher seats and more space for a family of four to six with a wheelchair.",
          "**Tempo Traveller:** for large family groups visiting a patient; see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("We do not provide ambulances or medical equipment. If a patient needs a stretcher, oxygen or medical staff during the transfer, please book an ambulance through the hospital instead."),
      ],
    },
    {
      kind: "other",
      heading: "Practical information for Maldivian visitors",
      blocks: [
        ul(
          "**Visa and medical documents:** check the latest Indian entry rules for Maldivian citizens with the Indian High Commission in Malé or the official portal, indianvisaonline.gov.in. Carry the hospital's invitation letter if you are travelling for treatment.",
          "**Time difference:** India is 30 minutes ahead of the Maldives.",
          "**Weather:** Delhi winters (December–January) are cold, sometimes below 8°C at night, which surprises visitors from a tropical climate. Pack a warm jacket; summers (May–June) go above 40°C.",
          "**Air quality:** in November and December Delhi's air can be poor; patients with breathing problems should ask their doctor about masks.",
          "**Money:** fares are in Indian rupees; carry some cash for small purchases, as not every shop accepts foreign cards."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Long stays: weekly planning",
      blocks: [
        p("Some treatments last several weeks. In that case, send us your appointment schedule on WhatsApp and we quote each day, so you know the total for the week. You can add or cancel days as the doctor's plan changes. Shorter rides on non-appointment days can be booked one at a time."),
        p("We also help visiting relatives: an airport pickup for a family member who arrives later, or a drop back to the airport for someone who has to return to Malé earlier."),
      ],
    },
    {
      kind: "other",
      heading: "Students from the Maldives in Delhi",
      blocks: [
        p("Delhi's universities and colleges also attract students from the Maldives. The first journey usually involves heavy luggage and a hostel or flat in an unfamiliar area. Book an Ertiga or Innova from the airport so everything fits in one trip, and send us the address in advance. Parents who come to help settle in often book a local package for the next day to buy bedding, kitchen items and a local SIM card. At the end of the term, an airport drop with extra luggage space makes the trip home easier."),
      ],
    },
    {
      kind: "other",
      heading: "How to book",
      blocks: [
        ol(
          "Enter your pickup and drop points and the date in the search box above, or send us the details on WhatsApp.",
          "Choose a car and check the fare.",
          "Confirm with the advance shown on the booking page; the balance is paid to the driver as agreed.",
          "Receive the driver's name, phone number and car number before the pickup."
        ),
        p("More about how we work with visitors from other countries is on the [international travellers page](/international-cab-service). Visitors from Sri Lanka will find a separate [Sri Lanka page](/en-lk/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Book your Delhi car with driver",
      blocks: [
        p("Tell us your flight, your hospital or hotel, and the days you need a car. We reply with a clear fare so you can focus on the reason for your trip."),
      ],
    },
  ],
  faqs: [
    { question: "Can you pick me up at Delhi Airport and take me straight to the hospital?", answer: "Yes. Share your flight number and the hospital address. The driver tracks your flight and takes you directly to the hospital or your hotel." },
    { question: "Will the car wait while I see the doctor?", answer: "Yes, on a local package of 8 hours and 80 km or 10 hours and 100 km the car waits between stops. Parking is added at actual cost." },
    { question: "Is there space for a wheelchair?", answer: "A folded wheelchair fits in an Ertiga or Innova. Tell us when booking so we send the right car." },
    { question: "Do you provide ambulances?", answer: "No. We provide cars with drivers only. For stretcher or oxygen transfers, book an ambulance through your hospital." },
    { question: "How much is a full day with a car in Delhi?", answer: "An 8-hour, 80 km package starts at ₹2,000 for a sedan, ₹2,500 for an Ertiga and ₹3,000 for an Innova." },
    { question: "Can the same driver come every day?", answer: "We try to assign the same driver for multi-day bookings when you ask for it in advance." },
    { question: "What is the time difference between Malé and Delhi?", answer: "India is 30 minutes ahead of the Maldives." },
    { question: "Can we visit the Taj Mahal during a medical trip?", answer: "Yes, as a long day trip of about 230 km each way. The Taj Mahal is closed on Fridays, and it is best to start early so the patient can rest in the afternoon." },
    { question: "How do I pay?", answer: "Pay the advance shown on the booking page and the balance to the driver as agreed in your confirmation. If your card is declined, contact us on WhatsApp." },
  ],
}
