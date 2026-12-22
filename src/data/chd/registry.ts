export const PILLAR = { href: "/popular-routes/best-cab-service-in-chandigarh", label: "Best cab service in Chandigarh" }

export type ClusterId = "A" | "B" | "C" | "D"

export const CLUSTER_TITLES: Record<ClusterId, string> = {
  A: "Chandigarh cab services",
  B: "Outstation routes from Chandigarh",
  C: "Cars and vehicles on rent",
  D: "Tours and special transport",
}

export type ChdEntry = { slug: string; label: string; cluster: ClusterId; primary: string }

const e = (cluster: ClusterId, slug: string, label: string, primary: string): ChdEntry => ({ slug, label, cluster, primary })

export const CHD_PAGES: ChdEntry[] = [
  e("A", "local-taxi-service-in-chandigarh", "Local taxi service in Chandigarh", "local taxi service in chandigarh"),
  e("A", "chandigarh-airport-taxi-service", "Chandigarh airport taxi service", "chandigarh airport taxi service"),
  e("A", "outstation-cab-from-chandigarh", "Outstation cab from Chandigarh", "outstation cab from chandigarh"),
  e("A", "one-way-taxi-service-in-chandigarh", "One-way taxi service in Chandigarh", "one way taxi service in chandigarh"),
  e("A", "round-trip-taxi-from-chandigarh", "Round-trip taxi from Chandigarh", "round trip taxi from chandigarh"),
  e("A", "chandigarh-sightseeing-taxi", "Chandigarh sightseeing taxi", "chandigarh sightseeing taxi"),
  e("A", "chandigarh-railway-station-taxi", "Chandigarh railway station taxi", "chandigarh railway station taxi"),
  e("A", "chandigarh-tricity-cab-service", "Chandigarh tricity cab service", "chandigarh tricity cab service"),
  e("B", "chandigarh-to-delhi-cab-service", "Chandigarh to Delhi cab service", "chandigarh to delhi cab service"),
  e("B", "chandigarh-to-shimla-cab-service", "Chandigarh to Shimla cab service", "chandigarh to shimla cab service"),
  e("B", "chandigarh-to-manali-cab-service", "Chandigarh to Manali cab service", "chandigarh to manali cab service"),
  e("B", "chandigarh-to-amritsar-cab-service", "Chandigarh to Amritsar cab service", "chandigarh to amritsar cab service"),
  e("B", "chandigarh-to-kasauli-cab-service", "Chandigarh to Kasauli cab service", "chandigarh to kasauli cab service"),
  e("B", "chandigarh-to-dharamshala-cab-service", "Chandigarh to Dharamshala cab service", "chandigarh to dharamshala cab service"),
  e("B", "chandigarh-to-dalhousie-cab-service", "Chandigarh to Dalhousie cab service", "chandigarh to dalhousie cab service"),
  e("B", "chandigarh-to-haridwar-cab-service", "Chandigarh to Haridwar cab service", "chandigarh to haridwar cab service"),
  e("B", "chandigarh-to-dehradun-cab-service", "Chandigarh to Dehradun cab service", "chandigarh to dehradun cab service"),
  e("B", "chandigarh-to-jaipur-cab-service", "Chandigarh to Jaipur cab service", "chandigarh to jaipur cab service"),
  e("B", "chandigarh-to-rishikesh-cab-service", "Chandigarh to Rishikesh cab service", "chandigarh to rishikesh cab service"),
  e("B", "chandigarh-to-mussoorie-cab-service", "Chandigarh to Mussoorie cab service", "chandigarh to mussoorie cab service"),
  e("C", "sedan-taxi-in-chandigarh", "Sedan taxi in Chandigarh", "sedan taxi in chandigarh"),
  e("C", "swift-dzire-on-rent-in-chandigarh", "Swift Dzire on rent in Chandigarh", "swift dzire on rent in chandigarh"),
  e("C", "ertiga-on-rent-in-chandigarh", "Ertiga on rent in Chandigarh", "ertiga on rent in chandigarh"),
  e("C", "innova-crysta-on-rent-in-chandigarh", "Innova Crysta on rent in Chandigarh", "innova crysta on rent in chandigarh"),
  e("C", "innova-hycross-on-rent-in-chandigarh", "Innova Hycross on rent in Chandigarh", "innova hycross on rent in chandigarh"),
  e("C", "tempo-traveller-on-rent-in-chandigarh", "Tempo Traveller on rent in Chandigarh", "tempo traveller on rent in chandigarh"),
  e("D", "chandigarh-to-shimla-manali-tour-package", "Chandigarh to Shimla Manali tour package", "chandigarh shimla manali tour package"),
  e("D", "chandigarh-to-himachal-taxi-tour", "Chandigarh Himachal taxi tour", "chandigarh himachal taxi tour"),
  e("D", "chandigarh-to-punjab-taxi-tour", "Chandigarh Punjab taxi tour", "chandigarh punjab taxi tour"),
  e("D", "family-tour-cab-in-chandigarh", "Family tour cab in Chandigarh", "family tour cab in chandigarh"),
  e("D", "corporate-taxi-service-in-chandigarh", "Corporate taxi service in Chandigarh", "corporate taxi service in chandigarh"),
  e("D", "wedding-car-rental-in-chandigarh", "Wedding car rental in Chandigarh", "wedding car rental in chandigarh"),
]

export const chdHref = (slug: string) => `/${slug}`
export const chdLabel = (slug: string) => CHD_PAGES.find((x) => x.slug === slug)?.label ?? slug
