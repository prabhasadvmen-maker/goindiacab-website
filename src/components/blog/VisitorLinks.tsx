// Link block under the guides for visitors from abroad: main cab pages first, then country guides.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/src/components/common/Container";

const MAIN: [title: string, note: string, href: string][] = [
  ["Cab service in Delhi", "Airport pickup, sightseeing and day hire", "/cab-service-in-delhi"],
  ["Delhi to Agra cab service", "Taj Mahal trips, one way or return", "/delhi-to-agra-cab-service"],
  ["Golden Triangle taxi", "Delhi, Agra and Jaipur with one driver", "/golden-triangle-taxi"],
];

const GROUPS: { title: string; links: [label: string, href: string][] }[] = [
  {
    title: "Arriving in Delhi",
    links: [
      ["Airport taxi in Delhi", "/airport-taxi-in-delhi"],
      ["Delhi Airport to Agra taxi", "/delhi-airport-to-agra-taxi"],
      ["Golden Triangle airport transfer", "/golden-triangle-airport-transfer"],
      ["Cab service for international travellers", "/international-cab-service"],
    ],
  },
  {
    title: "Private car with driver",
    links: [
      ["For visitors from the USA", "/en-us/private-car-with-driver-delhi-india"],
      ["For visitors from the UK", "/en-gb/private-car-with-driver-delhi-india"],
      ["For visitors from Canada", "/en-ca/private-car-with-driver-delhi-india"],
      ["For visitors from Australia", "/en-au/private-car-with-driver-delhi-india"],
      ["For visitors from New Zealand", "/en-nz/private-car-with-driver-delhi-india"],
      ["For visitors from Singapore", "/en-sg/private-car-with-driver-delhi-india"],
    ],
  },
  {
    title: "Golden Triangle from your country",
    links: [
      ["From the USA", "/en-us/golden-triangle-private-driver-for-us-travelers"],
      ["From the UK", "/en-gb/golden-triangle-tour-from-uk"],
      ["From Canada", "/en-ca/golden-triangle-tour-from-canada"],
      ["From Australia", "/en-au/golden-triangle-tour-from-australia"],
      ["From New Zealand", "/en-nz/golden-triangle-tour-from-new-zealand"],
      ["From Singapore", "/en-sg/golden-triangle-tour-with-driver-from-singapore"],
    ],
  },
];

export function VisitorLinks() {
  return (
    <div className="border-t border-border bg-gray-light py-12 md:py-16">
      <Container>
        <section aria-label="Cabs for visitors to India">
          <h2 className="text-xl md:text-2xl font-semibold text-dark">Plan your drive after landing</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {MAIN.map(([title, note, href]) => (
              <li key={href}>
                <Link href={href} className="block h-full rounded-2xl border border-border bg-white p-5 transition-colors hover:border-primary">
                  <span className="block text-lg font-bold text-dark">{title}</span>
                  <span className="mt-1 block text-sm text-gray-text">{note}</span>
                  <span className="mt-3 block text-sm font-bold text-primary">See fares →</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {GROUPS.map((g) => (
              <div key={g.title}>
                <h3 className="text-[17px] font-semibold text-dark">{g.title}</h3>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {g.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex items-start gap-2 text-dark hover:text-primary">
                        <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
