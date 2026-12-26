import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { CHANDIGARH } from "@/src/data/city/chandigarh"

export const metadata = cityMetadata(CHANDIGARH)

export default function Page() {
  return <CityCabPage c={CHANDIGARH} />
}
