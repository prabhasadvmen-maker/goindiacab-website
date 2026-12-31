import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO, TPH } from "@/src/data/enUsCluster/photos"
import { WA, localRatesTable, outstationRatesTable } from "@/src/data/enUsCluster/shared"

export const punjab: ClusterPage = {
  slug: "delhi-to-punjab-taxi-from-uk",
  navTitle: "Delhi to Punjab taxi",
  navNote: "Airport to village, pind or city: routes, fares, luggage and family timing",
  metaTitle: "Delhi to Punjab Taxi Fare from ₹8,896 | UK Visitors",
  metaDescription:
    "Delhi to Punjab taxi for UK families: Amritsar sedan ₹8,896 one way. Jalandhar, Ludhiana and village drops by Go India Cab, with timings and FAQs.",
  h1: "UK Families: Book a Delhi to Punjab Taxi",
  ctaHeading: "Tell us which village or city you are heading to",
  primaryKeyword: "delhi to punjab taxi",
  intro:
    "For thousands of families in Southall, Smethwick, Leicester, Bradford and Glasgow, the trip home does not end at Delhi airport. There are still several hours of road before the gate of the family house. This guide explains how a **Delhi to Punjab taxi** works, what it costs, how much luggage fits and how to plan the drive after a long flight.",
  quick: {
    q: "How much is a taxi from Delhi to Punjab?",
    a: "A **one-way sedan from Delhi to Amritsar is ₹8,896** and a two-day round trip is **₹13,024**. For Jalandhar, Ludhiana, Hoshiarpur, Moga or a village address, outstation fares start at **₹11 per km** in a sedan, **₹14** in an Ertiga and **₹16** in an Innova Crysta, confirmed in a written quote.",
  },
  photos: [PHOTO.airportInnova, PHOTO.airportWelcome, TPH.banglaSahib],
  photoAt: [2, 13],
  sections: [
    {
      heading: "Why so many UK families drive from Delhi",
      blocks: [
        p("Punjab has its own international airports, and some travellers fly straight into Amritsar. Yet Delhi remains the busier gateway, with far more flight choices from London and more one-stop options from Manchester and Birmingham through the Gulf and Europe. Fares can differ a great deal between the two, especially around December, and a family of five may save enough by landing in Delhi to cover the road journey several times over. It is worth pricing both before you book."),
        p("There is a practical side too. A car from Delhi takes you to the exact door, not to another airport an hour or two from the house. Nobody in the village needs to borrow a vehicle or lose a night collecting you. Suitcases go into the boot once and come out once. For grandparents who find a second flight and a second baggage belt tiring, one seat in one car is often the gentler choice."),
        p("The drive is also part of coming home. The fields after Ambala, the gurdwara domes beside the highway, the first roadside stall selling fresh sugarcane juice: for many people who grew up in Britain, this is the stretch where the holiday begins to feel like Punjab."),
      ],
    },
    {
      heading: "Delhi to Punjab: distances and driving times",
      blocks: [
        p("The main road north from the capital is **NH-44**, the old Grand Trunk Road. It passes Sonipat, Panipat, Karnal, Kurukshetra and Ambala, then splits: straight on for Ludhiana, Jalandhar and Amritsar, or right for Chandigarh and Mohali. Distances below are approximate and measured from the Delhi airport side."),
        table(
          ["Destination", "Approx. distance", "Usual driving time", "Route page"],
          [
            ["Chandigarh / Mohali", "260 km", "4–5 hrs", "[Delhi to Chandigarh](/delhi-to-chandigarh-cab)"],
            ["Patiala", "250 km", "4–5 hrs", "Quote on request"],
            ["Ludhiana", "320 km", "5–6 hrs", "[Delhi to Ludhiana](/delhi-to-ludhiana-cab-service)"],
            ["Phagwara", "360 km", "6–7 hrs", "Quote on request"],
            ["Jalandhar", "385 km", "6–7 hrs", "[Delhi to Jalandhar](/delhi-to-jalandhar-cab-service)"],
            ["Hoshiarpur", "400 km", "7–8 hrs", "Quote on request"],
            ["Amritsar", "460 km", "7–9 hrs", "[Delhi to Amritsar](/delhi-to-amritsar-cab-service)"],
          ],
          "Approximate. Fog, farm traffic, road works and meal stops can add an hour or more."
        ),
        p("A village address can sit 10 to 30 km off the highway, on roads that are narrow and busy with tractors. Send us the village name, the nearest town, the district and, best of all, a map pin shared by a relative. That one message removes most of the guesswork from both the fare and the arrival time."),
      ],
    },
    {
      heading: "What the fare looks like",
      blocks: [
        p("Two kinds of price apply. Popular routes such as Delhi to Amritsar have a published fare. Everything else, including most village drops, is worked out on distance at the outstation rate for the car you choose."),
        table(
          ["Delhi to Amritsar", "Fare", "Suits"],
          [
            ["One-way sedan", "₹8,896", "Two travellers with two large cases"],
            ["Two-day round trip, sedan", "₹13,024", "A short visit with an overnight stay"],
          ],
          "Published sedan fares. Larger cars are quoted separately."
        ),
        outstationRatesTable(),
        p("A one-way outstation booking is not simply the one-way distance multiplied by the per-km rate, because the car has to get back to Delhi. Your written quote shows exactly how that return is charged, so compare like with like if another firm gives you a figure over the phone. Ask whether tolls on NH-44, Punjab state entry tax, parking, driver allowance and GST are inside the number or added later."),
        p("We quote in Indian rupees. If you pay by card, your UK bank converts the amount to sterling and may add a foreign transaction fee, so it is worth using a card that does not. The booking page shows the payment methods available, and a **15% advance** confirms the car."),
      ],
    },
    {
      heading: "Landing in Delhi and finding your driver",
      blocks: [
        p("Flights from the UK arrive at **Terminal 3 of Indira Gandhi International Airport**, many of them in the early hours or late at night. Before you fly, send us your flight number and arrival date. Remember that an evening departure from Heathrow usually lands the **next morning** in India, and a wrong date is the most common airport mix-up of all."),
        ol(
          "Switch your phone on and connect to airport Wi-Fi or roaming.",
          "Clear immigration with your [visa](/en-gb/india-visa-for-uk-citizens) or OCI card, then collect every case.",
          "Message the driver on the number in your confirmation as you reach customs.",
          "Walk out to the agreed meeting point in arrivals; do not accept a lift from anyone who approaches you.",
          "Check the car number against your confirmation before loading."
        ),
        p("Allow roughly an hour to an hour and a half from touchdown to the car, and longer when several wide-bodied flights land together. Our guide to the [Delhi airport taxi](/en-gb/delhi-airport-taxi-from-uk) covers the meeting process, mobile signal and waiting time in more detail."),
      ],
    },
    {
      heading: "Should you drive straight through or sleep first?",
      blocks: [
        p("Most families want to keep going, and on a daytime arrival that usually works well. You reach Ludhiana or Jalandhar by afternoon, eat with relatives and sleep at home. A very early landing is also fine, since the road out of Delhi is quiet before the office rush and you meet the daylight around Karnal."),
        p("A late-night arrival in December or January is different. Dense fog can settle across Haryana and Punjab after dark, and visibility can fall to a few metres. In that case we suggest a hotel near the airport and a start after the fog begins to lift. It costs one room and saves a stressful crawl up the highway with sleeping children in the back."),
        p("Think about the oldest person in the party. If they have been awake for 20 hours, have swollen ankles or take medicines at set times, a break near the airport is kinder than a seven-hour drive. Tell us which you prefer and we will set the pickup time to match."),
      ],
    },
    {
      heading: "Choosing a car when the suitcases are enormous",
      blocks: [
        p("Anyone who has packed for a Punjab visit knows the allowance gets used to the last kilo: gifts, chocolates, clothes for a wedding, something specific an aunt asked for. Count cases before you count people."),
        table(
          ["Vehicle", "Comfortable load for this route", "Good for"],
          [
            ["Dzire / Etios sedan", "2 people, 2 large cases", "A couple or a solo traveller"],
            ["Maruti Ertiga", "3–4 people, 3 large cases", "A small family"],
            ["Innova Crysta", "4–5 people, 4–5 large cases with carrier", "Parents, children and gifts"],
            ["Tempo Traveller", "6 or more people with all bags", "Two households or a wedding party"],
          ],
          "A guide only. Case sizes vary, so send us a photo of the pile if unsure."
        ),
        p("A roof carrier can be arranged on some vehicles if you ask when booking. It should not be assumed. In winter or monsoon, ask that carrier luggage be covered. Keep passports, cash, jewellery and medicines in a small bag inside the cabin with you, not in the boot and never on the roof."),
        p("For larger groups, see [Tempo Traveller hire from Delhi](/tempo-traveller-on-rent-in-delhi). For long comfort, the [Innova Crysta](/delhi-to-agra-innova-crysta-taxi) is the car most families settle on."),
      ],
    },
    {
      heading: "Village drops: the details that matter",
      blocks: [
        p("City addresses are easy. A house in a pind outside Nakodar, Jagraon or Phillaur needs a little more care, particularly after dark when signboards are hard to read."),
        ol(
          "Share a live location or map pin from a relative who is at the house.",
          "Give one local phone number that will be answered during the drive.",
          "Name a landmark: a gurdwara, school, petrol pump or water tank.",
          "Tell us if the final lane is too narrow for a larger vehicle.",
          "Say whether someone will meet the car on the main road."
        ),
        p("Drivers from Delhi know the highways well but cannot know every village lane. A relative who comes to the turn-off on a scooter is still the best navigation system in Punjab."),
      ],
    },
    {
      heading: "Stops on the way north",
      blocks: [
        p("The stretch between Delhi and Punjab is one of India's great dhaba roads. Murthal, near Sonipat, is famous for parathas with white butter, and the larger places there have clean toilets and space for families. Around Karnal and Ambala there are more highway restaurants and fuel stations with rest rooms."),
        p("Ask the driver to stop whenever you need to. A break every two to three hours helps with jet lag and stiff legs. After a long flight, be a little careful with the first meal: choose freshly cooked, hot food and sealed water, and leave the richest dishes for a day or two."),
        p("**Kurukshetra**, with the Brahma Sarovar and historic gurdwaras, lies close to the route. **Anandpur Sahib** and **Fatehgarh Sahib** can also be folded into a journey if you plan them in advance. Detours change the distance and therefore the fare, so mention them when you ask for the quote."),
      ],
    },
    {
      heading: "A day in Amritsar",
      blocks: [
        p("**Sri Harmandir Sahib**, the Golden Temple, is the reason many families add Amritsar even when home is elsewhere. It welcomes everyone, charges nothing and is open through the night, with quieter hours very early in the morning. Cover your head, remove shoes and wash your feet before entering, and sit for langar if you can."),
        p("**Jallianwala Bagh** is a few minutes' walk away, and for British-born visitors it can be a sobering place. The **Partition Museum** near the Town Hall tells the story that shaped many families' own histories. The **Attari–Wagah** border ceremony takes place towards sunset; arrangements there can change at short notice, so check it is running before you set out."),
        p("Cars cannot drive up to the temple. The driver drops you at the nearest permitted point, and cycle rickshaws or a short walk cover the rest. Read more about the [Delhi to Amritsar cab](/delhi-to-amritsar-cab-service)."),
      ],
    },
    {
      heading: "Travelling for a wedding",
      blocks: [
        p("Punjab's wedding season runs through the cooler months, and relatives often fly in from Britain on different days. A single plan saves confusion. Make one list with every flight number, arrival time, passenger count and case count, and name one family member who confirms changes."),
        p("We supply cars and drivers, not decoration or event services. Typical needs include airport collections over several days, shuttles between the house, the gurdwara and the banquet hall, shopping runs to Jalandhar or Ludhiana, and the return convoy to Delhi. Book December and early January early, when demand from visiting families is high."),
        p("On the wedding day itself, traffic around popular marriage palaces can be heavy in the evening. Add a margin to each transfer, and do not plan a long drive the morning after a late reception unless you have to."),
      ],
    },
    {
      heading: "Keeping the car while you are in Punjab",
      blocks: [
        p("Some families prefer a one-way drop and then use relatives' vehicles. Others keep the car and driver for a week of visits: the ancestral village, a shopping day, a trip to Anandpur Sahib, lunch with the other side of the family. A round-trip booking with daily use is priced on kilometres and days, with a driver allowance for each night away."),
        p("Be clear about hours. A driver is one person, not a rota, and he needs sleep before a long return to Delhi. If an evening function will finish at 2 am, say so in advance so that the next day can start later. Ask in your quote what the daily minimum kilometres are and how night driving is charged."),
      ],
    },
    {
      heading: "The return journey to Delhi",
      blocks: [
        p("Work backwards from the flight. For an international departure, aim to reach Terminal 3 at least three hours ahead. Add the driving time, then add a generous buffer for fog, a blocked road or a protest on the highway, which does happen. From Jalandhar in winter, many families leave a full 10 to 12 hours before take-off."),
        p("Where the flight leaves early in the morning, it is often wiser to travel to Delhi the previous afternoon and rest near the airport. Keep tickets and passports within reach, and weigh the suitcases before leaving the house, not on the pavement at Departures."),
        p("Indian airports usually admit only passengers with a valid ticket into the terminal, so relatives who ride along will say goodbye at the door. Plan where the car will wait for them, and allow for parking charges."),
      ],
    },
    {
      heading: "Seasons on the Punjab road",
      blocks: [
        table(
          ["Months", "What to expect", "Planning tip"],
          [
            ["October–November", "Pleasant days, festival traffic, smoke after harvest", "Book early around Diwali and Gurpurab"],
            ["December–January", "Cold, fog, wedding season", "Start after sunrise and keep a buffer"],
            ["February–March", "Mild, green fields, mustard flowers", "The easiest driving of the year"],
            ["April–June", "Very hot, long afternoons", "Start at dawn and carry extra water"],
            ["July–September", "Monsoon, waterlogging in places", "Allow extra time on village roads"],
          ],
          "General patterns; check the forecast close to travel."
        ),
        p("British visitors often underestimate a Punjab winter. Houses built to stay cool in summer can feel colder indoors than a centrally heated home in the Midlands. Keep a jumper and a shawl in the cabin bag for the drive."),
      ],
    },
    {
      heading: "Safety and comfort on a long drive",
      blocks: [
        p("Ask the driver to slow down whenever you want; it is your journey. Wear seat belts front and rear. If you are travelling with a baby or small child, bring your own car seat or booster from the UK, because child seats are not something to assume in Indian taxis, and check that the car has the belts your seat needs."),
        p("Note the car number and driver's name and share them with a relative. Keep the confirmation on your phone and on paper in case the battery dies. In an emergency, **112** is India's national emergency number."),
        p("If something is not right, whether it is driving style, a vehicle fault or a disagreement about the route, message us while it is happening so that it can be dealt with that day."),
      ],
    },
    {
      heading: "Delhi days before or after Punjab",
      blocks: [
        p("If there is a spare day in the capital, the car can be booked locally for shopping in Karol Bagh or Lajpat Nagar, a visit to **Gurdwara Bangla Sahib** or **Sis Ganj Sahib**, or a few sights. These are the published local packages:"),
        localRatesTable(),
        p("See our [Delhi taxi service for UK visitors](/en-gb/delhi-taxi-service-for-uk-visitors) for sample day plans, or the [golden triangle tour from the UK](/en-gb/golden-triangle-tour-from-uk) if you want to show British-born children the Taj Mahal and Jaipur before heading home."),
      ],
    },
    {
      heading: "Mistakes families make, and how to avoid them",
      blocks: [
        h3("Giving the departure date instead of the arrival date"),
        p("Overnight flights cross midnight. Copy the arrival date and time from the ticket."),
        h3("Booking a car for the people and forgetting the cases"),
        p("Five adults technically fit in a seven-seater, but not with five large suitcases. Count both."),
        h3("Comparing fares that include different things"),
        p("A low figure without tolls, state tax or return distance is not the same price. Ask for the breakdown in writing."),
        h3("Leaving for the airport too late"),
        p("Highways are unpredictable. An extra two hours at the terminal is far cheaper than a missed long-haul flight."),
        h3("Relying on a UK SIM that does not roam"),
        p("Turn on roaming before you leave, or ask your provider about an India add-on, so that the driver can reach you."),
      ],
    },
    {
      heading: "How to book from the UK",
      blocks: [
        ol(
          "Message us on [WhatsApp](" + WA + ") with arrival date, flight number and destination.",
          "Add the number of adults, children and large cases.",
          "Receive a written quote showing the car, fare and what is extra.",
          "Pay the 15% advance to confirm.",
          "Get the driver's name, phone number and car registration before travel."
        ),
        p("India is **5 hours 30 minutes ahead of the UK in winter** and 4 hours 30 minutes ahead during British Summer Time, so an evening message from Britain reaches us late at night. Booking a week or more ahead is sensible, and earlier for December. Return to the main [car and driver page for UK travellers](/en-gb/private-car-with-driver-delhi-india) for other routes, and read the [terms and conditions](/terms-conditions) before you pay."),
      ],
    },
  ],
  faqs: [
    { question: "How much is a taxi from Delhi Airport to Amritsar?", answer: "The published one-way sedan fare from Delhi to Amritsar is ₹8,896, and a two-day round trip is ₹13,024. Larger vehicles are quoted separately in writing." },
    { question: "How long does it take to drive from Delhi to Jalandhar?", answer: "Usually 6 to 7 hours for about 385 km, including a short stop. Winter fog or heavy traffic can make it longer." },
    { question: "Can the driver take us to our village?", answer: "Yes. Send the village name, district, a map pin and a local contact number. Very narrow lanes may affect which vehicle can reach the door." },
    { question: "Is it better to fly into Amritsar or Delhi from the UK?", answer: "It depends on fares and where your family lives. Delhi offers more flights; Amritsar is closer to Majha and parts of Doaba. Compare the total cost, including the road journey." },
    { question: "Which car is best for a family of four with large suitcases?", answer: "An Innova Crysta is the usual choice. An Ertiga can work for lighter luggage, while a sedan is best kept for two people." },
    { question: "Are tolls and state tax included in the fare?", answer: "Not unless your written quote says so. Tolls, parking, state entry tax, driver allowance, night charges and GST are listed separately." },
    { question: "Can we travel at night after landing?", answer: "It is possible, but we advise against long night drives in foggy months. A short hotel stay near the airport is often safer and more restful." },
    { question: "Do you drop at Phagwara, Hoshiarpur and Moga?", answer: "Yes, these are quoted on distance from Delhi at the outstation per-km rate for the car you choose." },
    { question: "Can elderly parents travel without us?", answer: "Many do. Give us a relative's number at each end. The driver helps with luggage but is not a carer, so travellers needing personal help should have a companion." },
    { question: "Is there a Punjabi-speaking driver?", answer: "Ask when booking. We will tell you whether one is available for your dates rather than promising in advance." },
    { question: "How do we pay from the UK?", answer: "A 15% advance confirms the booking. Available payment methods are shown on the booking page, and your bank converts rupee card payments to sterling." },
    { question: "What if our flight is delayed?", answer: "Send the flight number when booking and message us about major delays or cancellations so the pickup time can be changed." },
    { question: "Can we stop at a dhaba or gurdwara on the way?", answer: "Yes. Short meal and rest stops are part of the drive. Longer detours that add distance should be mentioned in advance, as they change the fare." },
    { question: "Can we book the same car for the trip back to Delhi?", answer: "You can book a return transfer at the same time. Whether the same car and driver are available depends on the gap between journeys." },
    { question: "How early should we leave Punjab for a flight from Delhi?", answer: "Plan to reach the terminal three hours before departure, add the driving time and then a buffer of at least two hours, more in fog season." },
    { question: "Do British passport holders of Indian origin need a visa?", answer: "A British passport holder needs a visa or a valid OCI card. Check current rules on the official Indian government portals before booking flights." },
  ],
  related: ["delhi-airport-taxi-from-uk", "delhi-taxi-service-for-uk-visitors", "golden-triangle-tour-from-uk"],
}
