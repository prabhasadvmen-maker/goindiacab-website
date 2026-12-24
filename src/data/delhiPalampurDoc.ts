// Delhi → Palampur for 2027: written from scratch around tea country, Baijnath and Andretta. Fares come from the generated table.
import type { RouteDocContent } from "@/src/types"

const h2 = (title: string, content: string) => ({ title, level: 2, content })
const h3 = (title: string, content: string) => ({ title, level: 3, content })

export function delhiPalampurDoc(base: RouteDocContent): RouteDocContent {
  const t = base.fareTable
  const list = (line: (r: RouteDocContent["fareTable"][number]) => string) => t.map((r, i) => `${i + 1}. ${line(r)}`).join("\n")

  return {
    ...base,
    h1: "Tea, Temples and Dhauladhar Views Await Palampur Travellers from Delhi",
    tagline: "Hire a Car and Driver for the Kangra Tea Country",
    distance: "500–550 km",
    travelTime: "10–13 hours",
    metaTitle: "Delhi to Palampur Taxi Fare 2027 | From ₹8,500",
    metaDescription: "Delhi to Palampur taxi from ₹8,500 one way: 500–550 km, 10–13 hours. Price list, car list, per km rates, tea garden and Baijnath tips and map, 2027.",
    metaKeywords: [
      "delhi to palampur cab", "delhi to palampur taxi", "delhi to palampur taxi fare", "delhi to palampur cab price",
      "delhi to palampur by road", "delhi to palampur distance by car", "delhi to palampur one way cab", "delhi to palampur round trip taxi",
      "delhi to bir billing taxi", "delhi to baijnath cab", "delhi airport to palampur taxi", "gurgaon to palampur cab",
      "noida to palampur taxi", "delhi to palampur innova", "palampur tour by car from delhi", "delhi to palampur cab 2027",
    ],
    updated: "2026-12-24",
    intro: `Rows of clipped tea bushes, a cold stream over white boulders and a wall of snow peaks that seems close enough to walk to. Palampur is the gentle side of Himachal, a market town where mornings are slow. A **Delhi to Palampur taxi** takes you from your doorstep to your homestay without a change of vehicle.

Reckon on **500–550 km** and **10 to 13 hours**, depending on the road chosen. **Go India Cab** offers hatchbacks, sedans, Ertiga and Innova cars for single drops and return holidays. This guide sets out the fares, the cars, the road, the places around town, sensible plans for two to five days and the points to agree before you book.`,
    sections: [
      h2("Palampur Trip Summary", `• **Road distance:** 500–550 km.
• **Time on the road:** 10–13 hours.
• **Usual approach:** through Chandigarh and Una into Kangra.
• **Cheapest drop:** hatchback, ${t[0]?.oneWay}.
• **Recommended stay:** three nights.
• **Booking number:** +91-9792-000-555.`),
      h2("Roads Into the Kangra Valley", `The customary line runs from Delhi through Panipat, Karnal and Chandigarh, then by Una and Kangra to Palampur. Some drivers prefer a slightly longer way through Ludhiana and Hoshiarpur when traffic elsewhere is heavy, and another goes by Bilaspur.

The plains section is fast when you set off early. Beyond Una the road winds through low hills, pine patches and small bazaars, and average speed falls sharply. The snow range usually shows itself in the last couple of hours, if the sky is clear.`),
      h3("Choosing your departure time", `Around five in the morning works for most. You miss the city rush, lunch falls near the foothills and you arrive before dark. A night departure is possible, though it means more strain on the driver and a long wait for your room. Families with small children may prefer to sleep at Chandigarh and finish the next day.`),
      h3("Meal and rest breaks", `Murthal and Karnal serve early breakfasts. Chandigarh's outskirts and Ropar are handy for tea, and the roadside places near Una suit a late lunch. Stop every two or three hours, drink water and let the driver rest properly at the main halt.`),
      h2("Palampur Cab Price List", `These are indicative ranges. Your final figure depends on the travel dates, pickup area, halt nights and planned sightseeing.`),
      { title: "Palampur Fare Table", level: 3, content: "", fareTable: true },
      h3("Rates by vehicle", `${list((r) => `**${r.carType}** for ${r.capacity.toLowerCase().replace("seater", "seats")}: single drop ${r.oneWay}, return journey ${r.roundTrip}, extra running ${r.extraKm}.`)}

A day out to Bir or Dharamshala that was not part of the original plan is billed at the extra running rate, so list your wishes early.`),
      h3("Included and extra items", `The basic fare covers fuel, the driver's allowance and the standard distance stated on your quote. Toll, state entry tax, parking, extra kilometres and late night charges are added. Read the message carefully and ask about GST and cancellation before sending any advance.`),
      h2("Vehicle List for the Palampur Run", `The journey is long, so comfort deserves as much thought as price.`),
      h3("Hatchback", `Right for two travellers with light bags. It is economical on the wallet and nimble on village lanes, though the seats feel firm by the tenth hour.`),
      h3("Sedan (Dzire or Etios)", `A settled highway ride and a separate boot make it a sound choice for couples with proper suitcases or three adults travelling light.`),
      h3("Ertiga", `Space for a family of five and a higher seat for watching the valley. Fold the back row if only four are going and use it for bags.`),
      h3("Innova", `The comfortable pick for grandparents and for anyone who dreads long rides. Wide doors, firm support and room for winter clothing make a real difference.`),
      h2("Walking the Tea Gardens", `Kangra tea is the signature of the town, and the estates begin almost at the edge of the bazaar. Walk in the early morning when the light is soft and pluckers are at work, usually in the warmer months. These are working farms, so stay on paths, ask before entering and leave the leaves on the bush.

Factory outlets sell black and green tea in small packs. Where a tour of processing is offered, it depends on the season, so confirm on the day. Tea stays fresh if sealed and kept away from spices in your luggage.`),
      h2("Neugal Khad and Saurabh Van Vihar", `A few kilometres from the centre, **Neugal Khad** is a broad stream bed with a wide view of the Dhauladhar. Come in the late afternoon and stay on dry ground, for water can rise quickly after rain in the hills above.

**Saurabh Van Vihar**, named in memory of Captain Saurabh Kalia, is a riverside park with walking paths that suits children and older visitors.`),
      h2("Andretta: Pottery and Paintings", `About 13 km from Palampur, **Andretta** is a small village with a large artistic reputation. The painter Sobha Singh worked here, and a gallery shows his paintings. The theatre pioneer Norah Richards also made it her home, and pottery studios carry on a craft tradition. Opening days vary, so phone ahead if a workshop matters to you.`),
      h2("Baijnath Temple Darshan", `Roughly 16 km away stands the stone temple of **Baijnath**, dedicated to Shiva and known for its old carving, with an inscription that dates the work to the early thirteenth century. Mondays and Shivratri are very busy. Dress modestly, leave shoes at the entrance and agree where the car will wait, since parking near the temple is limited.`),
      h2("Bir, Billing and the Monasteries", `**Bir** is around 30 to 35 km from Palampur, with Tibetan monasteries, cafés and craft shops. **Billing**, higher up, is the famous take off point for paragliding. Flights depend on wind and cloud and are run by separate operators; check their licence and safety briefing. On the way, **Tashi Jong** monastery makes a quiet stop.

For travellers staying mainly in that area, we can quote a drop directly to Bir instead of Palampur.`),
      h2("Narrow Gauge Memories: The Kangra Valley Train", `A small railway links Pathankot with stations near Palampur and Baijnath, passing bridges and fields at an unhurried pace. Services change and may be suspended after monsoon damage, so check current running before planning around it. If it is operating, your driver can drop you at one station and collect you further along for a short sample ride.`),
      h2("Three Days in Palampur", `• **Day one:** drive from Delhi and rest.
• **Day two:** tea gardens in the morning, Neugal Khad and the market later.
• **Day three:** Andretta and Baijnath together.
• **Day four:** return to Delhi.

This keeps each day light. Nobody enjoys a holiday spent entirely in a moving car.`),
      h2("Five Day Plan with Bir and Dharamshala", `Spend two days as above, give the third to Bir and Billing and move to Dharamshala for the last night to see McLeodganj. See our [Delhi to Dharamshala cab](/delhi-to-dharamshala-cab-service) and [McLeodganj taxi](/delhi-to-mcleodganj-cab) pages for that side. Ask for one combined quote so the same car serves the whole tour.`),
      h2("When Is Palampur at Its Best?", `**March to June** offers mild days and green estates.

**July to September** is very wet here, with leeches on paths and slips on hill roads.

**October and November** are clear and calm, excellent for mountain views.

**December to February** is chilly. Snow settles on the range above rather than often in the town.`),
      h2("Homestays, Cottages and Where to Sleep", `Palampur has tea estate bungalows, village homestays and ordinary hotels near the market. Ask how close the car can get, whether meals are cooked on site, how hot water is supplied and whether there is a heater. Remote cottages are peaceful and also far from a chemist, so choose with your group in mind.`),
      h2("Travelling with Elders and Children", `Break the drive more often than you think necessary. Seat anyone prone to sickness in front once the bends begin. Keep medicines, a shawl and snacks within reach. Palampur itself is easier on the knees than many hill stations, which makes it a kind choice for three generations travelling together.`),
      h2("Pickup from Delhi NCR and IGI Airport", `Collection is available from Delhi, Noida, Ghaziabad, Gurugram and Faridabad, and from the airport and main stations. Send a map pin, or your flight or train number. Those landing late are advised to rest and leave at dawn.`),
      h2("Packing Checklist", `Comfortable shoes with grip, a rain jacket in the wet months, woollens from late October, sunscreen, a refillable bottle, identity cards, chargers and a power bank. Carry cash for village shops and parking. Soft bags are easier to fit than large rigid cases.`),
      h2("Kangra Tea: What to Look For Before Buying", `Tea from this valley carries a geographical indication, which ties the name to the region. Read the packet for the estate or cooperative, the type and the packing date. Black tea here tends to be light in body, and green tea is often drunk plain without milk.

Ask to taste where a shop allows it. Buy a small quantity first if you are unsure, since what smells lovely in the hills may brew differently with your water at home. Gift packs travel well, but keep them away from anything damp in the boot.`),
      h2("Food of the Kangra Hills", `A festive Kangri meal called dham is served at weddings and temple occasions, with rice, lentils and curd based dishes, often on leaf plates. Everyday eating places offer rajma, siddu in some spots, momos and plain north Indian plates.

Homestays frequently cook what the family eats if you ask in the morning. Tell them about allergies and how much spice the children can manage. Carry some dry snacks for late arrivals, because small towns close their kitchens earlier than Delhi does.`),
      h2("Temples and Quiet Places Nearby", `Beyond Baijnath, devotees often visit Chamunda Devi on the Dharamshala road. The Bundla side above town offers village lanes and tea slopes for a gentle stroll. Old water mills can still be seen along some streams.

Timings, offerings and queue systems differ from place to place. Ask your host before leaving, and allow a flexible hour so that darshan is not hurried. Keep shoes in the car if the walk from parking is short and clean.`),
      h2("Palampur Compared with Dharamshala and Dalhousie", `**Palampur** is for people who want greenery, space and little noise. **McLeodganj** brings monasteries, cafés and crowds. **Dalhousie** offers colonial era walks and forest outings toward Khajjiar.

Palampur sits lower than many hill stations, so summers are milder rather than cold, and the slopes around town are less tiring. If your group includes someone who cannot climb much, this is often the easiest of the three. Those wanting nightlife will find the evenings very quiet. See our [Dalhousie taxi](/delhi-to-dalhousie-cab-service) page to compare.`),
      h2("Coming by Train or Air Instead", `Some visitors take a train to Pathankot and continue by road, which splits the fatigue. Others fly into Kangra airport at Gaggal, the nearest to the valley, where flights are few and can be affected by weather.

In either case we can quote a transfer and local sightseeing from the arrival point. Share the service number so that delays are known. For three or four people with luggage, a direct car from Delhi often works out simpler than two or three separate legs.`),
      h2("Budgeting a Palampur Holiday", `Add up the car fare, toll and tax, parking, driver allowance for halt days, rooms, meals, entry or activity fees and something for shopping. Paragliding, if you plan it, is often the single largest extra per person.

Split the car cost by heads and compare vehicles honestly. A larger car shared by five may cost each person less than a sedan shared by two. Keep a reserve for one extra night during the rains, and settle among friends who pays which bill.`),
      h2("Before the Car Arrives", `Keep bags zipped and by the door ten minutes early. Charge phones, fill bottles and pack the first day's medicines where you can reach them. When the vehicle pulls up, match the number plate and driver name with your message.

Agree on the halt plan, the music, the air conditioning and smoking rules. Note the odometer reading together. Share the homestay contact with the driver so that directions for the final lanes can be taken by phone while there is still daylight.`),
      h2("Comfort on Winding Roads", `The bends after Una can unsettle a full stomach. Take small meals, avoid fried food just before the climb and look ahead at the road, not at a screen. Fresh air helps more than a strong freshener. Ask for a pause at the first sign of nausea; five minutes by the roadside saves an hour of misery. Anyone with a chronic condition should speak to a doctor before a long journey.`),
      h2("Mistakes to Avoid on This Route", `Leaving Delhi late and driving the hills at night. Booking a remote cottage without checking road access. Planning paragliding on the only spare morning, with no backup if the wind is wrong. Expecting factory tours out of season. Forgetting cash. Packing Baijnath, Bir, Andretta and Dharamshala into one day. Each is simple to prevent with a short chat while booking.`),
      h2("Spring, Festivals and Fair Days", `Holi in Palampur is marked with a local fair that draws families from surrounding villages, and Shivratri brings large numbers to Baijnath. Navratri adds pilgrim traffic on the road toward Chamunda Devi. These days are lively to watch and slow to drive through.

If you want the colour, book your room early and keep the car plan flexible. If you want silence, pick dates a week either side. Festival dates follow the lunar calendar, so confirm the 2027 days from a local notice before fixing leave. Parking near fair grounds is limited, and the driver may have to set you down a short walk away.`),
      h2("A Note on Mobile Signal and Directions", `Network coverage is good in the town and weaker in folds of the hills. Before the climb, download an offline map and save the homestay's location, the owner's number and our booking line. A map pin sometimes leads to a footpath rather than a drivable lane, so ask your host to describe the last turn by a landmark such as a school, temple or shop.

If you expect to reach after sunset, request that someone meet the car at that landmark with a torch. Tell family at home your expected arrival time, and send one message when you get in. These small habits spare a tired group a long search on a dark road.`),
      h2("Steps to Book Your Palampur Taxi", `1. Share the date and where to collect you.
2. Send your stay's name and location.
3. Say how many are travelling and with what luggage.
4. Choose a drop or a return.
5. Confirm the written price and the exclusions.
6. Keep the driver and car details once sent.

Call **+91-9792-000-555** or write through the enquiry form. Summer and the paragliding season around Bir fill quickly.`),
      h2("Weddings, Family Functions and Village Visits", `Many journeys to this valley are not holidays at all. People travel home for weddings, rituals and time with parents. For such trips, give us the village name and a local contact, since map pins can stop at the last main road. Mention gift boxes or large cartons while booking so that a car with enough boot space is sent.

If several relatives arrive on different days, separate drops may work out better than one large vehicle. Ask for both options and compare.`),
      h2("Working or Studying from the Valley", `Remote workers and students sometimes stay for a month or more. A one way ride is then the economical choice. Before committing to a room, check broadband, the mobile operator that works indoors and the power backup. Book your return a week ahead, and earlier around festivals.`),
      h2("Responsible Travel in Tea Country", `The valley's streams supply homes downstream, so keep soap and waste out of them. Do not light fires near dry pine needles. Buy from local growers and craftspeople, drive slowly past schools and ask permission before photographing workers in the gardens.`),
      h2("The Journey Back to Delhi", `Settle your bill the previous night and start soon after breakfast or earlier. Allow extra time on Sundays, when weekend traffic joins the highway near Chandigarh and Ambala. Check the boot and seat pockets before the driver leaves, and collect toll and parking receipts.`),
    ],
    faqs: [
      { question: "What will a taxi from Delhi to Palampur cost me?", answer: `A hatchback drop starts at ${t[0]?.oneWay} and a sedan drop at ${t[1]?.oneWay}. Return journeys begin at ${t[0]?.roundTrip}.` },
      { question: "How far by road is Palampur from the capital?", answer: "It is about 500 to 550 km from Delhi, depending on the route taken." },
      { question: "How many hours does the Palampur drive need?", answer: "Plan for 10 to 13 hours with breaks. Rain and weekend traffic can add more." },
      { question: "Is a single drop to Palampur possible?", answer: "Yes. A one way booking finishes at your stay, and the return can be arranged later." },
      { question: "Which car is the most restful for this distance?", answer: "An Innova, because of its space and seat support. A sedan is fine for two or three adults." },
      { question: "Can we go paragliding on the same trip?", answer: "Yes, Billing can be added as a day outing. The flight is booked with a separate operator and depends on weather." },
      { question: "Is Baijnath close to Palampur?", answer: "Yes, it is about 16 km away and combines easily with Andretta." },
      { question: "Do tea gardens stay open for visitors all year?", answer: "Gardens can be seen from paths through the year, but plucking and processing are seasonal. Ask locally before visiting." },
      { question: "Are toll and state tax included?", answer: "No, they are normally charged over the basic fare. Your written quote lists them." },
      { question: "Which months should we avoid?", answer: "July to September brings heavy rain. Travel then only with a spare day in hand." },
      { question: "Can the driver collect us from IGI Airport?", answer: "Yes, share the flight number and arrival time while booking." },
      { question: "Can Dharamshala be added to the tour?", answer: "Yes, it is roughly 35 km away. Add at least one day and ask for a combined price." },
      { question: "Where is the best place to stay in Palampur?", answer: "Near the market for convenience, or in a tea estate or village homestay for quiet. Confirm that the car can reach the property." },
      { question: "Is Palampur good for a honeymoon?", answer: "Yes for couples who want calm, tea garden walks and mountain views. Choose a room facing the range and keep one day unplanned." },
      { question: "Can we take a narrow gauge train ride there?", answer: "The Kangra Valley line serves the area, but services can be suspended. Check the current running status before planning it." },
      { question: "Will the car stay with us for local trips?", answer: "Yes on a return booking, for places agreed in the quote. Extra distance is billed at the per km rate." },
      { question: "Is the drive suitable for senior citizens?", answer: "Generally yes, with frequent breaks and a roomy car. A night halt near Chandigarh helps those who tire quickly." },
      { question: "Can we book for a village near Palampur?", answer: "Yes. Send the village name, a map pin and a local contact so the driver can find the last stretch." },
      { question: "What is Palampur best known for?", answer: "It is known for Kangra tea gardens, views of the Dhauladhar range, mountain streams and nearby temples such as Baijnath." },
      { question: "Can parents do this trip without walking much?", answer: "Yes. Choose a stay with road access and plan drives to viewpoints, parks and temples with short walks from parking." },
      { question: "Should we pay the whole fare in advance?", answer: "Follow the terms in your written quote. Ask what advance is needed and how it is treated if the dates change." },
      { question: "Is mobile network reliable around Palampur?", answer: "It is generally good in town and patchy in some villages. Save an offline map and your host's number before arriving." },
      { question: "How early is it wise to book?", answer: "One or two weeks ahead for most dates, earlier for May, June and long weekends." },
    ],
  }
}
