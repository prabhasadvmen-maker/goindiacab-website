import { Container } from "../common/Container";
import { cabServiceLocalities, taxiServiceLocalities } from '@/src/data/localities';
import { TrustedTabs } from "./TrustedTabs";

// Server component: builds the small list of area links here, so the full
// localities data never ships to the browser. TrustedTabs only switches tabs.

export function TrustedSection() {
  const allLocalities = [...cabServiceLocalities, ...taxiServiceLocalities];

  // Helper to get a locality by slug
  const getLocality = (slug: string) => {
    const loc = allLocalities.find(l => l.slug === slug);
    const isTaxi = taxiServiceLocalities.some(t => t.slug === slug);
    return { 
      name: loc ? loc.area : slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()), 
      slug,
      href: isTaxi ? `/taxi-service-in-${slug}` : `/cab-service-in-${slug}`,
      titlePrefix: isTaxi ? "Taxi Service in" : "Cab Service in"
    };
  };

  const tabs = [
    {
      name: "Central & North Delhi",
      areas: [
        "connaught-place", "chandni-chowk", "karol-bagh", "paharganj",
        "sadar-bazaar", "daryaganj", "civil-lines", "model-town",
        "ashok-vihar", "shalimar-bagh", "rohini", "pitampura"
      ].map(getLocality)
    },
    {
      name: "South Delhi",
      areas: [
        "green-park", "saket", "greater-kailash", "defence-colony",
        "lajpat-nagar", "south-extension", "hauz-khas", "vasant-kunj",
        "malviya-nagar", "safdarjung-enclave", "sarojini-nagar", "anand-niketan",
        "nehru-place", "okhla", "kalkaji", "chhatarpur",
        "mehrauli", "nizamuddin", "friends-colony", "shanti-niketan"
      ].map(getLocality)
    },
    {
      name: "West Delhi & Other Areas",
      areas: [
        "punjabi-bagh", "rajouri-garden", "tilak-nagar", "patel-nagar",
        "janakpuri", "vikaspuri", "paschim-vihar", "uttam-nagar",
        "dwarka-sector-12", "dwarka-sector-21", "aerocity", "moti-bagh",
        "chanakyapuri", "okhla", "kalkaji", "chhatarpur",
        "mehrauli", "maharani-bagh", "panchsheel-enclave"
      ].map(getLocality)
    }
  ];

  return (
    <section className="py-16 neo-bg relative z-10">
      <Container>
        <div className="text-center mb-10">
          <h2 className="title-bar title-bar-center text-2xl md:text-[28px] font-extrabold text-[#2d3748]">
            Trusted & Reliable Cab Service Across Delhi
          </h2>
          <div className="w-24 h-1 bg-primary opacity-50 mx-auto mt-6 rounded-full"></div>
        </div>
        <TrustedTabs tabs={tabs} />
      </Container>
    </section>
  );
}
