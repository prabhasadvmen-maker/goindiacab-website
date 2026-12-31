// Jaipur outstation fare list and vehicle list. Prices come from the same API that prices a booking, so the page never quotes its own numbers.
const API = process.env.NEXT_PUBLIC_API_URL || "https://api.goindiacab.com";
const HOUR = { next: { revalidate: 3600 } };

type Vehicle = { id: string; name: string; model?: string; seats: number; bags?: number; fuelType?: string };
type Fare = { total: number };

export type FareDest = { label: string; to: string };

export const JAIPUR_DESTS: FareDest[] = [
  { label: "Ajmer", to: "Ajmer, Rajasthan" },
  { label: "Pushkar", to: "Pushkar, Rajasthan" },
  { label: "Ranthambore", to: "Ranthambore, Rajasthan" },
  { label: "Agra", to: "Agra, Uttar Pradesh" },
  { label: "Delhi", to: "New Delhi, Delhi" },
  { label: "Jodhpur", to: "Jodhpur, Rajasthan" },
  { label: "Udaipur", to: "Udaipur, Rajasthan" },
];

export const AYODHYA_DESTS: FareDest[] = [
  { label: "Lucknow", to: "Lucknow, Uttar Pradesh" },
  { label: "Gorakhpur", to: "Gorakhpur, Uttar Pradesh" },
  { label: "Azamgarh", to: "Azamgarh, Uttar Pradesh" },
  { label: "Prayagraj", to: "Prayagraj, Uttar Pradesh" },
  { label: "Varanasi", to: "Varanasi, Uttar Pradesh" },
  { label: "Kanpur", to: "Kanpur, Uttar Pradesh" },
  { label: "Agra", to: "Agra, Uttar Pradesh" },
  { label: "Delhi", to: "New Delhi, Delhi" },
];

export const AGRA_DESTS: FareDest[] = [
  { label: "Delhi", to: "New Delhi, Delhi" },
  { label: "Jaipur", to: "Jaipur, Rajasthan" },
  { label: "Fatehpur Sikri", to: "Fatehpur Sikri, Uttar Pradesh" },
  { label: "Mathura", to: "Mathura, Uttar Pradesh" },
  { label: "Vrindavan", to: "Vrindavan, Uttar Pradesh" },
  { label: "Lucknow", to: "Lucknow, Uttar Pradesh" },
  { label: "Ayodhya", to: "Ayodhya, Uttar Pradesh" },
  { label: "Varanasi", to: "Varanasi, Uttar Pradesh" },
];

export const VARANASI_DESTS: FareDest[] = [
  { label: "Ayodhya", to: "Ayodhya, Uttar Pradesh" },
  { label: "Prayagraj", to: "Prayagraj, Uttar Pradesh" },
  { label: "Lucknow", to: "Lucknow, Uttar Pradesh" },
  { label: "Gorakhpur", to: "Gorakhpur, Uttar Pradesh" },
  { label: "Azamgarh", to: "Azamgarh, Uttar Pradesh" },
  { label: "Bodh Gaya", to: "Bodh Gaya, Bihar" },
  { label: "Agra", to: "Agra, Uttar Pradesh" },
  { label: "Delhi", to: "New Delhi, Delhi" },
];

export const NAINITAL_DESTS: FareDest[] = [
  { label: "Nainital", to: "Nainital, Uttarakhand" },
  { label: "Kathgodam", to: "Kathgodam, Uttarakhand" },
  { label: "Bhimtal", to: "Bhimtal, Uttarakhand" },
  { label: "Naukuchiatal", to: "Naukuchiatal, Uttarakhand" },
  { label: "Jim Corbett (Ramnagar)", to: "Ramnagar, Uttarakhand" },
  { label: "Mukteshwar", to: "Mukteshwar, Uttarakhand" },
  { label: "Ranikhet", to: "Ranikhet, Uttarakhand" },
  { label: "Almora", to: "Almora, Uttarakhand" },
];

export const NOIDA_DESTS: FareDest[] = [
  { label: "Delhi Airport", to: "Indira Gandhi International Airport, Delhi" },
  { label: "Agra", to: "Agra, Uttar Pradesh" },
  { label: "Mathura", to: "Mathura, Uttar Pradesh" },
  { label: "Jaipur", to: "Jaipur, Rajasthan" },
  { label: "Haridwar", to: "Haridwar, Uttarakhand" },
  { label: "Dehradun", to: "Dehradun, Uttarakhand" },
  { label: "Chandigarh", to: "Chandigarh" },
  { label: "Nainital", to: "Nainital, Uttarakhand" },
];

