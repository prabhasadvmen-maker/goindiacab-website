import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { getRouteRates } from "@/src/components/route/AgraRateList"
import { KANPUR } from "@/src/data/city/kanpur"

export const metadata = cityMetadata(KANPUR)

export default async function Page() {
  const rates = await getRouteRates("New Delhi, Delhi", "Kanpur, Uttar Pradesh")
  return <CityCabPage c={KANPUR} rates={rates} />
}
