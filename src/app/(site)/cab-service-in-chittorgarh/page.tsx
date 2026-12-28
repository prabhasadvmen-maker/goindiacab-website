import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { CHITTORGARH } from "@/src/data/city/chittorgarh"

export const metadata = cityMetadata(CHITTORGARH)

export default function Page() {
  return <CityCabPage c={CHITTORGARH} />
}
