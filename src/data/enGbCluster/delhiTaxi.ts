import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO, TPH } from "@/src/data/enUsCluster/photos"
import { WA, localRatesTable, outstationRatesTable } from "@/src/data/enUsCluster/shared"

export const delhiTaxi: ClusterPage = {
  slug: "delhi-taxi-service-for-uk-visitors",
  navTitle: "Delhi taxi service",
  navNote: "Hiring a car and driver by the day: prices, sample plans and local know-how",
  metaTitle: "Delhi Taxi with Driver – ₹2,000 a Day | UK Visitors",
  metaDescription:
    "Delhi taxi service with driver: sedan ₹2,000 for 8 hrs/80 km, Innova Crysta ₹3,500. Sightseeing and shopping day plans for UK visitors, plus FAQs.",
  h1: "Hire a Delhi Taxi with Driver for the Day",
  ctaHeading: "Plan your Delhi day with us",
  primaryKeyword: "delhi taxi service",
  intro:
    "Delhi is enormous, hot for much of the year and not built for first-time walkers. A **Delhi taxi service booked by the day** gives you one driver who waits while you explore, so you are not negotiating a new fare at every stop. This page sets out what it costs, what fits into a day and how to get the most from it.",
  quick: {
    q: "How much does a taxi with driver cost for a day in Delhi?",
    a: "**₹2,000 for 8 hours and 80 km** in a sedan and **₹2,400 for 10 hours and 100 km**. An Ertiga is **₹2,500 / ₹3,000** and an Innova Crysta **₹3,500 / ₹4,000**. Extra hours or kilometres, tolls, parking, night charges and GST are added where your quote says so.",
  },
  photos: [PHOTO.indiaGateDriver, TPH.humayun, TPH.rickshaw],
  photoAt: [3, 12],
  sections: [
    {
      heading: "Day hire or ride by ride?",
      blocks: [
        p("London visitors often assume they will tap an app for each hop, as at home. In Delhi that can work for a single journey between two well-known addresses. It works less well for a sightseeing day: you wait at each monument, explain the pickup point again, and search for your driver among hundreds of similar white cars."),
        p("With day hire, the car stays with you. Shopping bags, jumpers and water bottles stay on board. The driver knows which gate to drop you at and where he can wait. You change the plan by telling him, not by cancelling and rebooking. For two or more people, or anyone with older relatives or children, that simplicity is usually worth more than any saving on individual rides."),
        p("There are days when you do not need us. If your hotel is near a Metro station and you want one or two central sights, Delhi's Metro is clean, frequent and cheap, with a coach reserved for women. Use whichever suits the day."),
      ],
    },
    {
      heading: "Published Delhi local rates",
      blocks: [
        localRatesTable(),
        p("A package is measured from the time and place the car reports to you until it is released. An 8-hour, 80 km booking is enough for a focused day in central and south Delhi. Choose 10 hours and 100 km if you are starting in Gurugram or Noida, adding a long dinner, or visiting relatives across the city."),
        p("Confirm in writing where the meter starts, the rate for an extra hour, what counts as night time and whether parking is included. None of this is complicated, but it is better settled before the first stop."),
      ],
    },
    {
      heading: "How Delhi fits together",
      blocks: [
        table(
          ["Area", "What is there", "Pairs well with"],
          [
            ["Old Delhi", "Red Fort, Jama Masjid, Chandni Chowk", "Raj Ghat"],
            ["Central / New Delhi", "India Gate, Connaught Place, Bangla Sahib", "National Museum"],
            ["South Delhi", "Qutub Minar, Hauz Khas, Lotus Temple", "Saket or Greater Kailash shopping"],
            ["East", "Akshardham", "A relaxed afternoon"],
            ["Nizamuddin belt", "Humayun's Tomb, Sunder Nursery", "Lodhi Garden"],
          ],
          "Grouping sights by area saves hours of driving."
        ),
        p("The mistake visitors make is to list six famous names without noticing they sit at opposite ends of the city. Share your wish list and hotel with us, and the driver can arrange the order to move with the traffic instead of against it."),
      ],
    },
    {
      heading: "Sample plan: a first full day",
      blocks: [
        ol(
          "8.30 am: leave the hotel for Old Delhi before the lanes fill.",
          "Visit Jama Masjid, then take a cycle rickshaw along Chandni Chowk.",
          "See the Red Fort from inside or outside, as energy allows.",
          "Late lunch near Connaught Place.",
          "Drive past Rashtrapati Bhavan and stop at India Gate.",
          "Finish at Humayun's Tomb in the softer evening light."
        ),
        p("The **Red Fort is closed on Mondays**, so swap days if needed. Opening hours and ticket prices change, and foreign visitors usually pay more than Indian citizens; check the official ticket site before you go. OCI cardholders should ask which rate applies to them."),
      ],
    },
    {
      heading: "Sample plan: faith and calm",
      blocks: [
        p("Delhi holds places of worship from many traditions within short drives of one another. A thoughtful day might begin at **Gurdwara Bangla Sahib**, with time by the sarovar and a meal at langar, continue to the **Lakshmi Narayan (Birla) Mandir**, take in the **Lotus Temple** and end at **Nizamuddin's** shrine or **Akshardham**."),
        p("The Lotus Temple and Akshardham are normally **closed on Mondays**. Akshardham does not allow phones or cameras inside, so leave them locked in the car or a cloakroom. Cover shoulders and knees, carry a scarf and expect to remove your shoes. The driver can suggest where to leave valuables."),
      ],
    },
    {
      heading: "Sample plan: shopping for a wedding",
      blocks: [
        p("British families often arrive with a list: lehengas, suits, sherwanis, bangles, invitation cards and sweets. Delhi does it all, but in different places. **Chandni Chowk** for fabrics and bridal wear, **Karol Bagh** for jewellery and outfits, **Lajpat Nagar** for everyday suits and alterations, and **Dilli Haat** for crafts."),
        p("A car matters here because bags pile up. Still, never leave expensive purchases visible on the seats, and ask the driver to stay with the car while you shop. Bring measurements from home, confirm delivery dates for stitching and allow several days, not one afternoon, for anything tailored."),
        p("Drivers sometimes get asked to recommend a shop. You are free to go only where you choose. If anyone steers you insistently to a particular emporium, say no and keep to your list."),
      ],
    },
    {
      heading: "Family visits across Delhi NCR",
      blocks: [
        p("If your relatives are in Janakpuri, Rohini, Faridabad and Noida, a single day can involve a lot of road. Group visits by side of the city, avoid crossing central Delhi at rush hour and tell us the addresses in advance."),
        p("Lunches run long, and cups of tea multiply. A 10-hour package gives more breathing room than eight. If you are likely to leave after 10 pm, ask about the night charge now so nobody is surprised at the gate."),
      ],
    },
    {
      heading: "Business and work trips",
      blocks: [
        p("For meetings in Gurugram, Aerocity, Connaught Place or Noida, day hire means you can work in the back seat while someone else finds parking. Send the meeting addresses and times, and leave generous gaps: a 20 km hop can take an hour at peak times."),
        p("Ask for an invoice with the company name and GST details before the trip if you need them for expenses. Keep a note of start and end times, as these define the package."),
      ],
    },
    {
      heading: "Medical appointments",
      blocks: [
        p("Some visitors combine family time with appointments at Delhi NCR hospitals or dental clinics. A familiar driver who waits outside is reassuring. Share the hospital gate, the appointment time and whether the passenger uses a wheelchair or cannot sit upright for long."),
        p("We are a transport company. We do not arrange treatment, translate medical advice or provide nursing, and our cars are not ambulances. In an emergency in India, dial **112** or use a hospital's ambulance service."),
      ],
    },
    {
      heading: "Getting around the traffic",
      blocks: [
        table(
          ["Time", "Traffic", "Best use"],
          [
            ["7–8.30 am", "Light to building", "Cross-city drive or Old Delhi"],
            ["9–11 am", "Heavy", "Stay within one area"],
            ["12–4 pm", "Moderate", "Indoor sights and lunch"],
            ["5–9 pm", "Heaviest", "Dinner near your last stop"],
          ],
          "Typical weekday pattern; rain and festivals change it."
        ),
        p("Britons are used to orderly queues. Delhi driving is fluid, noisy and full of two-wheelers. A local driver reads it in a way a visitor cannot, which is the real reason self-drive is rarely worth it here."),
      ],
    },
    {
      heading: "Weather and what to keep in the car",
      blocks: [
        h3("April to June"),
        p("Temperatures often pass 40°C. Do outdoor sights early, rest at midday and drink more water than you think you need."),
        h3("July to September"),
        p("Humid with sudden downpours. Sandals that dry quickly beat canvas trainers."),
        h3("October to March"),
        p("The best sightseeing weather, though January mornings are cold and foggy. Air quality can be poor in late autumn and winter; people with asthma should carry their inhalers and consider a fitted mask."),
        p("Keep sun cream, hand sanitiser, tissues, a phone charger and a scarf in the car. The boot is far better than your shoulder."),
      ],
    },
    {
      heading: "Dealing with touts and common tricks",
      blocks: [
        p("Around big sights you may be told a monument is closed, a road is shut or that a shop is a government emporium. Check with your driver before changing plans. Buy tickets at official counters or websites, agree rickshaw fares before climbing on and do not hand your phone to a stranger offering to take a photo."),
        p("Choose guides who show official accreditation. The driver is not a tour guide and should not be expected to walk round monuments with you; his job is the car, the road and being where you need him."),
      ],
    },
    {
      heading: "Leaving Delhi for the day or longer",
      blocks: [
        p("A local package does not cover trips beyond the NCR. [Agra](/en-gb/delhi-to-agra-taxi-for-uk-travellers), Jaipur, Haridwar, [Rishikesh](/en-gb/delhi-to-himachal-uttarakhand-taxi) or Punjab are outstation journeys charged differently."),
        outstationRatesTable(),
        table(
          ["Popular trip", "Approx. one-way distance", "Read more"],
          [
            ["Agra", "230 km", "[Delhi to Agra day trip](/delhi-to-agra-one-day-trip-guide)"],
            ["Jaipur", "280 km", "[Delhi to Jaipur](/delhi-to-jaipur-cab)"],
            ["Rishikesh", "240 km", "[Delhi to Rishikesh](/delhi-to-rishikesh-cab)"],
            ["Shimla", "350 km", "[Delhi to Shimla](/delhi-to-shimla-cab)"],
          ],
          "Approximate distances."
        ),
        p("Delhi–Agra is published at ₹3,774 one way in a sedan and a same-day return from ₹5,311. For Punjab, see the [Delhi to Punjab taxi guide](/en-gb/delhi-to-punjab-taxi-from-uk)."),
      ],
    },
    {
      heading: "Choosing between sedan, Ertiga, Innova and Tempo Traveller",
      blocks: [
        p("For two adults sightseeing, a sedan is comfortable and easiest to park in crowded areas. Three or four adults will enjoy the space of an Ertiga. An Innova Crysta suits grandparents, long days and anyone over six feet tall. For eight or more, a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) keeps the group together, though it cannot enter every narrow lane."),
        p("All bookings are for a car with a driver; you do not drive. If you need a particular feature, such as a large boot for a wheelchair, ask before confirming."),
      ],
    },
    {
      heading: "Manners, tips and small courtesies",
      blocks: [
        p("Ask the driver to lower music or change the temperature whenever you like. Give him time for a meal on a long day; it keeps him alert. Tipping is not compulsory, and many visitors give something at the end of a good day, or a larger amount after several days."),
        p("Photograph the number plate as you step out in crowded places, and agree a meeting point before you disappear into a market. A short call five minutes before you finish lets him bring the car round."),
      ],
    },
    {
      heading: "Booking from Britain",
      blocks: [
        ol(
          "Send date, hotel address and start time on [WhatsApp](" + WA + ").",
          "Say how many people, and list the places you want to see.",
          "Choose 8 or 10 hours and the vehicle.",
          "Pay the 15% advance once you have the written quote.",
          "Receive driver and car details before the day."
        ),
        p("We are 5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes in summer. If you are arriving the same morning, add the [airport pickup](/en-gb/delhi-airport-taxi-from-uk). If Delhi is the start of a longer journey, the [golden triangle tour from the UK](/en-gb/golden-triangle-tour-from-uk) continues to Agra and Jaipur. Everything else is on the [car and driver page for UK travellers](/en-gb/private-car-with-driver-delhi-india); see also [cab service in Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      heading: "Is day hire right for you?",
      blocks: [
        p("It is, if you value your time more than the last few hundred rupees, want the car to wait, or are travelling with people who tire easily. It may not be, if you have one short journey or enjoy working out public transport. An honest answer: ask us for a quote, compare it with your likely rides, and decide."),
      ],
    },
  ],
  faqs: [
    { question: "What is included in an 8-hour, 80 km Delhi taxi package?", answer: "The car, driver and fuel for up to 8 hours and 80 km within Delhi NCR. Tolls, parking, state entry tax, night charges and GST are extra unless your quote includes them." },
    { question: "What happens if we go over 8 hours or 80 km?", answer: "Extra kilometres are charged at the published rate, ₹12 per km for a sedan, and extra time as stated in your quote." },
    { question: "Can the same driver take us every day of our stay?", answer: "We aim to keep one driver on consecutive bookings. Ask for this when you book, though it cannot be guaranteed in every case." },
    { question: "Is it cheaper to use an app cab in Delhi?", answer: "For one or two short rides, often yes. For a full day with several stops and waiting, a day package is usually simpler and can work out competitively." },
    { question: "Can the car take us from Gurugram or Noida?", answer: "Yes. Allow for the distance into central Delhi and consider the 10-hour, 100 km package. State taxes may apply when crossing borders." },
    { question: "Do drivers speak English?", answer: "Many manage travel English. Request it in advance if it is important to you." },
    { question: "Is the driver also a tour guide?", answer: "No. He drives and waits. Hire an accredited guide separately if you want commentary inside monuments." },
    { question: "Which Delhi sights close on Mondays?", answer: "The Red Fort, Lotus Temple and Akshardham are normally closed on Mondays. Check official sources before your visit." },
    { question: "Can we leave shopping in the car?", answer: "Yes, with the driver present, but keep valuables out of sight and take passports, cash and jewellery with you." },
    { question: "Can a solo woman traveller book a day car?", answer: "Yes. Share the driver and car details with someone you trust, keep your confirmation handy and contact us at once if anything makes you uncomfortable." },
    { question: "Do you offer half-day hire?", answer: "The published local packages start at 8 hours and 80 km. Ask us if you only need a single transfer and we will quote it." },
    { question: "How far ahead should we book?", answer: "A few days is usually enough outside peak season. Book earlier for December, wedding dates and larger vehicles." },
    { question: "Can we pay by card from the UK?", answer: "The booking page shows the methods available. A 15% advance confirms the booking." },
    { question: "Can the car be used for a trip to Agra on the same booking?", answer: "Agra is an outstation trip with a different fare. Book it separately or ask for a combined written quote." },
    { question: "Are vehicles air conditioned?", answer: "Ask for an air-conditioned vehicle and confirm it in your quote, especially from April to September." },
  ],
  related: ["delhi-airport-taxi-from-uk", "delhi-to-punjab-taxi-from-uk", "golden-triangle-tour-from-uk"],
}
