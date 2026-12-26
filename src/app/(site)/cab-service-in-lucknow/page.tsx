import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { getRouteRates } from "@/src/components/route/AgraRateList"
import { LUCKNOW } from "@/src/data/city/lucknow"

export const metadata = cityMetadata(LUCKNOW)

export default async function Page() {
  const rates = await getRouteRates("New Delhi, Delhi", "Lucknow, Uttar Pradesh")
  return <CityCabPage c={LUCKNOW} rates={rates} />
}
