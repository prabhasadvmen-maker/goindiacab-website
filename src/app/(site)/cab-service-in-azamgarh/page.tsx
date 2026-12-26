import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { getRouteRates } from "@/src/components/route/AgraRateList"
import { AZAMGARH } from "@/src/data/city/azamgarh"

export const metadata = cityMetadata(AZAMGARH)

export default async function Page() {
  const rates = await getRouteRates("New Delhi, Delhi", "Azamgarh, Uttar Pradesh")
  return <CityCabPage c={AZAMGARH} rates={rates} />
}
