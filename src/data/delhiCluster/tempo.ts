import type { DelhiClusterPage } from "./types"
import { tempoTable, est, WA, DRIVER_ALLOWANCE } from "./rates"

const TEMPO_IMG = "/popular-outstation/delhi.jpg.webp"
const TEMPO_UP_IMG = "/outstation-images/Uttar-Pradesh-Taxi-Services.jpg.webp"

export const luxuryTempo: DelhiClusterPage = {
  slug: "luxury-tempo-traveller-on-rent",
  group: "tempo",
  keyword: "Luxury Tempo Traveller on Rent in Delhi",
  secondary: ["Luxury Tempo Traveller Rental Delhi", "Premium Tempo Traveller in Delhi", "Luxury Group Travel Vehicle Delhi", "Luxury Tempo Traveller Booking Delhi"],
  label: "Luxury Tempo Traveller in Delhi",
  metaTitle: "Luxury Tempo Traveller on Rent in Delhi | 2×1 Seats",
  metaDescription:
    "Luxury Tempo Traveller on rent in Delhi with 2×1 pushback seats and charging points. 9–16 seats for family tours, airport pickups and outstation trips.",
  h1: "Luxury Tempo Traveller on Rent in Delhi",
  intro: [
    "A luxury Tempo Traveller is the upgrade for groups who will spend long hours on the road: fewer seats in the same body, so every passenger gets a wider pushback seat, an aisle and their own charging point. **Go India Cab** arranges luxury Tempo Travellers from Delhi for family tours, wedding guests, airport pickups and multi-day outstation trips.",
    "Tell us the group size and route; we confirm the exact layout, photos of the assigned vehicle and a written fare before you pay anything.",
  ],
  image: { src: TEMPO_IMG, alt: "White Force Tempo Traveller and a Dzire sedan from Go India Cab with Delhi landmarks" },
  facts: [
    ["Seating", "9 / 12 / 16 luxury layouts"],
    ["Layout", "2×1 pushback seats"],
    ["Outstation", "₹27–₹33/km (12 seater)"],
    ["Driver allowance", DRIVER_ALLOWANCE],
  ],
  sections: [
    {
      h2: "Quick Answer: Luxury Tempo Traveller Hire in Delhi",
      blocks: [
        { t: "p", text: "A luxury Tempo Traveller in Delhi is a 9, 12 or 16 seater with **2×1 pushback seats**, charging points, reading lights and bottle holders, always hired with a driver. Our [12 seater page](/12-seater-tempo-traveller-in-delhi) lists **₹27–₹33 per km** and our [16 seater page](/16-seater-tempo-traveller-in-delhi) **₹30–₹35 per km** for premium layouts on outstation trips. The exact rate depends on the vehicle available for your date and is written in the quote, together with the ₹500 daily driver allowance, tolls, parking and state taxes." },
      ],
    },
    {
      h2: "Luxury Tempo Traveller Rental Service in Delhi",
      blocks: [
        { t: "p", text: "A standard Tempo Traveller packs seats in rows of three. In the luxury version the same Force Traveller body is fitted with **2×1 seating**: two seats on one side, one on the other and a proper aisle between them. That single change is why groups pay more for it: you can recline without hitting the person behind, walk to the back without climbing over bags, and sleep on an overnight stretch to Manali or Haridwar." },
        { t: "p", text: "We book luxury Tempo Travellers for pickups anywhere in Delhi and NCR, including Gurgaon, Noida, Faridabad and Ghaziabad. Every booking comes with a professional driver who knows the highways out of Delhi, and a written quote that separates the per-km fare from tolls, parking, state taxes and the driver's allowance." },
      ],
    },
    {
      h2: "Luxury Tempo Traveller Features and Facilities",
      blocks: [
        { t: "p", text: "Facilities vary between vehicles and owners, so we confirm the list for the vehicle assigned to your date. The luxury variant is usually described with:" },
        {
          t: "ul",
          items: [
            "**2×1 pushback seats** with more recline than a standard bench row.",
            "**Individual charging points** and reading lights at each seat.",
            "**Bottle holders** and curtains for sun and privacy.",
            "**Air conditioning** with roof vents along the cabin.",
            "**Music system**; some vehicles also have an LCD screen.",
            "**Rear luggage space** and a roof carrier on many vehicles.",
          ],
        },
        { t: "note", text: "Ask for photos of the actual vehicle before you confirm. Layouts and amenities differ between luxury Tempo Travellers, and the fare can differ with them." },
      ],
    },
    {
      h2: "Available Seating Capacity and Configurations",
      blocks: [
        {
          t: "table",
          head: ["Luxury layout", "Passengers", "Best for"],
          rows: [
            ["9 seater luxury", "9 + driver", "Small families who want extra room and more luggage space"],
            ["12 seater luxury", "12 + driver", "The most requested size for family tours and wedding guests"],
            ["16 seater luxury", "16 + driver", "Larger groups who still want 2×1 seating on long drives"],
          ],
          caption: "Availability of each layout depends on the date; confirm at booking.",
        },
        { t: "p", text: "If your group is 18 or more, a luxury layout usually means two vehicles. Compare it with a standard [20 seater](/20-seater-tempo-traveller-in-delhi) or [26 seater](/26-seater-tempo-traveller-in-delhi) Tempo Traveller, or a [bus on rent](/bus-rental-in-delhi), before deciding." },
      ],
    },
    {
      h2: "Premium Interior, Pushback Seats and Comfort",
      blocks: [
        { t: "p", text: "Comfort on a long Indian highway day is mostly about three things: seat width, recline and noise. The 2×1 layout helps with the first two. To reduce fatigue further, we plan stops every two to three hours, avoid long night drives and schedule hill sections in daylight." },
        { t: "h3", text: "Who notices the difference most" },
        {
          t: "ul",
          items: [
            "Elderly parents on a pilgrimage circuit such as Haridwar, Rishikesh or Vrindavan.",
            "Groups on 8–12 hour drives to Manali, Amritsar or Jaipur and back.",
            "Wedding guests who need to arrive looking fresh, not cramped.",
            "Corporate guests where the client sits in the vehicle.",
          ],
        },
      ],
    },
    {
      h2: "Luxury Tempo Traveller for Outstation Trips",
      blocks: [
        { t: "p", text: "Most luxury Tempo Traveller bookings from Delhi are outstation. Popular routes and approximate one-way distances:" },
        {
          t: "table",
          head: ["Route", "Approx. distance", "Plan"],
          rows: [
            ["[Delhi to Agra](/delhi-to-agra-tempo-traveller)", "230 km", "Same-day return possible; Taj Mahal closed Fridays"],
            ["[Delhi to Jaipur](/delhi-to-jaipur-cab)", "280 km", "2 days for sightseeing"],
            ["[Delhi to Rishikesh](/delhi-to-rishikesh-cab)", "240 km", "Often combined with Haridwar"],
            ["[Delhi to Manali](/delhi-to-manali-cab-service)", "540 km", "Long day; check road status in monsoon and winter"],
            ["[Delhi to Amritsar](/delhi-to-amritsar-cab-service)", "450 km", "Golden Temple and Attari–Wagah"],
          ],
        },
        { t: "p", text: "Hill routes have their own rules for large vehicles in some seasons, and some hill towns restrict Tempo Travellers inside the town centre. We check this when we plan your route." },
      ],
    },
    {
      h2: "Luxury Tempo Traveller for Family and Group Travel",
      blocks: [
        { t: "p", text: "One vehicle keeps a family together: no coordinating three cars, no one waiting at a dhaba for the second car. A luxury layout also leaves space for a wheelchair that folds, a baby stroller or the extra suitcases that come with a wedding or a long holiday." },
        { t: "p", text: "For family-focused planning, see our page on [Tempo Traveller for family trips](/delhi/tempo-traveller-for-family-trips). Planning for a wedding? See [Tempo Traveller for weddings in Delhi](/tempo-traveller-on-rent-for-weddings-in-delhi)." },
      ],
    },
    {
      h2: "Delhi Airport Pickup and Drop",
      blocks: [
        { t: "p", text: "A luxury Tempo Traveller is a good way to collect a group arriving together at Indira Gandhi International Airport, whether it is relatives arriving for a wedding or a tour group starting a Golden Triangle trip. Send the flight number: the driver tracks the arrival and waits in the pickup area outside the arrivals hall." },
        {
          t: "ul",
          items: [
            "Share the number of passengers and suitcases, so we can confirm the luggage fits.",
            "Airport parking and entry charges are added as per actual.",
            "For one or two travellers, an [airport taxi in Delhi](/airport-taxi-in-delhi) costs much less.",
          ],
        },
      ],
    },
    {
      h2: "Luxury Tempo Traveller Rental Fare",
      blocks: [
        { t: "p", text: "Luxury and Maharaja layouts cost more than the standard variant. Our 12 seater page lists **₹27 to ₹33 per km** for outstation trips depending on the variant, and our 16 seater page lists **₹30 to ₹35 per km**. For comparison, the standard variant fares are:" },
        tempoTable([9, 12, 16]),
        { t: "p", text: `Example: Delhi → Agra → Delhi in one day is about 460 km. At ₹27/km that is about ${est(460, 27)} for the kilometres, plus the driver allowance (${DRIVER_ALLOWANCE}), tolls and parking. A minimum daily running distance may apply on outstation days; it is written in your quote.` },
      ],
    },
    {
      h2: "Luxury or Standard Tempo Traveller: Is the Upgrade Worth It?",
      blocks: [
        { t: "p", text: "On a two-hour airport run, a standard [AC Tempo Traveller](/delhi/ac-tempo-traveller-on-rent) is perfectly comfortable. The luxury layout earns its higher fare on long days: a 10-hour drive to Manali, a Golden Triangle tour or a pilgrimage with elders. Fewer seats per row means a proper aisle, armrests and recline, so passengers arrive less tired. If your group is price-sensitive, compare the per-person cost: on a 12 seater shared by ten people, the difference between the standard ₹26/km and a ₹30/km luxury rate on a 560 km Jaipur round trip is about ₹224 per person." },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "**Written, itemised quote**: per-km fare, allowance, tolls, parking and taxes listed separately.",
            "**Vehicle confirmed before payment**: layout and photos for the date you book.",
            "**Delhi-based team** that plans the route, timings and stops with you.",
            "**Drivers experienced on highway and hill routes** out of Delhi.",
            "**One contact** for groups that need more than one vehicle.",
          ],
        },
      ],
    },
    {
      h2: "Booking Process",
      blocks: [
        {
          t: "ol",
          items: [
            "Send the date, pickup address, destination and number of passengers by call or [WhatsApp](" + WA + ").",
            "We share available luxury layouts, vehicle photos and a written quote.",
            "Confirm with a small advance; the balance is paid as stated in the confirmation.",
            "Before the trip you receive the driver's name, phone number and the vehicle number.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { question: "Which pickup points in Delhi NCR do you cover?", answer: "Homes, hotels, offices, railway stations and IGI Airport across Delhi, Gurgaon, Noida, Faridabad and Ghaziabad." },
    { question: "Is a luxury Tempo Traveller worth it for a short trip?", answer: "For short city or airport runs a standard AC Tempo Traveller is usually enough; the luxury layout pays off on long drives and multi-day tours." },
    { question: "What is a luxury Tempo Traveller?", answer: "A Tempo Traveller with fewer, wider seats in a 2×1 layout, pushback recline, charging points and reading lights. The exact amenities depend on the vehicle and are confirmed at booking." },
    { question: "How much does a luxury Tempo Traveller cost in Delhi?", answer: "Our 12 seater page lists ₹27–₹33 per km for outstation trips depending on the variant, and the 16 seater page lists ₹30–₹35 per km. Driver allowance (₹500 per day), tolls, parking and taxes are extra." },
    { question: "How many people fit in a luxury Tempo Traveller?", answer: "Luxury layouts are usually available as 9, 12 or 16 seaters, plus the driver." },
    { question: "Is a luxury Tempo Traveller good for Manali or Shimla?", answer: "Yes, the recline helps on long drives. Hill routes may have seasonal rules for large vehicles, which we check when planning." },
    { question: "Can I see the vehicle before booking?", answer: "Yes. Ask for photos of the vehicle assigned to your date before you pay the advance." },
    { question: "Is there a difference between luxury and Maharaja?", answer: "Both are premium layouts. Maharaja usually refers to wider, more padded seats with extra legroom. See our Maharaja Tempo Traveller page for details." },
    { question: "Does the fare include the driver's food and stay?", answer: "The daily driver allowance covers it; you do not need to book a room for the driver." },
    { question: "Can you pick up from Delhi airport?", answer: "Yes. Share the flight number and the driver will track the arrival." },
  ],
  related: ["maharaja-tempo-traveller-on-rent", "ac-tempo-traveller-on-rent", "tempo-traveller-for-family-trips", "7-seater-innova-crysta-rental"],
  conclusion:
    "A luxury Tempo Traveller costs more per kilometre than the standard version, but on a long drive the 2×1 layout, recline and aisle space make a real difference to how the group arrives. Share your route and group size, ask for photos of the vehicle, and you will get a written fare before you confirm.",
}

export const maharajaTempo: DelhiClusterPage = {
  slug: "maharaja-tempo-traveller-on-rent",
  group: "tempo",
  keyword: "Maharaja Tempo Traveller on Rent in Delhi",
  secondary: ["Maharaja Tempo Traveller Rental Delhi", "Maharaja Seat Tempo Traveller Delhi", "Premium Maharaja Traveller Booking", "Maharaja Tempo Traveller for Outstation"],
  label: "Maharaja Tempo Traveller in Delhi",
  metaTitle: "Maharaja Tempo Traveller on Rent in Delhi | Go India Cab",
  metaDescription:
    "Maharaja Tempo Traveller on rent in Delhi for weddings, VIP guests and long family trips. Wide seats, extra legroom; layout and photos confirmed first.",
  h1: "Maharaja Tempo Traveller on Rent in Delhi",
  intro: [
    "The Maharaja Tempo Traveller is the top variant in the Tempo Traveller range: wide, heavily padded seats with extra legroom and a plusher cabin. Families book it for wedding baraats and VIP guests, and groups book it for long pilgrimages where the elders need the most comfortable seat possible.",
    "**Go India Cab** arranges Maharaja Tempo Travellers from Delhi and NCR, with the seating layout and vehicle photos confirmed before you pay.",
  ],
  image: { src: TEMPO_UP_IMG, alt: "White Force Tempo Traveller used by Go India Cab for group tours" },
  facts: [
    ["Seats", "Wide Maharaja seats"],
    ["Sizes", "Mostly 9 to 12 passengers"],
    ["Outstation", "Up to ₹33/km (12 seater)"],
    ["Best for", "Weddings, VIP guests, elders"],
  ],
  sections: [
    {
      h2: "Quick Answer: What Is a Maharaja Tempo Traveller?",
      blocks: [
        { t: "p", text: "A **Maharaja Tempo Traveller** is the most premium Tempo Traveller fit-out: fewer, wider sofa-style seats with extra legroom, a plush interior, a music system and AC vents. In Delhi it is hired mainly for **wedding baraats, VIP guest movement and long family tours**. Most Maharaja vehicles carry about 9 to 12 passengers. Fares are quoted for the exact vehicle; for reference, our 12 seater page lists ₹27–₹33 per km for premium layouts on outstation trips." },
      ],
    },
    {
      h2: "Maharaja Tempo Traveller Rental in Delhi",
      blocks: [
        { t: "p", text: "Maharaja is the name operators use for their most premium Tempo Traveller fit-out. The idea is simple: give each passenger something closer to a lounge chair than a bus seat. Because the seats are larger, the same vehicle carries fewer people, which is why a Maharaja Tempo Traveller usually seats around 9 to 12 passengers." },
        { t: "p", text: "We book Maharaja Tempo Travellers for pickups across Delhi, Gurgaon, Noida, Faridabad and Ghaziabad, for local functions and for outstation trips. Every vehicle comes with a driver, and the quote shows the per-km fare, the driver allowance, tolls and taxes separately." },
      ],
    },
    {
      h2: "What Makes Maharaja Tempo Traveller Different",
      blocks: [
        {
          t: "table",
          head: ["", "Standard", "Luxury", "Maharaja"],
          rows: [
            ["Seat style", "Pushback seats in rows", "2×1 pushback seats", "Wide padded premium seats"],
            ["Legroom", "Standard", "More", "Most"],
            ["Typical use", "Budget group travel", "Long family tours", "Weddings, VIP guests, elders"],
            ["Fare level", "Lowest", "Higher", "Highest in the range"],
          ],
          caption: "Layouts differ between vehicles; we confirm the actual configuration for your date.",
        },
        { t: "p", text: "Old pages on our site describe the Maharaja variant with premium seats, additional legroom, plush interiors, a music system and AC vents. That is the standard we ask for, but always check the photos of the specific vehicle." },
      ],
    },
    {
      h2: "Maharaja Seating Arrangement and Interior",
      blocks: [
        { t: "p", text: "Maharaja seats are usually arranged one or two abreast with a wide aisle, so passengers can stretch their legs and move to the back without disturbing anyone. Interiors commonly include decorative panelling, curtains, ambient lighting and individual AC vents. Some vehicles have a screen and a sound system for the journey." },
        { t: "h3", text: "Practical points" },
        {
          t: "ul",
          items: [
            "Bigger seats mean **less cabin space for luggage**; check where suitcases will go.",
            "Large wedding outfits and gift boxes need space too; tell us in advance.",
            "If the group grows, a second vehicle is usually better than squeezing people in.",
          ],
        },
      ],
    },
    {
      h2: "Available Seating Configurations",
      blocks: [
        { t: "p", text: "Maharaja fit-outs are most common in the 9 and 12 seater sizes. A few operators build Maharaja-style cabins in larger vehicles, but availability is limited and has to be checked for your date." },
        {
          t: "ul",
          items: [
            "**9 seater Maharaja**: the roomiest choice for a small family or VIP guests.",
            "**12 seater Maharaja**: the usual choice for a baraat party or a full family.",
            "**Larger groups**: combine a Maharaja for elders with a [standard Tempo Traveller](/tempo-traveller-on-rent-in-delhi) for the rest.",
          ],
        },
      ],
    },
    {
      h2: "Maharaja Traveller for Weddings and Events",
      blocks: [
        { t: "p", text: "Weddings are the main reason Delhi families book a Maharaja Tempo Traveller. It carries the groom's close family to the venue, collects VIP guests from the airport or hotel, and runs between the mehendi, sangeet and reception venues on the same day." },
        {
          t: "ul",
          items: [
            "Share the full schedule: venue addresses, timings and any waiting time.",
            "Decoration on the outside of the vehicle must be agreed in advance.",
            "Night returns after the reception may attract a night charge; it is shown in the quote.",
          ],
        },
        { t: "p", text: "For guest movement with many vehicles, see [Tempo Traveller on rent for weddings in Delhi](/tempo-traveller-on-rent-for-weddings-in-delhi)." },
      ],
    },
    {
      h2: "Maharaja Traveller for Family and Group Trips",
      blocks: [
        { t: "p", text: "On a family pilgrimage, the Maharaja seat matters most to the elders. Trips we often plan with it include [Vrindavan and Mathura](/delhi-to-vrindavan-cab-service), [Haridwar](/delhi-to-haridwar-cab-service) and [Rishikesh](/delhi-to-rishikesh-cab), and the [Golden Triangle](/delhi-to-jaipur-cab) with Agra and Jaipur. We keep driving days moderate and schedule temple visits for the cooler hours." },
      ],
    },
    {
      h2: "Outstation and Long-Distance Travel",
      blocks: [
        { t: "p", text: "On long drives, plan for an average of 50–60 km/h including stops on the plains, and much slower in the hills. Approximate one-way distances from Delhi:" },
        {
          t: "table",
          head: ["Destination", "Approx. distance"],
          rows: [
            ["Agra", "230 km"],
            ["Jaipur", "280 km"],
            ["Haridwar", "220 km"],
            ["Amritsar", "450 km"],
            ["Shimla", "350 km"],
            ["Katra (Vaishno Devi)", "630 km"],
          ],
        },
        { t: "p", text: "For trips longer than a day, the driver allowance is charged per day and covers the driver's food and stay." },
      ],
    },
    {
      h2: "Rental Fare and Booking Options",
      blocks: [
        { t: "p", text: "The Maharaja variant sits at the top of the variant range on our 12 seater page, which lists **₹27 to ₹33 per km** for outstation trips depending on the variant. The exact rate for a Maharaja vehicle is confirmed in your quote once the vehicle is assigned. Standard-variant fares for comparison:" },
        tempoTable([9, 12]),
        { t: "p", text: `Example: a 230 km one-way trip to Agra at ₹33/km is about ${est(230, 33)} for the kilometres before allowance, tolls and parking. Return trips, waiting days and local wedding duty are quoted separately.` },
      ],
    },
    {
      h2: "Questions to Ask Before Booking a Maharaja",
      blocks: [
        {
          t: "ul",
          items: [
            "How many Maharaja seats does this vehicle have, and in what layout?",
            "Where does the luggage go, and how many suitcases fit?",
            "Are there a screen, sound system and charging points that work?",
            "Is the quoted fare for this exact vehicle and date?",
            "What are the waiting and night charges for a wedding schedule?",
          ],
        },
      ],
    },
    {
      h2: "Planning a Wedding Day with a Maharaja Traveller",
      blocks: [
        {
          t: "ol",
          items: [
            "**Reporting time:** the vehicle reaches the groom's house or hotel 30–45 minutes before the family needs to leave.",
            "**Baraat movement:** the driver follows the planned route to the venue; tell us if the procession walks the last stretch, so the vehicle waits nearby.",
            "**Waiting at the venue:** wedding functions run late. Waiting hours and night charges are written in the quote, so there are no surprises at 2 am.",
            "**Return and guest drops:** list every drop point in advance; the driver plans the order.",
          ],
        },
        { t: "p", text: "If guests are also arriving by train or plane, add a standard [AC Tempo Traveller](/delhi/ac-tempo-traveller-on-rent) for pickups so the Maharaja stays free for the family." },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Vehicle photos and layout confirmed before you pay.",
            "Itemised fares with no surprise charges at the end of the trip.",
            "Wedding schedules planned with buffer time between venues.",
            "One coordinator for families booking several vehicles.",
          ],
        },
      ],
    },
    {
      h2: "Booking Process",
      blocks: [
        {
          t: "ol",
          items: [
            "Send dates, addresses, timings and the number of passengers.",
            "We confirm Maharaja availability, share photos and send the quote.",
            "Pay the advance to lock the vehicle; the balance is paid as stated in the confirmation.",
            "Receive the driver's details before the day.",
          ],
        },
        { t: "p", text: "Popular wedding dates fill early, so book as soon as your dates are fixed. Call us or message on [WhatsApp](" + WA + ")." },
      ],
    },
  ],
  faqs: [
    { question: "Can a Maharaja Traveller go to Agra or Jaipur?", answer: "Yes. Outstation trips are per km plus allowance, tolls and taxes. A 460 km Agra round trip at ₹27–₹33 per km is about ₹12,400–₹15,200 for the kilometres." },
    { question: "What is a Maharaja Tempo Traveller?", answer: "The most premium Tempo Traveller fit-out, with wide padded seats, extra legroom and a plusher cabin. It carries fewer passengers than a standard vehicle of the same size." },
    { question: "How many seats does a Maharaja Tempo Traveller have?", answer: "Usually around 9 to 12 passengers plus the driver, depending on the vehicle." },
    { question: "What is the Maharaja Tempo Traveller fare in Delhi?", answer: "Our 12 seater page lists ₹27–₹33 per km for outstation trips depending on the variant; Maharaja is at the top of that range. The exact rate is confirmed in your quote." },
    { question: "Is a Maharaja Tempo Traveller good for a wedding baraat?", answer: "Yes, it is the most common premium choice for the groom's family. Share the venue schedule and timings when booking." },
    { question: "Can we decorate the vehicle?", answer: "Exterior decoration has to be agreed before the booking is confirmed." },
    { question: "How is it different from a luxury Tempo Traveller?", answer: "Luxury usually means 2×1 pushback seats; Maharaja means wider, more padded seats with more legroom." },
    { question: "Is there enough luggage space?", answer: "Less than in a standard vehicle because the seats are bigger. Tell us the luggage count in advance." },
    { question: "How early should we book?", answer: "As early as possible for wedding season dates, because Maharaja vehicles are limited." },
  ],
  related: ["luxury-tempo-traveller-on-rent", "tempo-traveller-for-family-trips", "luxury-car-rental", "ac-tempo-traveller-on-rent"],
  conclusion:
    "A Maharaja Tempo Traveller is the comfort-first choice for weddings, VIP guests and elders on long trips. It carries fewer people and costs more than a standard vehicle, so confirm the layout, luggage space and photos before booking, and book early in wedding season.",
}

