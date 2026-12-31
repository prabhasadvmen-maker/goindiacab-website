// Hub links from the main Delhi page to every related cluster. Each href was checked to open directly.
import Link from "next/link";

const GROUPS: { title: string; note: string; links: [href: string, label: string][] }[] = [
  {
    title: "Outstation Cabs from Delhi",
    note: "One-way and round-trip cabs to popular cities and hill stations.",
    links: [
      ["/delhi-to-jaipur-cab", "Delhi to Jaipur cab"],
      ["/delhi-to-chandigarh-cab", "Delhi to Chandigarh cab"],
      ["/delhi-to-shimla-cab", "Delhi to Shimla cab"],
      ["/delhi-to-manali-cab", "Delhi to Manali cab"],
      ["/delhi-to-kullu-cab", "Delhi to Kullu cab"],
      ["/delhi-to-mcleodganj-cab", "Delhi to McLeodganj cab"],
      ["/delhi-to-rishikesh-cab", "Delhi to Rishikesh cab"],
      ["/delhi-to-haridwar-cab-service", "Delhi to Haridwar cab"],
      ["/delhi-to-dehradun-cab-service", "Delhi to Dehradun cab"],
      ["/delhi-to-mussoorie-cab-service", "Delhi to Mussoorie cab"],
      ["/delhi-to-nainital-cab-service", "Delhi to Nainital cab"],
      ["/delhi-to-jim-corbett-cab-service", "Delhi to Jim Corbett cab"],
      ["/delhi-to-mathura-cab-service", "Delhi to Mathura cab"],
      ["/delhi-to-vrindavan-cab-service", "Delhi to Vrindavan cab"],
      ["/delhi-to-ayodhya-cab-service", "Delhi to Ayodhya cab"],
      ["/delhi-to-varanasi-cab-service", "Delhi to Varanasi cab"],
      ["/delhi-to-prayagraj-cab-service", "Delhi to Prayagraj cab"],
      ["/delhi-to-lucknow-cab-service", "Delhi to Lucknow cab"],
      ["/delhi-to-amritsar-cab-service", "Delhi to Amritsar cab"],
      ["/delhi-to-katra-cab-service", "Delhi to Katra cab"],
      ["/delhi-to-udaipur-cab-service", "Delhi to Udaipur cab"],
      ["/delhi-to-jodhpur-cab-service", "Delhi to Jodhpur cab"],
      ["/delhi-to-ajmer-cab-service", "Delhi to Ajmer cab"],
      ["/delhi-to-khatu-shyam-cab-service", "Delhi to Khatu Shyam cab"],
      ["/popular-routes", "All popular routes"],
    ],
  },
  {
    title: "Delhi to Agra Cabs",
    note: "Fares, trip types and travel information for the Agra route.",
    links: [
      ["/delhi-to-agra-cab-service", "Delhi to Agra cab service"],
      ["/delhi-to-agra-one-way-taxi", "Delhi to Agra one way taxi"],
      ["/delhi-to-agra-round-trip-taxi", "Delhi to Agra round trip taxi"],
      ["/delhi-to-agra-same-day-return-taxi", "Same day Agra return taxi"],
      ["/delhi-to-agra-taxi-fare", "Delhi to Agra taxi fare"],
      ["/delhi-airport-to-agra-taxi", "Delhi Airport to Agra taxi"],
      ["/delhi-to-agra-one-day-trip-guide", "Agra one day trip guide"],
      ["/delhi-to-agra-toll-charges", "Delhi to Agra toll charges"],
      ["/agra-to-delhi-taxi", "Agra to Delhi taxi"],
    ],
  },
  {
    title: "Golden Triangle Tour Cabs",
    note: "Delhi, Agra and Jaipur with one car and driver.",
    links: [
      ["/golden-triangle-taxi", "Golden Triangle taxi service"],
      ["/golden-triangle-3-days", "Golden Triangle 3 days"],
      ["/golden-triangle-4-days", "Golden Triangle 4 days"],
      ["/golden-triangle-5-days", "Golden Triangle 5 days"],
      ["/golden-triangle-6-days", "Golden Triangle 6 days"],
      ["/golden-triangle-private-car-with-driver", "Golden Triangle private car with driver"],
      ["/golden-triangle-airport-transfer", "Golden Triangle airport transfer"],
      ["/golden-triangle-taxi-for-foreign-tourists", "Golden Triangle taxi for foreign tourists"],
    ],
  },
  {
    title: "Char Dham Yatra Taxi",
    note: "Yatra cabs from Delhi to the four dhams.",
    links: [
      ["/delhi-to-char-dham-yatra-taxi", "Delhi to Char Dham Yatra taxi"],
      ["/char-dham-yatra-taxi-service", "Char Dham Yatra taxi service"],
      ["/delhi-to-kedarnath-taxi", "Delhi to Kedarnath taxi"],
      ["/delhi-to-badrinath-taxi", "Delhi to Badrinath taxi"],
      ["/delhi-to-gangotri-taxi", "Delhi to Gangotri taxi"],
      ["/delhi-to-yamunotri-taxi", "Delhi to Yamunotri taxi"],
      ["/char-dham-yatra-taxi-fare", "Char Dham taxi fare"],
      ["/char-dham-yatra-itinerary-10-days", "Char Dham 10 day itinerary"],
    ],
  },
  {
    title: "Cabs by Vehicle",
    note: "Pick the car that suits your group and luggage.",
    links: [
      ["/delhi/sedan-car-rental", "Sedan cab service in Delhi"],
      ["/delhi/dzire-cab-service", "Swift Dzire taxi in Delhi"],
      ["/delhi/ertiga-cab-service", "Ertiga cab in Delhi"],
      ["/delhi/kia-carens-cab-service", "Kia Carens taxi in Delhi"],
      ["/delhi/innova-crysta-cab-service", "Innova Crysta taxi in Delhi"],
      ["/delhi/7-seater-innova-crysta-rental", "7 seater cab in Delhi"],
      ["/delhi/xuv-car-rental", "SUV and XUV rental in Delhi"],
      ["/delhi/luxury-car-rental", "Luxury car rental in Delhi"],
    ],
  },
  {
    title: "Tempo Traveller and Bus",
    note: "For families, weddings, corporate trips and large groups.",
    links: [
      ["/tempo-traveller-on-rent-in-delhi", "Tempo Traveller on rent in Delhi"],
      ["/9-seater-tempo-traveller-in-delhi", "9 seater Tempo Traveller"],
      ["/12-seater-tempo-traveller-in-delhi", "12 seater Tempo Traveller"],
      ["/16-seater-tempo-traveller-in-delhi", "16 seater Tempo Traveller"],
      ["/20-seater-tempo-traveller-in-delhi", "20 seater Tempo Traveller"],
      ["/22-seater-tempo-traveller-in-delhi", "22 seater Tempo Traveller"],
      ["/26-seater-tempo-traveller-in-delhi", "26 seater Tempo Traveller"],
      ["/delhi/tempo-traveller-for-outstation", "Tempo Traveller for outstation"],
      ["/delhi/luxury-tempo-traveller-on-rent", "Luxury Tempo Traveller"],
      ["/tempo-traveller-on-rent-for-weddings-in-delhi", "Tempo Traveller for weddings"],
      ["/bus-rental-in-delhi", "Bus rental in Delhi"],
    ],
  },
  {
    title: "Delhi NCR, Airport and International",
    note: "Pickups around Delhi and help for visitors from abroad.",
    links: [
      ["/delhi-airport-to-jaipur-taxi", "Delhi Airport to Jaipur taxi"],
      ["/taxi-service-in-gurgaon", "Taxi service in Gurgaon"],
      ["/popular-routes/cab-service-in-noida", "Cab service in Noida"],
      ["/taxi-service-in-ghaziabad", "Taxi service in Ghaziabad"],
      ["/taxi-service-in-faridabad", "Taxi service in Faridabad"],
      ["/airport-taxi-in-delhi", "Airport taxi in Delhi"],
      ["/international-cab-service", "Cab service for international travellers"],
      ["/blog/india-e-arrival-card", "India e-Arrival Card guide"],
    ],
  },
];

export function DelhiCabLinks() {
  return (
    <>
      {GROUPS.map((g) => (
        <section key={g.title}>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">{g.title}</h2>
          <p className="text-gray-600 mb-4">{g.note}</p>
          {g.title.includes("International") && (
            <p className="text-gray-600 mb-4">
              Flying in from abroad? Complete the <Link href="/blog/india-e-arrival-card" className="font-bold text-primary hover:underline">India e-Arrival Card before you fly</Link>, then share your flight number with us for the pickup.
            </p>
          )}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2.5">
            {g.links.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-sm text-primary hover:underline underline-offset-2">{label}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