export const HARIDWAR_DESTS: FareDest[] = [
  { label: "Rishikesh", to: "Rishikesh, Uttarakhand" },
  { label: "Jolly Grant Airport", to: "Jolly Grant Airport, Dehradun" },
  { label: "Dehradun", to: "Dehradun, Uttarakhand" },
  { label: "Mussoorie", to: "Mussoorie, Uttarakhand" },
  { label: "Delhi", to: "Delhi, Delhi" },
  { label: "Jim Corbett", to: "Jim Corbett, Uttarakhand" },
  { label: "Chandigarh", to: "Chandigarh" },
  { label: "Nainital", to: "Nainital, Uttarakhand" },
];

export const DEHRADUN_DESTS: FareDest[] = [
  { label: "Mussoorie", to: "Mussoorie, Uttarakhand" },
  { label: "Rishikesh", to: "Rishikesh, Uttarakhand" },
  { label: "Haridwar", to: "Haridwar, Uttarakhand" },
  { label: "Dhanaulti", to: "Dhanaulti, Uttarakhand" },
  { label: "Chandigarh", to: "Chandigarh" },
  { label: "Delhi", to: "New Delhi, Delhi" },
  { label: "Jim Corbett (Ramnagar)", to: "Ramnagar, Uttarakhand" },
  { label: "Nainital", to: "Nainital, Uttarakhand" },
];
const SHOWN = ["sedan", "ertiga", "crysta"];

async function getJson<T>(path: string, body?: object): Promise<T> {
  const res = await fetch(`${API}${path}`, body ? { ...HOUR, method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : HOUR);
  if (!res.ok) throw new Error(`${path} failed with ${res.status}`);
  return res.json();
}

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export async function CityFares({ city, from: FROM, dests: DESTINATIONS, heading, vehicleHeading }: { city: string; from: string; dests: FareDest[]; heading?: string; vehicleHeading?: string }) {
  let vehicles: Vehicle[] = [];
  let rows: { label: string; km: number; fares: Record<string, number> }[] = [];
  try {
    vehicles = (await getJson<{ vehicles: Vehicle[] }>("/api/fare/vehicles")).vehicles.map((v) => ({ ...v, name: v.name.trim() }));
    rows = await Promise.all(
      DESTINATIONS.map(async (d) => {
        const { distanceKm } = await getJson<{ distanceKm: number }>(`/api/distance?${new URLSearchParams({ from: FROM, to: d.to })}`);
        const fares: Record<string, number> = {};
        await Promise.all(
          SHOWN.map(async (id) => {
            const f = await getJson<Fare>("/api/fare/calculate", { vehicleType: id, distanceKm, tripType: "oneway", days: 1, from: FROM, to: d.to });
            fares[id] = f.total;
          }),
        );
        return { label: d.label, km: distanceKm, fares };
      }),
    );
  } catch {
    return null;
  }
  const head = SHOWN.map((id) => vehicles.find((v) => v.id === id)).filter(Boolean) as Vehicle[];
  if (!head.length || !rows.length) return null;
  return (
    <div className="space-y-12">
      <section id="rate-list" className="scroll-mt-28">
        <h2 className="text-2xl font-semibold text-dark mb-2">{heading ?? `${city} Outstation Cab Rate List`}</h2>
        <p className="text-sm text-gray-text mb-5">Estimated one-way fares from {city}, including driver allowance and GST, priced live from our booking system.</p>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm text-left">
            <thead className="bg-primary text-white">
              <tr>
                <th className="px-4 py-3 font-black">Route</th>
                <th className="px-4 py-3 font-black">Distance</th>
                {head.map((v) => (
                  <th key={v.id} className="px-4 py-3 font-black">{v.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-border even:bg-gray-50">
                  <td className="px-4 py-3 font-bold text-dark whitespace-nowrap">{city} to {r.label}</td>
                  <td className="px-4 py-3 whitespace-nowrap">about {r.km} km</td>
                  {head.map((v) => (
                    <td key={v.id} className="px-4 py-3 font-black text-dark whitespace-nowrap">{rupees(r.fares[v.id])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-text mt-3">Tolls, parking and state taxes may be extra. The final fare depends on your exact pickup and drop points and is shown before you pay a 15% advance.</p>
      </section>

      <section id="vehicle-list" className="scroll-mt-28">
        <h2 className="text-2xl font-semibold text-dark mb-2">{vehicleHeading ?? `Cabs Available for ${city} Bookings`}</h2>
        <p className="text-sm text-gray-text mb-5">Pick by group size and luggage. The exact model is confirmed when your booking is accepted.</p>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm text-left">
            <thead className="bg-primary text-white">
              <tr>
                <th className="px-4 py-3 font-black">Vehicle</th>
                <th className="px-4 py-3 font-black">Seats</th>
                <th className="px-4 py-3 font-black">Luggage bags</th>
                <th className="px-4 py-3 font-black">Fuel</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v.id} className="border-t border-border even:bg-gray-50">
                  <td className="px-4 py-3 font-bold text-dark">{v.name}</td>
                  <td className="px-4 py-3">{v.seats}</td>
                  <td className="px-4 py-3">{v.bags ?? "-"}</td>
                  <td className="px-4 py-3">{v.fuelType ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