export const acTempo: DelhiClusterPage = {
  slug: "ac-tempo-traveller-on-rent",
  group: "tempo",
  keyword: "AC Tempo Traveller on Rent in Delhi",
  secondary: ["AC Tempo Traveller Rental Delhi", "Air Conditioned Tempo Traveller Delhi", "Tempo Traveller with AC on Rent", "AC Group Travel Vehicle Delhi"],
  label: "AC Tempo Traveller in Delhi",
  metaTitle: "AC Tempo Traveller on Rent in Delhi | 9–26 Seats",
  metaDescription:
    "AC Tempo Traveller on rent in Delhi, 9 to 26 seats. Local packages from ₹4,500 and outstation fares from ₹24/km, with roof AC vents and pushback seats.",
  h1: "AC Tempo Traveller on Rent in Delhi",
  intro: [
    "Delhi summers reach well above 40 °C, and the monsoon months are humid. For a group, an **air-conditioned Tempo Traveller** is the difference between a comfortable day out and an exhausting one. Go India Cab offers AC Tempo Travellers from 9 to 26 seats for local Delhi duty and outstation trips.",
    "Fares are published per kilometre for outstation trips and as 8-hour packages for local use, so you can estimate the cost before asking for a quote.",
  ],
  image: { src: TEMPO_IMG, alt: "Air-conditioned Force Tempo Traveller and sedan from Go India Cab in Delhi" },
  facts: [
    ["Sizes", "9 to 26 seats"],
    ["Outstation from", "₹24/km"],
    ["Local from", "₹4,500 (8 hrs/80 km)"],
    ["Cooling", "Roof AC vents"],
  ],
  sections: [
    {
      h2: "Quick Answer: AC Tempo Traveller Rent in Delhi",
      blocks: [
        { t: "p", text: "AC Tempo Travellers in Delhi come in **9, 12, 16, 20, 22 and 26 seat** sizes, all hired with a driver. Outstation rates run from **₹24 per km** (9 seater) to **₹34 per km** (26 seater). Local 8 hour / 80 km packages start at ₹4,500–₹5,000 for a 9 seater and reach ₹7,500–₹8,500 for a 20 seater; 22 and 26 seaters are quoted on request. A ₹500 daily driver allowance applies on outstation trips, and tolls, parking and state taxes are shown separately." },
      ],
    },
    {
      h2: "AC Tempo Traveller Rental Service in Delhi",
      blocks: [
        { t: "p", text: "Tempo Travellers in our range are air-conditioned as standard. The cabin AC is ducted through vents along the roof, so passengers in the back rows get cool air too, not just the driver's cabin. We supply them with a driver for city duty, airport transfers and outstation routes across North India." },
        { t: "p", text: "If you are comparing quotes, check that the vehicle offered is AC for the whole trip, including hill sections, and that the fare is not quoted for a non-AC vehicle. Our quotes state the vehicle size, variant and the fare for that vehicle." },
      ],
    },
    {
      h2: "AC Facilities and Passenger Comfort",
      blocks: [
        {
          t: "ul",
          items: [
            "**Roof-ducted AC vents** spread along the passenger cabin.",
            "**Pushback seats** in the standard layout; 2×1 seats in [luxury Tempo Travellers](/delhi/luxury-tempo-traveller-on-rent).",
            "**Tinted windows and curtains** on many vehicles to keep the sun out.",
            "**Music system** and charging points, depending on the vehicle.",
          ],
        },
        { t: "h3", text: "How AC works on hill roads" },
        { t: "p", text: "On long, steep climbs drivers sometimes switch the AC off for short stretches to protect the engine, and at altitude it is rarely needed. On the plains and expressways, the AC runs throughout." },
      ],
    },
    {
      h2: "Available Seating Capacity",
      blocks: [
        tempoTable(),
        { t: "p", text: "Pick a size with a little spare capacity: a 12 seater for 10 adults leaves room for bags in the cabin. Detailed pages: [9 seater](/9-seater-tempo-traveller-in-delhi), [12 seater](/12-seater-tempo-traveller-in-delhi), [16 seater](/16-seater-tempo-traveller-in-delhi), [20 seater](/20-seater-tempo-traveller-in-delhi), [22 seater](/22-seater-tempo-traveller-in-delhi) and [26 seater](/26-seater-tempo-traveller-in-delhi)." },
      ],
    },
    {
      h2: "AC Tempo Traveller for Local Delhi Travel",
      blocks: [
        { t: "p", text: "For a day in the city, the 8 hours / 80 km package fits most plans: a Delhi sightseeing day, a family function, a school or college visit, or guest pickups for an event. A typical sightseeing day covers India Gate, Humayun's Tomb, Qutub Minar, Lotus Temple and Akshardham (closed on Mondays)." },
        {
          t: "ul",
          items: [
            "Old Delhi lanes around Chandni Chowk are too narrow for a Tempo Traveller; the driver parks nearby.",
            "Parking at monuments and malls is added as per actual.",
            "Pickups across NCR, including [Gurgaon](/taxi-service-in-gurgaon) and [Noida](/popular-routes/cab-service-in-noida), are quoted from the pickup point.",
          ],
        },
      ],
    },
    {
      h2: "AC Tempo Traveller for Outstation Trips",
      blocks: [
        { t: "p", text: "Outstation fares are per kilometre, counted from the pickup point and back. A driver allowance of ₹500 per day applies on outstation trips, and tolls, parking and state entry taxes are listed separately. See [Tempo Traveller for outstation](/delhi/tempo-traveller-for-outstation) for how multi-day trips are charged." },
      ],
    },
    {
      h2: "Delhi to Popular Tourist Destinations",
      blocks: [
        {
          t: "table",
          head: ["Destination", "Approx. km one way", "12 seater, round trip (km only)"],
          rows: [
            ["[Agra](/delhi-to-agra-tempo-traveller)", "230", est(460, 26)],
            ["[Jaipur](/delhi-to-jaipur-cab)", "280", est(560, 26)],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "220", est(440, 26)],
            ["[Mussoorie](/delhi-to-mussoorie-cab-service)", "290", est(580, 26)],
            ["[Shimla](/delhi-to-shimla-cab-service)", "350", est(700, 26)],
          ],
          caption: "Estimated at the standard 12 seater rate of ₹26/km. Allowance, tolls, parking, taxes and any minimum daily running are extra.",
        },
      ],
    },
    {
      h2: "Rental Charges and Booking Options",
      blocks: [
        {
          t: "ul",
          items: [
            "**Local package**: fixed hours and kilometres within Delhi NCR; extra time and kilometres charged as per the quote.",
            "**One-way outstation**: available on some routes; the return distance of the vehicle may be charged.",
            "**Round trip**: per-km fare for the full distance plus the daily allowance.",
            "**Airport transfer**: point-to-point fare quoted on request.",
          ],
        },
      ],
    },
    {
      h2: "Vehicle Facilities and Luggage Space",
      blocks: [
        { t: "p", text: "Luggage goes behind the last row and, on many vehicles, on a covered roof carrier. As a rough guide from our vehicle pages: about 8 bags in a 9 seater, 10 in a 12 seater, 12 in a 16 seater and 15 in a 20 seater. Large trolley suitcases take more space, so share the count when booking." },
      ],
    },
    {
      h2: "Keeping the Group Comfortable in Summer",
      blocks: [
        {
          t: "ul",
          items: [
            "Start outstation trips early in the morning in April–June, before the worst heat.",
            "Ask the driver to pre-cool the vehicle before passengers board.",
            "Keep curtains drawn on the sunny side; carry water for everyone.",
            "Plan sightseeing stops for the morning and evening, and drive in the afternoon.",
          ],
        },
      ],
    },
    {
      h2: "Which Size AC Tempo Traveller Should You Book?",
      blocks: [
        {
          t: "table",
          head: ["Group size", "Recommended vehicle", "Outstation rate"],
          rows: [
            ["6–9 people", "[9 seater](/9-seater-tempo-traveller-in-delhi)", "₹24/km"],
            ["10–12 people", "[12 seater](/12-seater-tempo-traveller-in-delhi)", "₹26/km"],
            ["13–16 people", "[16 seater](/16-seater-tempo-traveller-in-delhi)", "₹28/km"],
            ["17–20 people", "[20 seater](/20-seater-tempo-traveller-in-delhi)", "₹30/km"],
            ["21–26 people", "[22 seater](/22-seater-tempo-traveller-in-delhi) or [26 seater](/26-seater-tempo-traveller-in-delhi)", "₹32–₹34/km"],
            ["27 or more", "[Bus rental](/bus-rental-in-delhi) or two vehicles", "On quote"],
          ],
        },
        { t: "p", text: "On trips longer than five or six hours, leave one or two seats empty for bags and stretching. For example, a group of 11 with suitcases travels better in a 16 seater than a full 12 seater, and the difference is only ₹2 per km." },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Published per-km and package fares on our Tempo Traveller pages.",
            "Six sizes, so you do not pay for seats you do not need.",
            "Itemised quotes and a confirmed vehicle number before travel.",
            "Delhi-based team for route planning and support during the trip.",
          ],
        },
      ],
    },
    {
      h2: "How to Book an AC Tempo Traveller",
      blocks: [
        {
          t: "ol",
          items: [
            "Enter your trip in the search box, call us, or send details on [WhatsApp](" + WA + ").",
            "Choose the seat count and confirm the quote.",
            "Pay the advance; receive the driver's details before travel.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { question: "Which Tempo Traveller size is best for 15 people?", answer: "A 16 seater. For 15 people with large suitcases on a long trip, ask about a 20 seater for extra luggage room." },
    { question: "Are your Tempo Travellers air-conditioned?", answer: "Yes, the Tempo Travellers we supply are AC, with vents along the passenger cabin." },
    { question: "What is the AC Tempo Traveller rate in Delhi?", answer: "Outstation: ₹24/km (9 seater), ₹26 (12), ₹28 (16), ₹30 (20), ₹32 (22) and ₹34/km (26 seater). Local 8 hrs/80 km from ₹4,500 for a 9 seater." },
    { question: "Is the driver allowance included?", answer: "No. A driver allowance of ₹500 per day applies on outstation trips and is shown in the quote." },
    { question: "Does the AC work in the hills?", answer: "Yes, though drivers may switch it off briefly on long steep climbs. At altitude it is rarely needed." },
    { question: "Can a Tempo Traveller enter Old Delhi?", answer: "Not the narrow lanes of Chandni Chowk; the driver parks at the nearest suitable spot." },
    { question: "How much luggage fits?", answer: "Roughly 8 bags in a 9 seater and 10 in a 12 seater; share your count so we can confirm." },
    { question: "Do you pick up from Gurgaon and Noida?", answer: "Yes, pickups across Delhi NCR are available." },
    { question: "Can I book one way?", answer: "On some routes. The vehicle's return distance may be charged; the quote will say." },
  ],
  related: ["tempo-traveller-for-outstation", "luxury-tempo-traveller-on-rent", "tempo-traveller-for-corporate-trips", "ertiga-cab-service"],
  conclusion:
    "An AC Tempo Traveller keeps a group comfortable through Delhi's heat and long highway days. Pick the size that fits your passengers and luggage, use the published per-km and package fares to estimate the cost, and confirm the final fare in a written quote.",
}

export const outstationTempo: DelhiClusterPage = {
  slug: "tempo-traveller-for-outstation",
  group: "tempo",
  keyword: "Tempo Traveller for Outstation in Delhi",
  secondary: ["Outstation Tempo Traveller Delhi", "Tempo Traveller for Outstation Trips", "Delhi Outstation Group Travel", "Tempo Traveller Rental for Long Distance"],
  label: "Tempo Traveller for Outstation from Delhi",
  metaTitle: "Tempo Traveller for Outstation in Delhi | Per-km Fares",
  metaDescription:
    "Outstation Tempo Traveller from Delhi: ₹24–₹34/km, ₹500/day driver allowance, one-way and round trips to Agra, Jaipur, Haridwar, Manali and more.",
  h1: "Tempo Traveller for Outstation in Delhi",
  intro: [
    "Most groups that hire a Tempo Traveller in Delhi are leaving the city: a weekend in the hills, a pilgrimage, a Golden Triangle tour or a wedding in another state. This page explains how **outstation Tempo Traveller fares** work, so you can compare quotes properly.",
    "**Go India Cab** runs outstation Tempo Travellers from Delhi NCR in 9 to 26 seater sizes, with a written quote that lists every charge.",
  ],
  image: { src: TEMPO_UP_IMG, alt: "Force Tempo Traveller for outstation group trips from Delhi with Uttar Pradesh landmarks" },
  facts: [
    ["Fare basis", "Per km, round trip"],
    ["From", "₹24/km (9 seater)"],
    ["Driver allowance", DRIVER_ALLOWANCE],
    ["Trip types", "One-way, round, multi-day"],
  ],
  sections: [
    {
      h2: "Quick Answer: How Is an Outstation Tempo Traveller Fare Calculated?",
      blocks: [
        { t: "p", text: "Outstation fare = **total kilometres × per-km rate + ₹500 per day driver allowance + tolls, parking and state entry taxes**. Per-km rates are ₹24 (9 seater), ₹26 (12), ₹28 (16), ₹30 (20), ₹32 (22) and ₹34 (26 seater). Example: a 12 seater from Delhi to Jaipur and back over two days covers about 560 km, so 560 × ₹26 = ₹14,560 plus ₹1,000 allowance, or roughly ₹15,560 before tolls and taxes." },
      ],
    },
    {
      h2: "Outstation Tempo Traveller Rental in Delhi",
      blocks: [
        { t: "p", text: "An outstation booking means the vehicle leaves Delhi NCR. The fare is calculated on the total kilometres the vehicle runs, from your pickup point to the destination, any sightseeing on the way and back to Delhi. On top of that come the driver's daily allowance and actual road costs such as tolls and state entry taxes." },
        { t: "p", text: "Because Tempo Travellers are commercial vehicles, they need state permits for each state on your route. We plan the permit and tax for every state you will enter and show it as a separate line, so there are no surprise payments at the border." },
      ],
    },
    {
      h2: "Delhi to Popular Tourist Destinations",
      blocks: [
        {
          t: "table",
          head: ["Destination", "One way", "Suggested days"],
          rows: [
            ["[Agra](/delhi-to-agra-tempo-traveller)", "230 km", "1 (same day) or 2"],
            ["[Jaipur](/delhi-to-jaipur-cab)", "280 km", "2–3"],
            ["[Haridwar](/delhi-to-haridwar-cab-service) and [Rishikesh](/delhi-to-rishikesh-cab)", "220–240 km", "2–3"],
            ["[Mussoorie](/delhi-to-mussoorie-cab-service)", "290 km", "3"],
            ["[Nainital](/delhi-to-nainital-cab-service)", "300 km", "3"],
            ["[Shimla](/delhi-to-shimla-cab-service)", "350 km", "3–4"],
            ["[Amritsar](/delhi-to-amritsar-cab-service)", "450 km", "3"],
            ["[Manali](/delhi-to-manali-cab-service)", "540 km", "5–6"],
          ],
          caption: "Approximate road distances from central Delhi.",
        },
      ],
    },
    {
      h2: "Family and Group Outstation Travel",
      blocks: [
        { t: "p", text: "The value of a Tempo Traveller on an outstation trip is that the per-km fare is shared. A 12 seater at ₹26/km costs about ₹2.2 per person per km when 12 travel, less than separate cars and with the group together. Families, friends, college groups, religious groups and office teams all book on the same basis." },
        { t: "p", text: "Families planning a holiday can also read [Tempo Traveller for family trips](/delhi/tempo-traveller-for-family-trips); offices should see [Tempo Traveller for corporate trips](/delhi/tempo-traveller-for-corporate-trips)." },
      ],
    },
    {
      h2: "Available Seating Configurations",
      blocks: [
        tempoTable(),
        { t: "p", text: "On hill routes, smaller vehicles (9 to 16 seats) are easier on narrow roads and in hill-town parking. For very large groups, two medium vehicles can be more practical than one 26 seater." },
      ],
    },
    {
      h2: "One-Way and Round-Trip Booking",
      blocks: [
        { t: "h3", text: "Round trip" },
        { t: "p", text: "The vehicle stays with you for the whole trip and brings you back. You pay for the total kilometres plus the allowance for each day. This is the usual choice for tours." },
        { t: "h3", text: "One way" },
        { t: "p", text: "You are dropped at the destination and the vehicle returns empty. Because the return run still costs the operator, one-way fares on many routes include part or all of the return distance. Ask for a one-way quote if you will come back by train or flight." },
      ],
    },
    {
      h2: "Multi-Day Outstation Travel",
      blocks: [
        {
          t: "ul",
          items: [
            "A **minimum daily running** distance may apply, so a rest day in one place still has a charge. It is written in your quote.",
            "The **driver allowance** is charged per day and covers the driver's food and stay.",
            "**Night driving** is avoided where possible; night charges, if any, are listed in the quote.",
            "Hotel bookings are yours; we only provide the vehicle and driver.",
          ],
        },
      ],
    },
    {
      h2: "Fare, Driver Allowance and Additional Charges",
      blocks: [
        {
          t: "table",
          head: ["Charge", "How it works"],
          rows: [
            ["Per-km fare", "₹24–₹34/km depending on seats, on total km run"],
            ["Driver allowance", "₹500 per day"],
            ["Tolls and parking", "As per actual"],
            ["State permit / entry tax", "Per state entered, as per actual"],
            ["GST", "As applicable"],
          ],
        },
        { t: "p", text: `Example: a 3-day Delhi → Haridwar → Rishikesh → Delhi trip of about 520 km in a 12 seater is around ${est(520, 26)} for kilometres, plus ₹1,500 allowance for 3 days, tolls and the Uttarakhand entry tax. If the minimum daily running is higher than your actual kilometres, the minimum applies.` },
      ],
    },
    {
      h2: "Pickup and Drop Facilities",
      blocks: [
        { t: "p", text: "We pick up from homes, hotels, offices, railway stations and the airport anywhere in Delhi NCR. Multiple pickup points can be arranged; add a little time for each stop, and list them in the booking so the route is planned in advance." },
      ],
    },
    {
      h2: "How to Compare Outstation Quotes",
      blocks: [
        {
          t: "ul",
          items: [
            "Check that both quotes are for the **same seat count and variant** (standard, luxury or Maharaja).",
            "Ask whether the **minimum daily running** is included and how much it is.",
            "Check whether the **driver allowance, tolls and state taxes** are inside or outside the price.",
            "For one-way trips, ask whether the **vehicle's return distance** is charged.",
            "Confirm the **pickup and drop points**; kilometres usually start from the operator's garage or your pickup point.",
          ],
        },
      ],
    },
    {
      h2: "Best Time to Travel on Popular Routes from Delhi",
      blocks: [
        {
          t: "ul",
          items: [
            "**Hill stations** ([Shimla](/delhi-to-shimla-cab-service), [Manali](/delhi-to-manali-cab-service), [Mussoorie](/delhi-to-mussoorie-cab-service)): March to June and September to November. In the monsoon (July–September) landslides can close roads; keep a buffer day.",
            "**Rajasthan** ([Jaipur](/delhi-to-jaipur-cab)): October to March is the most pleasant; summer afternoons are very hot.",
            "**Agra**: all year, but the Taj Mahal is closed on Fridays, so plan around it. See [Delhi to Agra](/delhi-to-agra-cab-service).",
            "**Haridwar and Rishikesh**: busy during the Kanwar Yatra in the Sawan month (usually July–August), when traffic diversions apply on the Delhi–Meerut–Haridwar route.",
            "**Winter fog** (December–January): early-morning visibility on the plains can be very low, so start after sunrise on long highway stretches.",
          ],
        },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Per-km fares published on our Tempo Traveller pages.",
            "State taxes and permits planned before the trip.",
            "Drivers who regularly run Delhi's highway and hill routes.",
            "Itemised quote; the vehicle number shared before departure.",
          ],
        },
      ],
    },
    {
      h2: "Booking Process",
      blocks: [
        {
          t: "ol",
          items: [
            "Send the route, dates, pickup points and group size by call or [WhatsApp](" + WA + ").",
            "We recommend a vehicle size and send an itemised quote.",
            "Confirm with an advance; the balance is paid as stated in the confirmation.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { question: "Can we change the itinerary during the trip?", answer: "Yes. Extra kilometres are charged at the same per-km rate; tell the driver and keep us informed so permits and taxes are covered." },
    { question: "How are outstation Tempo Traveller fares calculated?", answer: "Per kilometre on the total distance run from pickup and back, plus a driver allowance of ₹500 per day, tolls, parking, state taxes and GST." },
    { question: "What is the per-km rate?", answer: "₹24 (9 seater), ₹26 (12), ₹28 (16), ₹30 (20), ₹32 (22) and ₹34/km (26 seater) for the standard variant." },
    { question: "Is there a minimum kilometre charge per day?", answer: "A minimum daily running may apply on outstation days; it is written in your quote." },
    { question: "Can I book a one-way Tempo Traveller?", answer: "Yes on many routes, but the fare may include the vehicle's return distance." },
    { question: "Who pays for the driver's hotel?", answer: "The daily allowance covers the driver's food and stay." },
    { question: "Do you handle state permits?", answer: "We plan the permits and entry taxes for every state on your route and show them in the quote." },
    { question: "Which size is best for hill stations?", answer: "9 to 16 seaters are easiest on narrow hill roads; for bigger groups consider two vehicles." },
    { question: "Can we pick up from several places?", answer: "Yes, list all pickup points when booking." },
  ],
  related: ["ac-tempo-traveller-on-rent", "tempo-traveller-for-family-trips", "luxury-tempo-traveller-on-rent", "innova-crysta-cab-service"],
  conclusion:
    "Outstation Tempo Traveller trips from Delhi are charged per kilometre for the full distance, with a daily driver allowance and road costs on top. Compare quotes on the same basis, check for minimum daily running and one-way return charges, and ask for every charge in writing before you confirm.",
}

export const corporateTempo: DelhiClusterPage = {
  slug: "tempo-traveller-for-corporate-trips",
  group: "tempo",
  keyword: "Tempo Traveller for Corporate Trips in Delhi",
  secondary: ["Corporate Tempo Traveller Delhi", "Corporate Group Transportation Delhi", "Office Trip Tempo Traveller", "Corporate Event Transportation Delhi", "Employee Transportation for Group Trips"],
  label: "Tempo Traveller for Corporate Trips in Delhi",
  metaTitle: "Tempo Traveller for Corporate Trips in Delhi | GST Billing",
  metaDescription:
    "Tempo Traveller for corporate trips in Delhi NCR: offsites, event shuttles and team outings. 9–26 seats, itemised quotes and GST invoices on request.",
  h1: "Tempo Traveller for Corporate Trips in Delhi",
  intro: [
    "Offsites, team outings, conference shuttles, factory visits and client delegations all need the same thing: a group moved on time, with one invoice and one person to call. **Go India Cab** provides Tempo Travellers for companies in Delhi, Gurgaon and Noida, from 9 to 26 seats.",
    "Send the schedule and headcount; you get an itemised quote that your finance team can match against the final bill.",
  ],
  image: { src: TEMPO_IMG, alt: "Go India Cab Tempo Traveller and sedan for corporate group travel in Delhi" },
  facts: [
    ["Sizes", "9 to 26 seats"],
    ["Coverage", "Delhi, Gurgaon, Noida, NCR"],
    ["Billing", "Itemised; GST invoice on request"],
    ["Booking", "One coordinator per event"],
  ],
  sections: [
    {
      h2: "Quick Answer: Hiring a Tempo Traveller for a Corporate Trip in Delhi",
      blocks: [
        { t: "p", text: "Companies in Delhi NCR hire Tempo Travellers in **9 to 26 seat** sizes for offsites, conference shuttles, client visits and team outings. Outstation trips cost **₹24–₹34 per km** depending on size, plus a ₹500 daily driver allowance, tolls and taxes; local duty is quoted as hourly packages. Go India Cab, based in Todapur, New Delhi, provides one coordinator per booking, itemised quotes and **GST invoices on request**, with pickups from office campuses in Gurgaon, Noida, Aerocity and central Delhi." },
      ],
    },
    {
      h2: "Corporate Tempo Traveller Rental in Delhi",
      blocks: [
        { t: "p", text: "Corporate group travel is less about the vehicle and more about the schedule. A team of 14 needs to leave Cyber City at 7:30 for a resort in Neemrana, a delegation needs to move between a Connaught Place hotel and an Aerocity convention centre, or a plant visit needs staff collected from three metro stations. We plan the vehicles around those timings." },
        { t: "p", text: "For senior executives or small client groups, a sedan or [Innova Crysta](/delhi/innova-crysta-cab-service) often works better; for 9 or more people, a Tempo Traveller is usually cheaper per head and keeps the group together." },
      ],
    },
    {
      h2: "Office Trips and Employee Group Travel",
      blocks: [
        {
          t: "ul",
          items: [
            "**Team offsites** at resorts around Delhi NCR and in the hills.",
            "**Annual outings** to Agra, Jaipur, Rishikesh or Mussoorie.",
            "**Training batches** moving between a hotel and a training centre.",
            "**Night-shift or event-day drops**, planned as a route with fixed stops.",
          ],
        },
        { t: "p", text: "Share the employee pickup points as a list with times; we turn it into a route and tell you how many vehicles you need." },
      ],
    },
    {
      h2: "Corporate Events and Business Meetings",
      blocks: [
        { t: "p", text: "For conferences, launches and exhibitions, Tempo Travellers run as shuttles between hotels, the venue and the airport. The booking can be on a local package with fixed hours and kilometres for each vehicle, with extra time charged as per the quote." },
        { t: "note", text: "Exhibition venues and large hotels have their own pickup and parking rules. Send us the venue's transport guidelines so drivers know where to wait." },
      ],
    },
    {
      h2: "Corporate Outstation Travel",
      blocks: [
        { t: "p", text: "Outstation offsites are charged per kilometre for the total distance, plus a driver allowance of ₹500 per day and road costs. Popular choices for corporate groups from Delhi NCR include [Jaipur](/delhi-to-jaipur-cab), [Rishikesh](/delhi-to-rishikesh-cab), [Mussoorie](/delhi-to-mussoorie-cab-service) and [Agra](/delhi-to-agra-tempo-traveller)." },
        { t: "p", text: "Plan departures from Gurgaon and Noida early on weekdays: the morning traffic between NCR cities can add an hour before you reach the highway." },
      ],
    },
    {
      h2: "Available Seating Configurations",
      blocks: [
        tempoTable(),
        { t: "p", text: "For client-facing trips, ask about [luxury Tempo Travellers](/delhi/luxury-tempo-traveller-on-rent) with 2×1 seating." },
      ],
    },
    {
      h2: "Corporate Pickup and Drop Facilities",
      blocks: [
        {
          t: "ul",
          items: [
            "Pickups from office campuses in Gurgaon, Noida and Delhi, hotels, metro stations and the airport.",
            "Multiple pickup points on one route, with a time for each stop.",
            "The driver's name, phone and vehicle number shared before the trip so your admin team can brief employees.",
            "Airport transfers for visiting teams, with the flight tracked.",
          ],
        },
      ],
    },
    {
      h2: "Corporate Booking and Billing Support",
      blocks: [
        { t: "p", text: "Finance teams usually need three things: a quote that matches the invoice, the company's GST details on the invoice, and supporting proof for tolls and parking. Tell us the billing entity and GST number at the time of booking. The quote lists each charge separately, and toll and parking receipts can be shared where available." },
        { t: "p", text: "Payment terms and any credit arrangement for repeat corporate bookings are agreed separately; ask our team." },
      ],
    },
    {
      h2: "Corporate Rental Packages",
      blocks: [
        {
          t: "table",
          head: ["Package", "Use", "How it is charged"],
          rows: [
            ["Local 8 hrs / 80 km", "Event shuttles, city visits", "Fixed package; extra hours and km as per quote"],
            ["Airport transfer", "Arriving or departing teams", "Point-to-point fare"],
            ["Outstation round trip", "Offsites and outings", "Per km + ₹500/day allowance + road costs"],
            ["Multi-vehicle event", "Large teams", "Per vehicle, one consolidated quote"],
          ],
        },
      ],
    },
    {
      h2: "Planning Checklist for HR and Admin Teams",
      blocks: [
        {
          t: "ol",
          items: [
            "Final headcount and a list of names with phone numbers.",
            "Pickup points and times, and a single meeting point if possible.",
            "Destination address, check-in time and any venue rules for vehicles.",
            "Return plan: same day or another date, and the drop points.",
            "Billing entity, GST number and who approves the quote.",
            "One contact person on the trip who can coordinate with the driver.",
          ],
        },
      ],
    },
    {
      h2: "Popular Corporate Offsite Destinations from Delhi",
      blocks: [
        {
          t: "table",
          head: ["Destination", "Approx. km one way", "Why teams go", "16 seater round trip (km only)"],
          rows: [
            ["[Jaipur](/delhi-to-jaipur-cab)", "280", "Heritage hotels, team dinners", "about ₹15,700"],
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "240", "Riverside camps, adventure activities", "about ₹13,400"],
            ["[Agra](/delhi-to-agra-cab-service)", "230", "One-day team outing to the Taj Mahal", "about ₹12,900"],
            ["[Mussoorie](/delhi-to-mussoorie-cab-service)", "290", "Hill resorts for two-day offsites", "about ₹16,200"],
          ],
          caption: "At ₹28/km for a 16 seater. Driver allowance, tolls, parking and state taxes extra.",
        },
      ],
    },
    {
      h2: "Conference and Event Shuttles in Delhi",
      blocks: [
        { t: "p", text: "For conferences at venues such as Bharat Mandapam (Pragati Maidan), Yashobhoomi in Dwarka or the hotels at Aerocity, companies often run Tempo Travellers in loops between hotels, the venue and the airport. Share the event schedule, the number of delegates per slot and the hotel list; we suggest how many vehicles you need and quote them by the hour. A coordinator keeps drivers in sync so delegates are not left waiting after sessions end." },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Single coordinator for the event or trip.",
            "Itemised quotes that match the final bill.",
            "Vehicles from 9 to 26 seats, plus cars for executives.",
            "Delhi-based team familiar with NCR office districts and venues.",
          ],
        },
      ],
    },
    {
      h2: "Corporate Booking",
      blocks: [
        {
          t: "ol",
          items: [
            "Email or [WhatsApp](" + WA + ") the schedule, headcount, pickup points and billing details.",
            "We propose vehicle sizes and send an itemised quote.",
            "Confirm; the driver and vehicle details are shared before the trip.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { question: "Can the same vehicle stay with us for a two-day offsite?", answer: "Yes. Multi-day trips are charged per km with a daily driver allowance, and a minimum daily running may apply; it is written in the quote." },
    { question: "Do you provide GST invoices for corporate bookings?", answer: "Yes, share the company's billing name and GST number when booking." },
    { question: "Can you handle several vehicles for one event?", answer: "Yes. We quote per vehicle and give you one consolidated quote and a single coordinator." },
    { question: "What does a corporate Tempo Traveller cost for an offsite?", answer: "Outstation trips are per km (₹24–₹34/km by size) plus ₹500 per day allowance and road costs. Local packages start at ₹4,500 for a 9 seater." },
    { question: "Do you pick up from Gurgaon and Noida offices?", answer: "Yes, from office campuses across Delhi NCR." },
    { question: "Can employees be picked up from different places?", answer: "Yes, send a list of pickup points and times and we plan the route." },
    { question: "Is a luxury option available for clients?", answer: "Yes, luxury Tempo Travellers with 2×1 seats can be arranged subject to availability." },
    { question: "How early should we book for a conference?", answer: "As early as possible, especially for large events or busy seasons." },
    { question: "Do you offer credit for repeat bookings?", answer: "Payment terms for repeat corporate clients are agreed separately with our team." },
  ],
  related: ["luxury-tempo-traveller-on-rent", "innova-crysta-cab-service", "ac-tempo-traveller-on-rent", "luxury-car-rental"],
  conclusion:
    "Corporate group travel works best with clear schedules, the right vehicle size and billing that matches the quote. Send the headcount, timings and billing details, and we will propose vehicles and an itemised fare for your trip or event.",
}

export const familyTempo: DelhiClusterPage = {
  slug: "tempo-traveller-for-family-trips",
  group: "tempo",
  keyword: "Tempo Traveller for Family Trips in Delhi",
  secondary: ["Family Tempo Traveller Rental Delhi", "Tempo Traveller for Family Outstation Trips", "Family Group Travel Vehicle Delhi", "Tempo Traveller for Family Tour"],
  label: "Tempo Traveller for Family Trips in Delhi",
  metaTitle: "Tempo Traveller for Family Trips in Delhi | Go India Cab",
  metaDescription:
    "Tempo Traveller for family trips from Delhi: holidays, pilgrimages and family functions. 9–26 seats, luggage space, planned breaks, from ₹24/km.",
  h1: "Tempo Traveller for Family Trips in Delhi",
  intro: [
    "Big Indian family trips rarely fit in one car: grandparents, cousins, children and a mountain of luggage. A **Tempo Traveller** keeps everyone together, with one driver, one fare and space to stretch out. Go India Cab arranges family Tempo Travellers from Delhi for holidays, pilgrimages and family functions in other cities.",
    "Below you will find which size suits your family, popular trips, and how the fare is worked out.",
  ],
  image: { src: TEMPO_UP_IMG, alt: "Force Tempo Traveller for family trips from Delhi to temples and holiday spots" },
  facts: [
    ["Sizes", "9 to 26 seats"],
    ["Luggage", "8 to 20 bags by size"],
    ["From", "₹24/km outstation"],
    ["Trip types", "Holiday, pilgrimage, functions"],
  ],
  sections: [
    {
      h2: "Quick Answer: Which Tempo Traveller Is Best for a Family Trip?",
      blocks: [
        { t: "p", text: "For **8–9 people** book a 9 seater, for **10 people** a 12 seater, and for **12–15 people** a 16 seater, leaving a seat or two free for bags on long drives. Outstation fares are ₹24–₹34 per km by size plus a ₹500 daily driver allowance, tolls and state taxes. For a family of ten sharing a 12 seater, a Delhi–Agra–Delhi day trip works out at roughly ₹1,200 per person for the kilometres." },
      ],
    },
    {
      h2: "Family Tempo Traveller Rental in Delhi",
      blocks: [
        { t: "p", text: "A family trip has different needs from a corporate or college trip: more luggage, more stops, children who get carsick and elders who cannot sit for four hours straight. We plan the day around that, with breaks every two to three hours, food stops at clean dhabas and arrival at the hotel before dark wherever possible." },
      ],
    },
    {
      h2: "Comfortable Group Travel for Families",
      blocks: [
        {
          t: "ul",
          items: [
            "Ask for the **front rows for elders**: they are easier to get in and out of, and bump less.",
            "Children's car seats are not standard in Indian Tempo Travellers; bring a booster seat if you use one.",
            "Keep motion-sickness tablets handy for hill roads.",
            "Carry a small bag in the cabin with water, snacks and medicines, as the main luggage is at the back.",
            "For maximum comfort on long drives, consider a [luxury](/delhi/luxury-tempo-traveller-on-rent) or [Maharaja](/delhi/maharaja-tempo-traveller-on-rent) layout.",
          ],
        },
      ],
    },
    {
      h2: "Available Seating and Luggage Capacity",
      blocks: [
        {
          t: "table",
          head: ["Size", "Family size", "Bags (approx.)"],
          rows: [
            ["[9 seater](/9-seater-tempo-traveller-in-delhi)", "6–8 people with luggage", "8"],
            ["[12 seater](/12-seater-tempo-traveller-in-delhi)", "9–11 people", "10"],
            ["[16 seater](/16-seater-tempo-traveller-in-delhi)", "12–15 people", "12"],
            ["[20 seater](/20-seater-tempo-traveller-in-delhi)", "16–19 people", "15"],
            ["[26 seater](/26-seater-tempo-traveller-in-delhi)", "20–25 people", "20"],
          ],
          caption: "Leave one or two seats free for bags and comfort on long trips.",
        },
      ],
    },
    {
      h2: "Family Outstation Trips from Delhi",
      blocks: [
        { t: "p", text: "Family favourites from Delhi, with approximate one-way distances: [Agra](/delhi-to-agra-tempo-traveller) 230 km for the Taj Mahal (closed on Fridays, free for children under 15), [Jaipur](/delhi-to-jaipur-cab) 280 km for forts and palaces, [Mussoorie](/delhi-to-mussoorie-cab-service) 290 km and [Nainital](/delhi-to-nainital-cab-service) 300 km for a summer break, and [Shimla](/delhi-to-shimla-cab-service) 350 km." },
        tempoTable([9, 12, 16, 20], "Standard variant fares. Driver allowance ₹500 per day, tolls, parking, state taxes and GST extra."),
      ],
    },
    {
      h2: "Family Holiday and Religious Trips",
      blocks: [
        {
          t: "table",
          head: ["Pilgrimage", "Approx. km one way", "Note"],
          rows: [
            ["[Vrindavan](/delhi-to-vrindavan-cab-service) and [Mathura](/delhi-to-mathura-cab-service)", "180–190", "Temple timings change through the day"],
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "220", "Evening Ganga Aarti at Har Ki Pauri"],
            ["[Ayodhya](/delhi-to-ayodhya-cab-service)", "690", "Usually a 2-day drive each way or a long day"],
            ["Katra (Vaishno Devi)", "630", "Yatra registration is separate from the cab booking"],
            ["[Amritsar](/delhi-to-amritsar-cab-service)", "450", "Golden Temple open day and night"],
          ],
        },
        { t: "p", text: "During festival seasons and the Kanwar Yatra (usually July), roads to Haridwar and Rishikesh get crowded or partly closed. We plan departure times around these." },
      ],
    },
    {
      h2: "One-Way and Round-Trip Options",
      blocks: [
        { t: "p", text: "Most family trips are round trips, with the vehicle staying with you. A one-way booking suits families relocating or travelling to a wedding and returning separately; the vehicle's return distance may be included in the fare. Ask for both options if you are unsure." },
      ],
    },
    {
      h2: "Rental Fare and Booking Details",
      blocks: [
        { t: "p", text: `Example: a family of 11 going Delhi → Jaipur → Delhi over two days (about 600 km with local sightseeing) in a 12 seater at ₹26/km is about ${est(600, 26)} for kilometres plus ₹1,000 driver allowance, tolls, parking and the Rajasthan entry tax. That is roughly ₹1,400 per person for the kilometres.` },
        { t: "p", text: "For a day of family functions within Delhi, local packages start at ₹4,500 for a 9 seater (8 hours / 80 km)." },
      ],
    },
    {
      h2: "Family Travel Safety and Comfort",
      blocks: [
        {
          t: "ul",
          items: [
            "Seat belts are fitted; ask children to use them on highways.",
            "We avoid long night drives and plan hill sections in daylight.",
            "The driver's name, phone and vehicle number are shared before the trip.",
            "In December and January, dense morning fog can delay departures; we start later if needed.",
          ],
        },
      ],
    },
    {
      h2: "Packing List for a Family Road Trip",
      blocks: [
        {
          t: "ul",
          items: [
            "Water bottles, snacks and wet wipes in a cabin bag.",
            "Medicines for elders, and motion-sickness tablets for hill roads.",
            "Shawls or jackets: AC cabins and hill evenings can be cold.",
            "IDs for every adult; some temples and hotels ask for them.",
            "Phone chargers; most vehicles have charging points, but bring a power bank.",
          ],
        },
      ],
    },
    {
      h2: "Sample 3-Day Family Itinerary: Delhi, Haridwar and Rishikesh",
      blocks: [
        {
          t: "ol",
          items: [
            "**Day 1, Delhi to [Haridwar](/delhi-to-haridwar-cab-service)** (about 220 km): leave early, reach by afternoon, and attend the evening Ganga Aarti at Har Ki Pauri.",
            "**Day 2, Haridwar to [Rishikesh](/delhi-to-rishikesh-cab)** (a short drive): visit Ram Jhula and the ghats, and see the evening aarti at Triveni Ghat or Parmarth Niketan.",
            "**Day 3, Rishikesh to Delhi** (about 240 km): start after breakfast and break the journey for lunch.",
          ],
        },
        { t: "p", text: "With local driving, the trip comes to roughly 520 km. In a 12 seater at ₹26 per km that is about ₹13,500, plus ₹1,500 driver allowance for three days, tolls and the Uttarakhand entry tax. Shared by ten people, the vehicle costs about ₹1,500 each." },
      ],
    },
    {
      h2: "Why Families Choose One Tempo Traveller over Two Cars",
      blocks: [
        { t: "p", text: "With one vehicle, the whole family travels, stops and eats together, and there is one driver to coordinate instead of two. Per km, a 12 seater at ₹26 costs about the same as two Ertigas at ₹14 each (₹28), and it carries more luggage. Two cars make sense only when the group plans to split up at the destination." },
      ],
    },
    {
      h2: "Why Choose GO INDIA CAB",
      blocks: [
        {
          t: "ul",
          items: [
            "Vehicle size matched to your family and luggage.",
            "Breaks and food stops planned for elders and children.",
            "Published fares and an itemised quote.",
            "Pickup from any address in Delhi NCR.",
          ],
        },
      ],
    },
    {
      h2: "How to Book",
      blocks: [
        {
          t: "ol",
          items: [
            "Send the number of adults, children and bags, the dates and the places you want to visit.",
            "We suggest a vehicle size and day-by-day timing, with a written quote.",
            "Confirm with an advance and receive the driver details before departure.",
          ],
        },
        { t: "p", text: "Call us or message on [WhatsApp](" + WA + ")." },
      ],
    },
  ],
  faqs: [
    { question: "Is there space for a folded wheelchair?", answer: "Usually yes, in the luggage area. Tell us in advance so we keep the space free and plan the seating." },
    { question: "Which Tempo Traveller is best for a family of 10?", answer: "A 12 seater: it seats 10 comfortably and leaves space for bags." },
    { question: "Is a Tempo Traveller cheaper than two cars for a family?", answer: "Usually yes for 8 or more people, because one per-km fare is shared and there is only one driver allowance." },
    { question: "Do children pay entry at the Taj Mahal?", answer: "Children under 15 enter free. The Taj Mahal is closed on Fridays." },
    { question: "Are child seats available?", answer: "They are not standard; bring a booster seat if you use one." },
    { question: "Can we stop for meals and temples on the way?", answer: "Yes. Tell the driver where you want to stop; long breaks may add time to the day." },
    { question: "What is the fare for a family trip to Haridwar?", answer: "About 440 km round trip; in a 12 seater at ₹26/km that is around ₹11,400 for kilometres plus allowance, tolls and taxes." },
    { question: "Do you book hotels?", answer: "No. We provide the vehicle and driver; hotels are booked separately." },
    { question: "Can elders sit in front?", answer: "Yes, ask for the front rows for elders; they are easier to access." },
  ],
  related: ["tempo-traveller-for-outstation", "luxury-tempo-traveller-on-rent", "7-seater-innova-crysta-rental", "kia-carens-cab-service"],
  conclusion:
    "For families of eight or more, a Tempo Traveller keeps everyone together and usually costs less than several cars. Choose a size with room to spare for luggage, plan breaks for elders and children, and get the fare in writing before you travel.",
}

export const tempoPages = [luxuryTempo, maharajaTempo, acTempo, outstationTempo, corporateTempo, familyTempo]
